package com.geoagro.app.model.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardOverviewResponse {

    private DashboardStatsResponse stats;
    private List<FarmSummaryResponse> farms;
    private List<AlertResponse> recentAlerts;
    private List<TelemetryResponse> recentReadings;
}
