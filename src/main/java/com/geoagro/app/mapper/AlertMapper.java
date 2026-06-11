package com.geoagro.app.mapper;

import com.geoagro.app.model.document.Alert;
import com.geoagro.app.model.dto.response.AlertResponse;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AlertMapper {

    AlertResponse toResponse(Alert entity);
}
