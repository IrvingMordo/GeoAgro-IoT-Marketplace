package com.geoagro.app.repository.impl;

import com.geoagro.app.model.document.SensorReading;
import com.geoagro.app.repository.SensorReadingCustomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
@RequiredArgsConstructor
public class SensorReadingCustomRepositoryImpl implements SensorReadingCustomRepository {

    private final MongoTemplate mongoTemplate;

    @Override
    public List<SensorReading> findLowHumidityReadings(double threshold) {
        Query query = new Query(
                Criteria.where("metrics.humidity").lt(threshold)
        );
        return mongoTemplate.find(query, SensorReading.class);
    }
}
