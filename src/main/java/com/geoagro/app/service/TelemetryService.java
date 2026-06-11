package com.geoagro.app.service;

import com.geoagro.app.model.dto.request.TelemetryRequest;
import com.geoagro.app.model.dto.response.TelemetryResponse;

public interface TelemetryService {

    TelemetryResponse ingest(TelemetryRequest request);
}
