package com.gateway.util;

import org.springframework.stereotype.Component;
import java.util.List;
import java.util.function.Predicate;
import org.springframework.http.server.reactive.ServerHttpRequest;

@Component
public class RouterValidator {

    // Endpoints to skip (all auth endpoints)
    private static final List<String> openApiEndpoints = List.of(
        "/auth/register",
        "/auth/login",
        "/auth/token",
        "/auth/validate"
    );

    public Predicate<ServerHttpRequest> isSecured = request -> {
        String path = request.getURI().getPath();
        return openApiEndpoints.stream().noneMatch(path::startsWith);
    };
}
