package com.geoagro.app.service;

import com.geoagro.app.model.dto.response.AlertResponse;

import java.util.List;

public interface AlertService {

    List<AlertResponse> findAll();

    AlertResponse findById(String id);

    void monitorLowHumidity();
}
