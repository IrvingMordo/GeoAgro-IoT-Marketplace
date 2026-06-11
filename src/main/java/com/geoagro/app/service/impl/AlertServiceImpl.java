package com.geoagro.app.service.impl;

import com.geoagro.app.exception.ResourceNotFoundException;
import com.geoagro.app.mapper.AlertMapper;
import com.geoagro.app.model.document.Alert;
import com.geoagro.app.model.document.SensorReading;
import com.geoagro.app.model.dto.response.AlertResponse;
import com.geoagro.app.repository.AlertRepository;
import com.geoagro.app.repository.SensorReadingCustomRepository;
import com.geoagro.app.service.AlertService;
import com.geoagro.app.service.SseEmitterService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class AlertServiceImpl implements AlertService {

    private static final double HUMIDITY_THRESHOLD = 20.0;

    private final SensorReadingCustomRepository sensorReadingCustomRepository;
    private final AlertRepository alertRepository;
    private final AlertMapper alertMapper;
    private final SseEmitterService sseEmitterService;

    @Override
    public List<AlertResponse> findAll() {
        return alertRepository.findAll().stream()
                .map(alertMapper::toResponse)
                .toList();
    }

    @Override
    public AlertResponse findById(String id) {
        Alert alert = alertRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Alert not found with id: " + id));
        return alertMapper.toResponse(alert);
    }

    @Override
    @Scheduled(fixedRate = 30000)
    public void monitorLowHumidity() {
        List<SensorReading> lowHumidityReadings =
                sensorReadingCustomRepository.findLowHumidityReadings(HUMIDITY_THRESHOLD);

        for (SensorReading reading : lowHumidityReadings) {
            if (alertRepository.findBySensorReadingId(reading.getId()).isPresent()) {
                continue;
            }

            Double humidity = extractHumidity(reading);
            Alert alert = Alert.builder()
                    .sensorReadingId(reading.getId())
                    .deviceId(reading.getDeviceId())
                    .farmId(reading.getFarmId())
                    .alertType("LOW_HUMIDITY")
                    .message(String.format(
                            "Low humidity detected on device %s (farm %s): %.1f%%",
                            reading.getDeviceId(),
                            reading.getFarmId(),
                            humidity
                    ))
                    .humidityValue(humidity)
                    .build();

            Alert saved = alertRepository.save(alert);
            AlertResponse response = alertMapper.toResponse(saved);
            sseEmitterService.broadcast(response);
            log.info("Alert created for sensor reading {}: {}", reading.getId(), response.getMessage());
        }
    }

    private Double extractHumidity(SensorReading reading) {
        Object humidity = reading.getMetrics().get("humidity");
        if (humidity instanceof Number number) {
            return number.doubleValue();
        }
        return 0.0;
    }
}
