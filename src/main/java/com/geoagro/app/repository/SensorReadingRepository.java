package com.geoagro.app.repository;

import com.geoagro.app.model.document.SensorReading;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SensorReadingRepository extends MongoRepository<SensorReading, String> {

    List<SensorReading> findTop8ByOrderByTimestampDesc();
}
