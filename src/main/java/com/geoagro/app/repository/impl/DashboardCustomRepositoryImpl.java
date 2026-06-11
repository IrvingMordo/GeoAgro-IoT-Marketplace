package com.geoagro.app.repository.impl;

import com.geoagro.app.model.document.Alert;
import com.geoagro.app.model.document.Farm;
import com.geoagro.app.model.document.SensorReading;
import com.geoagro.app.model.dto.response.DashboardStatsResponse;
import com.geoagro.app.model.dto.response.FarmSummaryResponse;
import com.geoagro.app.repository.DashboardCustomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.List;

@Repository
@RequiredArgsConstructor
public class DashboardCustomRepositoryImpl implements DashboardCustomRepository {

    private final MongoTemplate mongoTemplate;

    @Override
    public DashboardStatsResponse getStats() {
        long activeSensors = mongoTemplate.findDistinct(
                new Query(), "deviceId", SensorReading.class, String.class
        ).size();

        long farmsMonitored = mongoTemplate.findDistinct(
                new Query(), "farmId", SensorReading.class, String.class
        ).size();

        Instant startOfDay = LocalDate.now(ZoneOffset.UTC)
                .atStartOfDay()
                .toInstant(ZoneOffset.UTC);

        Query todayQuery = new Query(Criteria.where("timestamp").gte(startOfDay));
        long readingsToday = mongoTemplate.count(todayQuery, SensorReading.class);
        long totalAlerts = mongoTemplate.count(new Query(), Alert.class);

        return DashboardStatsResponse.builder()
                .activeSensors(activeSensors)
                .farmsMonitored(farmsMonitored)
                .readingsToday(readingsToday)
                .totalAlerts(totalAlerts)
                .build();
    }

    @Override
    public List<FarmSummaryResponse> getFarmSummaries() {
        List<Farm> farms = mongoTemplate.findAll(Farm.class);

        return farms.stream()
                .map(this::buildFarmSummary)
                .toList();
    }

    private FarmSummaryResponse buildFarmSummary(Farm farm) {
        String farmId = farm.getFarmId();

        long sensorCount = mongoTemplate.findDistinct(
                new Query(Criteria.where("farmId").is(farmId)),
                "deviceId",
                SensorReading.class,
                String.class
        ).size();

        long alertCount = mongoTemplate.count(
                new Query(Criteria.where("farmId").is(farmId)),
                Alert.class
        );

        SensorReading latestReading = mongoTemplate.findOne(
                new Query(Criteria.where("farmId").is(farmId))
                        .with(Sort.by(Sort.Direction.DESC, "timestamp"))
                        .limit(1),
                SensorReading.class
        );

        Double humidity = extractMetric(latestReading, "humidity");
        Double temperature = extractMetric(latestReading, "temperature");
        String status = resolveStatus(farm.getStatus(), humidity);

        return FarmSummaryResponse.builder()
                .farmId(farmId)
                .name(farm.getName())
                .region(farm.getRegion())
                .cropType(farm.getCropType())
                .areaHa(farm.getAreaHa())
                .latitude(farm.getLatitude())
                .longitude(farm.getLongitude())
                .status(status)
                .sensorCount(sensorCount)
                .latestHumidity(humidity)
                .latestTemperature(temperature)
                .alertCount(alertCount)
                .build();
    }

    private String resolveStatus(String baseStatus, Double humidity) {
        if (humidity != null && humidity < 20) {
            return "CRITICAL";
        }
        if (humidity != null && humidity < 35) {
            return "WARNING";
        }
        return baseStatus != null ? baseStatus : "ACTIVE";
    }

    private Double extractMetric(SensorReading reading, String key) {
        if (reading == null || reading.getMetrics() == null) {
            return null;
        }
        Object value = reading.getMetrics().get(key);
        if (value instanceof Number number) {
            return number.doubleValue();
        }
        return null;
    }
}
