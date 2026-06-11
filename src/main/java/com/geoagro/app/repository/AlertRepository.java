package com.geoagro.app.repository;

import com.geoagro.app.model.document.Alert;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AlertRepository extends MongoRepository<Alert, String> {

    Optional<Alert> findBySensorReadingId(String sensorReadingId);

    List<Alert> findTop6ByOrderByCreatedAtDesc();
}
