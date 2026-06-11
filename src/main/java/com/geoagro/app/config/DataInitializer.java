package com.geoagro.app.config;

import com.geoagro.app.model.document.Alert;
import com.geoagro.app.model.document.Farm;
import com.geoagro.app.model.document.Product;
import com.geoagro.app.model.document.SensorReading;
import com.geoagro.app.model.document.User;
import com.geoagro.app.repository.AlertRepository;
import com.geoagro.app.repository.FarmRepository;
import com.geoagro.app.repository.ProductRepository;
import com.geoagro.app.repository.SensorReadingRepository;
import com.geoagro.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Map;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final FarmRepository farmRepository;
    private final SensorReadingRepository sensorReadingRepository;
    private final AlertRepository alertRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedDemoUser();
        seedDemoProducts();
        seedFarmsAndTelemetry();
    }

    private void seedDemoUser() {
        if (userRepository.existsByEmail("demo@geoagro.com")) {
            return;
        }

        User demoUser = User.builder()
                .email("demo@geoagro.com")
                .password(passwordEncoder.encode("demo123"))
                .fullName("Usuario Demo")
                .role("USER")
                .build();

        userRepository.save(demoUser);
        log.info("Usuario demo creado: demo@geoagro.com / demo123");
    }

    private void seedDemoProducts() {
        if (productRepository.count() > 0) {
            return;
        }

        productRepository.save(Product.builder()
                .name("Fertilizante Orgánico")
                .price(new BigDecimal("450.00"))
                .sellerId("seller-001")
                .stock(120)
                .unitType("kg")
                .specifications(Map.of(
                        "tipo", "Orgánico",
                        "npk", "5-3-2",
                        "origen", "Compost local"
                ))
                .build());

        productRepository.save(Product.builder()
                .name("Semillas de Maíz Híbrido")
                .price(new BigDecimal("85.50"))
                .sellerId("seller-002")
                .stock(500)
                .unitType("kg")
                .specifications(Map.of(
                        "variedad", "Híbrido VT3",
                        "germinacion", "95%",
                        "ciclo", "120 días"
                ))
                .build());

        productRepository.save(Product.builder()
                .name("Sensor de Humedad de Suelo")
                .price(new BigDecimal("1299.00"))
                .sellerId("seller-003")
                .stock(35)
                .unitType("pieza")
                .specifications(Map.of(
                        "rango", "0-100%",
                        "conectividad", "LoRaWAN",
                        "bateria", "2 años"
                ))
                .build());

        log.info("Productos demo insertados en el marketplace");
    }

    private void seedFarmsAndTelemetry() {
        if (farmRepository.count() > 0) {
            return;
        }

        saveFarm("farm-central", "Finca Central", "Valle de México", "Maíz", 45.0,
                19.4326, -99.1332, "ACTIVE");
        saveFarm("farm-norte", "Finca El Roble", "Querétaro", "Trigo", 32.0,
                20.5888, -100.3899, "ACTIVE");
        saveFarm("farm-sur", "Finca La Esperanza", "Oaxaca", "Café", 18.0,
                17.0732, -96.7266, "WARNING");
        saveFarm("farm-pacifico", "Finca Pacífico", "Sinaloa", "Tomate", 52.0,
                24.8091, -107.3940, "ACTIVE");

        Instant now = Instant.now();

        saveReading("sensor-001", "farm-central", now.minus(12, ChronoUnit.MINUTES),
                Map.of("humidity", 42.5, "temperature", 26.8, "ph", 6.5));
        saveReading("sensor-002", "farm-central", now.minus(28, ChronoUnit.MINUTES),
                Map.of("humidity", 38.0, "temperature", 27.1, "ph", 6.4));
        saveReading("sensor-003", "farm-norte", now.minus(8, ChronoUnit.MINUTES),
                Map.of("humidity", 55.2, "temperature", 22.4, "ph", 6.9));
        saveReading("sensor-004", "farm-norte", now.minus(35, ChronoUnit.MINUTES),
                Map.of("humidity", 51.0, "temperature", 23.0, "ph", 7.0));
        saveReading("sensor-005", "farm-sur", now.minus(5, ChronoUnit.MINUTES),
                Map.of("humidity", 14.8, "temperature", 31.2, "ph", 5.8));
        saveReading("sensor-006", "farm-sur", now.minus(18, ChronoUnit.MINUTES),
                Map.of("humidity", 16.2, "temperature", 30.5, "ph", 5.9));
        saveReading("sensor-007", "farm-pacifico", now.minus(10, ChronoUnit.MINUTES),
                Map.of("humidity", 61.3, "temperature", 29.0, "ph", 6.7));
        saveReading("sensor-008", "farm-pacifico", now.minus(42, ChronoUnit.MINUTES),
                Map.of("humidity", 58.7, "temperature", 28.5, "ph", 6.6));
        saveReading("sensor-001", "farm-central", now.minus(65, ChronoUnit.MINUTES),
                Map.of("humidity", 17.5, "temperature", 28.3, "ph", 6.3));
        saveReading("sensor-005", "farm-sur", now.minus(90, ChronoUnit.MINUTES),
                Map.of("humidity", 12.1, "temperature", 32.0, "ph", 5.7));

        saveAlert("farm-sur", "sensor-005", "LOW_HUMIDITY",
                "Low humidity detected on device sensor-005 (farm farm-sur): 14.8%",
                14.8, now.minus(5, ChronoUnit.MINUTES));
        saveAlert("farm-sur", "sensor-006", "LOW_HUMIDITY",
                "Low humidity detected on device sensor-006 (farm farm-sur): 16.2%",
                16.2, now.minus(18, ChronoUnit.MINUTES));
        saveAlert("farm-central", "sensor-001", "LOW_HUMIDITY",
                "Low humidity detected on device sensor-001 (farm farm-central): 17.5%",
                17.5, now.minus(65, ChronoUnit.MINUTES));

        log.info("Fincas, telemetría y alertas demo insertadas");
    }

    private void saveFarm(String farmId, String name, String region, String cropType,
                          double areaHa, double lat, double lng, String status) {
        farmRepository.save(Farm.builder()
                .farmId(farmId)
                .name(name)
                .region(region)
                .cropType(cropType)
                .areaHa(areaHa)
                .latitude(lat)
                .longitude(lng)
                .status(status)
                .build());
    }

    private void saveReading(String deviceId, String farmId, Instant timestamp, Map<String, Object> metrics) {
        sensorReadingRepository.save(SensorReading.builder()
                .deviceId(deviceId)
                .farmId(farmId)
                .timestamp(timestamp)
                .metrics(metrics)
                .build());
    }

    private void saveAlert(String farmId, String deviceId, String alertType,
                           String message, double humidity, Instant createdAt) {
        alertRepository.save(Alert.builder()
                .deviceId(deviceId)
                .farmId(farmId)
                .alertType(alertType)
                .message(message)
                .humidityValue(humidity)
                .createdAt(createdAt)
                .build());
    }
}
