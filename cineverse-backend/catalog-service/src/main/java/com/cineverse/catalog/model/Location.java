package com.cineverse.catalog.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "locations")
public class Location {
    @Id
    private String id;
    private String city;
    private String state;
    private String country;
}
