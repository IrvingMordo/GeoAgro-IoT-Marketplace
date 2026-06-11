package com.geoagro.app.repository.impl;

import com.geoagro.app.model.document.SensorReading;
import com.geoagro.app.repository.DashboardStatsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Repository;

import java.time.Instant;

@Repository
@RequiredArgsConstructor
public class DashboardStatsRepositoryImpl implements DashboardStatsRepository {

    private final MongoTemplate mongoTemplate;

    @Override
    public long countDistinctDevices() {
        return mongoTemplate.findDistinct(new Query(), "deviceId", SensorReading.class, String.class).size();
    }

    @Override
    public long countDistinctFarms() {
        return mongoTemplate.findDistinct(new Query(), "farmId", SensorReading.class, String.class).size();
    }

    @Override
    public long countReadingsSince(Instant since) {
        Query query = new Query(Criteria.where("timestamp").gte(since));
        return mongoTemplate.count(query, SensorReading.class);
    }
}
