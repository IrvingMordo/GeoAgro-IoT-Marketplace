package com.geoagro.app.controller;

import com.geoagro.app.model.dto.request.TelemetryRequest;
import com.geoagro.app.model.dto.response.TelemetryResponse;
import com.geoagro.app.service.TelemetryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/telemetry")
@RequiredArgsConstructor
public class TelemetryController {

    private final TelemetryService telemetryService;

    @PostMapping
    public ResponseEntity<TelemetryResponse> ingest(@Valid @RequestBody TelemetryRequest request) {
        TelemetryResponse response = telemetryService.ingest(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
