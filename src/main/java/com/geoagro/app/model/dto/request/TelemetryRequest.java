package com.geoagro.app.model.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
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
public class TelemetryRequest {

    @NotBlank(message = "deviceId is required")
    private String deviceId;

    @NotBlank(message = "farmId is required")
    private String farmId;

    @NotNull(message = "timestamp is required")
    private Instant timestamp;

    @NotEmpty(message = "metrics must not be empty")
    private Map<String, Object> metrics;
}
