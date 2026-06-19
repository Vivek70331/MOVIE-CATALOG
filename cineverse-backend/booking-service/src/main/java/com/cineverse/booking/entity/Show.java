package com.cineverse.booking.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "shows")
@Data
public class Show {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String movieId; // Reference to Catalog Service
    private String theatreId; // Reference to Catalog Service
    private String auditoriumId; // Reference to Catalog Service

    private LocalDateTime showTime;
}
