package com.cineverse.catalog.controller;

import com.cineverse.catalog.model.Location;
import com.cineverse.catalog.model.Movie;
import com.cineverse.catalog.model.Theatre;
import com.cineverse.catalog.service.CatalogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/catalog")
public class CatalogController {

    @Autowired
    private CatalogService catalogService;

    // --- Movies ---
    @GetMapping("/movies")
    public List<Movie> getAllMovies() {
        return catalogService.getAllMovies();
    }

    @PostMapping("/movies")
    public Movie addMovie(@RequestBody Movie movie) {
        return catalogService.addMovie(movie);
    }

    @GetMapping("/movies/{id}")
    public Movie getMovieById(@PathVariable String id) {
        return catalogService.getMovieById(id);
    }

    // --- Locations ---
    @GetMapping("/locations")
    public List<Location> getAllLocations() {
        return catalogService.getAllLocations();
    }

    @PostMapping("/locations")
    public Location addLocation(@RequestBody Location location) {
        return catalogService.addLocation(location);
    }

    // --- Theatres ---
    @GetMapping("/theatres")
    public List<Theatre> getAllTheatres() {
        return catalogService.getAllTheatres();
    }

    @PostMapping("/theatres")
    public Theatre addTheatre(@RequestBody Theatre theatre) {
        return catalogService.addTheatre(theatre);
    }

    @GetMapping("/theatres/location/{locationId}")
    public List<Theatre> getTheatresByLocation(@PathVariable String locationId) {
        return catalogService.getTheatresByLocation(locationId);
    }
}
