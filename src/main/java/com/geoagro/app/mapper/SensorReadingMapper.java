package com.geoagro.app.mapper;

import com.geoagro.app.model.document.SensorReading;
import com.geoagro.app.model.dto.request.TelemetryRequest;
import com.geoagro.app.model.dto.response.TelemetryResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface SensorReadingMapper {

    @Mapping(target = "id", ignore = true)
    SensorReading toEntity(TelemetryRequest request);

    TelemetryResponse toResponse(SensorReading entity);
}
