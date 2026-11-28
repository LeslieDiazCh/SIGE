package pe.edu.sigesm.security;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class JsonAuthenticationEntryPoint implements AuthenticationEntryPoint {

    private final RespuestaJsonSeguridad respuesta;

    public JsonAuthenticationEntryPoint(RespuestaJsonSeguridad respuesta) {
        this.respuesta = respuesta;
    }

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException authException) throws IOException {
        boolean sesionExpirada = request.getRequestedSessionId() != null && !request.isRequestedSessionIdValid();
        if (sesionExpirada) {
            respuesta.escribir(request, response, HttpStatus.UNAUTHORIZED, "SESION_EXPIRADA", "Su sesión ha expirado. Inicie sesión nuevamente");
        } else {
            respuesta.escribir(request, response, HttpStatus.UNAUTHORIZED, "NO_AUTENTICADO", "Debe iniciar sesión para acceder a este recurso");
        }
    }
}
