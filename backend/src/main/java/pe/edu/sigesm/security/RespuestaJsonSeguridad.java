package pe.edu.sigesm.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import pe.edu.sigesm.dto.ErrorResponse;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Component
public class RespuestaJsonSeguridad {

    private final ObjectMapper objectMapper;

    public RespuestaJsonSeguridad(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public void escribir(HttpServletRequest request, HttpServletResponse response, HttpStatus status, String codigo, String mensaje) throws IOException {
        response.setStatus(status.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
        ErrorResponse cuerpo = ErrorResponse.of(status.value(), status.getReasonPhrase(), codigo, mensaje, request.getRequestURI());
        objectMapper.writeValue(response.getOutputStream(), cuerpo);
    }
}
