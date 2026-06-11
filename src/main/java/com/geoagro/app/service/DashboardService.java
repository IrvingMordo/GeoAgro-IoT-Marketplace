package com.geoagro.app.service;

import com.geoagro.app.model.dto.response.DashboardOverviewResponse;
import com.geoagro.app.model.dto.response.DashboardStatsResponse;

public interface DashboardService {

    DashboardStatsResponse getStats();

    DashboardOverviewResponse getOverview();
}
