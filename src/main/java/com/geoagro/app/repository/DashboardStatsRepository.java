package com.geoagro.app.repository;

public interface DashboardStatsRepository {

    long countDistinctDevices();

    long countDistinctFarms();

    long countReadingsSince(java.time.Instant since);
}
