package com.geoagro.app.model.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TelemetryResponse {

    private String id;
    private String deviceId;
    private String farmId;
    private Instant timestamp;
    private Map<String, Object> metrics;
}
