package com.geoagro.app.model.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FarmSummaryResponse {

    private String farmId;
    private String name;
    private String region;
    private String cropType;
    private Double areaHa;
    private Double latitude;
    private Double longitude;
    private String status;
    private long sensorCount;
    private Double latestHumidity;
    private Double latestTemperature;
    private long alertCount;
}
