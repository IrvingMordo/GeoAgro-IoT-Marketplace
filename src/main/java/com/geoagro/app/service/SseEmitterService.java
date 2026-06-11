package com.geoagro.app.service;

import com.geoagro.app.model.dto.response.AlertResponse;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

public interface SseEmitterService {

    SseEmitter subscribe();

    void broadcast(AlertResponse alert);
}
