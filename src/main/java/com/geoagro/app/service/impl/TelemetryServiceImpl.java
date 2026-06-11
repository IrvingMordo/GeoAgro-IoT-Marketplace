package com.geoagro.app.service.impl;

import com.geoagro.app.mapper.SensorReadingMapper;
import com.geoagro.app.model.document.SensorReading;
import com.geoagro.app.model.dto.request.TelemetryRequest;
import com.geoagro.app.model.dto.response.TelemetryResponse;
import com.geoagro.app.repository.SensorReadingRepository;
import com.geoagro.app.service.TelemetryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TelemetryServiceImpl implements TelemetryService {

    private final SensorReadingRepository sensorReadingRepository;
    private final SensorReadingMapper sensorReadingMapper;

    @Override
    public TelemetryResponse ingest(TelemetryRequest request) {
        SensorReading reading = sensorReadingMapper.toEntity(request);
        SensorReading saved = sensorReadingRepository.save(reading);
        return sensorReadingMapper.toResponse(saved);
    }
}
