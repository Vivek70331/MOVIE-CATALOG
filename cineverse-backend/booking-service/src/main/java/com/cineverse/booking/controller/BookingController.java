package com.cineverse.booking.controller;

import com.cineverse.booking.entity.Booking;
import com.cineverse.booking.entity.Show;
import com.cineverse.booking.entity.ShowSeat;
import com.cineverse.booking.repository.ShowRepository;
import com.cineverse.booking.repository.ShowSeatRepository;
import com.cineverse.booking.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/booking")
public class BookingController {

    @Autowired
    private ShowRepository showRepository;

    @Autowired
    private ShowSeatRepository showSeatRepository;

    @Autowired
    private BookingService bookingService;

    @GetMapping("/shows")
    public List<Show> getShows(@RequestParam String movieId, @RequestParam String theatreId) {
        return bookingService.getShows(movieId, theatreId);
    }

    @PostMapping("/shows")
    public Show addShow(@RequestBody Show show) {
        return showRepository.save(show);
    }

    @GetMapping("/shows/{showId}/seats")
    public List<ShowSeat> getShowSeats(@PathVariable Long showId) {
        return bookingService.getShowSeats(showId);
    }

    @PostMapping("/book")
    public Booking bookTickets(@RequestParam Long userId, @RequestParam Long showId, @RequestBody List<Long> seatIds) {
        return bookingService.bookSeats(userId, showId, seatIds);
    }
}
