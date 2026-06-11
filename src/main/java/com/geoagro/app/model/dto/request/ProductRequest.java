package com.geoagro.app.model.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductRequest {

    @NotBlank(message = "name is required")
    private String name;

    @NotNull(message = "price is required")
    @DecimalMin(value = "0.01", message = "price must be greater than zero")
    private BigDecimal price;

    @NotBlank(message = "sellerId is required")
    private String sellerId;

    @NotNull(message = "stock is required")
    @Min(value = 0, message = "stock must be zero or positive")
    private Integer stock;

    @NotBlank(message = "unitType is required")
    private String unitType;

    private Map<String, String> specifications;
}
