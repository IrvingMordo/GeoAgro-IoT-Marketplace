package com.geoagro.app.controller;

import com.geoagro.app.model.dto.response.AlertResponse;
import com.geoagro.app.service.AlertService;
import com.geoagro.app.service.SseEmitterService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.List;

@RestController
@RequestMapping("/api/v1/alerts")
@RequiredArgsConstructor
public class AlertController {

    private final AlertService alertService;
    private final SseEmitterService sseEmitterService;

    @GetMapping
    public ResponseEntity<List<AlertResponse>> findAll() {
        return ResponseEntity.ok(alertService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AlertResponse> findById(@PathVariable String id) {
        return ResponseEntity.ok(alertService.findById(id));
    }

    @GetMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter streamAlerts() {
        return sseEmitterService.subscribe();
    }
}
