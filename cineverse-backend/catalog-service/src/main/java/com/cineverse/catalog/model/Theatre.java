package com.cineverse.catalog.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@Document(collection = "theatres")
public class Theatre {
    @Id
    private String id;
    private String name;
    private String locationId; // Refers to Location
    private List<Auditorium> auditoriums;
}
