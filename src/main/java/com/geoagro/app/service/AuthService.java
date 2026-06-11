package com.geoagro.app.service;

import com.geoagro.app.model.dto.request.AuthRequest;
import com.geoagro.app.model.dto.request.RegisterRequest;
import com.geoagro.app.model.dto.response.AuthResponse;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(AuthRequest request);
}
