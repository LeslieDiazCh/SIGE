package pe.edu.sigesm.security;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.security.web.csrf.CsrfException;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class JsonAccessDeniedHandler implements AccessDeniedHandler {

    private final RespuestaJsonSeguridad respuesta;

    public JsonAccessDeniedHandler(RespuestaJsonSeguridad respuesta) {
        this.respuesta = respuesta;
    }

    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response, AccessDeniedException accessDeniedException) throws IOException {
        if (accessDeniedException instanceof CsrfException) {
            respuesta.escribir(request, response, HttpStatus.FORBIDDEN, "CSRF_INVALIDO", "La solicitud no incluye un token CSRF válido. Recargue la página e intente nuevamente");
        } else {
            respuesta.escribir(request, response, HttpStatus.FORBIDDEN, "ACCESO_DENEGADO", PermisoDenegadoException.MENSAJE_GENERAL);
        }
    }
}
