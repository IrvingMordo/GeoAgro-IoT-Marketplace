package com.geoagro.app.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "geoagro.jwt")
public class JwtProperties {

    private String secret;
    private long expirationMs;
}
