package com.geoagro.app.service;

import com.geoagro.app.model.dto.request.ProductRequest;
import com.geoagro.app.model.dto.response.ProductResponse;

import java.util.List;

public interface ProductService {

    ProductResponse create(ProductRequest request);

    ProductResponse findById(String id);

    List<ProductResponse> findAll();

    ProductResponse update(String id, ProductRequest request);

    void delete(String id);
}
