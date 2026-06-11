package com.geoagro.app.service.impl;

import com.geoagro.app.mapper.AlertMapper;
import com.geoagro.app.mapper.SensorReadingMapper;
import com.geoagro.app.model.dto.response.DashboardOverviewResponse;
import com.geoagro.app.model.dto.response.DashboardStatsResponse;
import com.geoagro.app.repository.AlertRepository;
import com.geoagro.app.repository.DashboardCustomRepository;
import com.geoagro.app.repository.SensorReadingRepository;
import com.geoagro.app.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final DashboardCustomRepository dashboardCustomRepository;
    private final AlertRepository alertRepository;
    private final SensorReadingRepository sensorReadingRepository;
    private final AlertMapper alertMapper;
    private final SensorReadingMapper sensorReadingMapper;

    @Override
    public DashboardStatsResponse getStats() {
        return dashboardCustomRepository.getStats();
    }

    @Override
    public DashboardOverviewResponse getOverview() {
        return DashboardOverviewResponse.builder()
                .stats(dashboardCustomRepository.getStats())
                .farms(dashboardCustomRepository.getFarmSummaries())
                .recentAlerts(alertRepository.findTop6ByOrderByCreatedAtDesc().stream()
                        .map(alertMapper::toResponse)
                        .toList())
                .recentReadings(sensorReadingRepository.findTop8ByOrderByTimestampDesc().stream()
                        .map(sensorReadingMapper::toResponse)
                        .toList())
                .build();
    }
}
