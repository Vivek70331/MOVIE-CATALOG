package com.cineverse.catalog.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@Document(collection = "movies")
public class Movie {
    @Id
    private String id;
    private String title;
    private String description;
    private String language;
    private String genre;
    private int durationMinutes;
    private String releaseDate;
    private List<String> cast;
}
