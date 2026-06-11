package com.geoagro.app.model.document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "alerts")
public class Alert {

    @Id
    private String id;
    private String sensorReadingId;
    private String deviceId;
    private String farmId;
    private String alertType;
    private String message;
    private Double humidityValue;
    @CreatedDate
    private Instant createdAt;
}
