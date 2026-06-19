package com.cineverse.catalog.model;

import lombok.Data;

@Data
public class Seat {
    private String row;
    private int number;
    private String type; // e.g., REGULAR, VIP, PREMIUM
}
