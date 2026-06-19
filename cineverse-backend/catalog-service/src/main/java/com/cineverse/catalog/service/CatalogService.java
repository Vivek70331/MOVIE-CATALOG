package com.cineverse.catalog.service;

import com.cineverse.catalog.model.Location;
import com.cineverse.catalog.model.Movie;
import com.cineverse.catalog.model.Theatre;
import com.cineverse.catalog.repository.LocationRepository;
import com.cineverse.catalog.repository.MovieRepository;
import com.cineverse.catalog.repository.TheatreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CatalogService {
    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private TheatreRepository theatreRepository;

    @Autowired
    private LocationRepository locationRepository;

    @Cacheable(value = "movies")
    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    @CacheEvict(value = "movies", allEntries = true)
    public Movie addMovie(Movie movie) {
        return movieRepository.save(movie);
    }

    @Cacheable(value = "movies", key = "#id")
    public Movie getMovieById(String id) {
        return movieRepository.findById(id).orElseThrow(() -> new RuntimeException("Movie not found"));
    }

    @Cacheable(value = "locations")
    public List<Location> getAllLocations() {
        return locationRepository.findAll();
    }

    @CacheEvict(value = "locations", allEntries = true)
    public Location addLocation(Location location) {
        return locationRepository.save(location);
    }

    @Cacheable(value = "theatres")
    public List<Theatre> getAllTheatres() {
        return theatreRepository.findAll();
    }

    @CacheEvict(value = "theatres", allEntries = true)
    public Theatre addTheatre(Theatre theatre) {
        return theatreRepository.save(theatre);
    }

    @Cacheable(value = "theatresByLocation", key = "#locationId")
    public List<Theatre> getTheatresByLocation(String locationId) {
        return theatreRepository.findByLocationId(locationId);
    }
}
