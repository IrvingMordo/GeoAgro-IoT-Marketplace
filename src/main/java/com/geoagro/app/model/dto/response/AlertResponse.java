package com.geoagro.app.model.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AlertResponse {

    private String id;
    private String sensorReadingId;
    private String deviceId;
    private String farmId;
    private String alertType;
    private String message;
    private Double humidityValue;
    private Instant createdAt;
}
