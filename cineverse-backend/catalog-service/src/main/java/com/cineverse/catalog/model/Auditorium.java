package com.cineverse.catalog.model;

import lombok.Data;

import java.util.List;

@Data
public class Auditorium {
    private String id;
    private String name;
    private int totalSeats;
    private List<Seat> seatLayout;
}
