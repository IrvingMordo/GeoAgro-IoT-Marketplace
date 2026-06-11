package com.geoagro.app.model.document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "farms")
public class Farm {

    @Id
    private String id;
    @Indexed(unique = true)
    private String farmId;
    private String name;
    private String region;
    private String cropType;
    private Double areaHa;
    private Double latitude;
    private Double longitude;
    private String status;
}
