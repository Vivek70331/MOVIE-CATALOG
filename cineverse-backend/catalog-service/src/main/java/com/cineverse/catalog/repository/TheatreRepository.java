package com.cineverse.catalog.repository;

import com.cineverse.catalog.model.Theatre;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TheatreRepository extends MongoRepository<Theatre, String> {
    List<Theatre> findByLocationId(String locationId);
}
