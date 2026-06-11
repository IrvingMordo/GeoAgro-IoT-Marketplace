package com.geoagro.app.repository;

import com.geoagro.app.model.document.SensorReading;

import java.util.List;

public interface SensorReadingCustomRepository {

    List<SensorReading> findLowHumidityReadings(double threshold);
}
