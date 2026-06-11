package com.geoagro.app.repository;

import com.geoagro.app.model.dto.response.DashboardStatsResponse;
import com.geoagro.app.model.dto.response.FarmSummaryResponse;

import java.util.List;

public interface DashboardCustomRepository {

    DashboardStatsResponse getStats();

    List<FarmSummaryResponse> getFarmSummaries();
}
