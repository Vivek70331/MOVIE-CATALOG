package com.cineverse.booking.service;

import com.cineverse.booking.entity.Booking;
import com.cineverse.booking.entity.ShowSeat;
import com.cineverse.booking.repository.BookingRepository;
import com.cineverse.booking.repository.ShowRepository;
import com.cineverse.booking.repository.ShowSeatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import com.cineverse.booking.config.RabbitMQConfig;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {

    @Autowired
    private ShowRepository showRepository;

    @Autowired
    private ShowSeatRepository showSeatRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private RabbitTemplate rabbitTemplate;

    @Cacheable(value = "shows", key = "#movieId + '_' + #theatreId")
    public List<Show> getShows(String movieId, String theatreId) {
        return showRepository.findByMovieIdAndTheatreId(movieId, theatreId);
    }

    @Cacheable(value = "showSeats", key = "#showId")
    public List<ShowSeat> getShowSeats(Long showId) {
        return showSeatRepository.findByShowId(showId);
    }

    @Transactional
    @CacheEvict(value = "showSeats", key = "#showId")
    public Booking bookSeats(Long userId, Long showId, List<Long> seatIds) {
        // Concurrency control: Lock seats
        for (Long seatId : seatIds) {
            ShowSeat seat = showSeatRepository.findByIdForUpdate(seatId)
                    .orElseThrow(() -> new RuntimeException("Seat not found"));
            
            if (seat.getStatus() != ShowSeat.SeatStatus.AVAILABLE) {
                throw new RuntimeException("Seat " + seat.getSeatRow() + seat.getSeatNumber() + " is already booked or locked");
            }
            
            seat.setStatus(ShowSeat.SeatStatus.BOOKED);
            showSeatRepository.save(seat);
        }

        Booking booking = new Booking();
        booking.setUserId(userId);
        booking.setShow(showRepository.findById(showId).orElseThrow(() -> new RuntimeException("Show not found")));
        booking.setBookingTime(LocalDateTime.now());
        booking.setStatus("CONFIRMED");

        Booking savedBooking = bookingRepository.save(booking);

        // Send async notification
        String message = "Booking confirmed for user " + userId + " for show " + showId;
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE_NAME, RabbitMQConfig.ROUTING_KEY, message);

        return savedBooking;
    }
}
