package com.geoagro.app.model.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductResponse {

    private String id;
    private String name;
    private BigDecimal price;
    private String sellerId;
    private Integer stock;
    private String unitType;
    private Map<String, String> specifications;
    private Instant createdAt;
    private Instant updatedAt;
}
