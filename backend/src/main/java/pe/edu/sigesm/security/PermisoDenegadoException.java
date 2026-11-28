package pe.edu.sigesm.security;

import org.springframework.security.access.AccessDeniedException;

public class PermisoDenegadoException extends AccessDeniedException {

    public static final String MENSAJE_GENERAL = "No tiene permisos para realizar esta operación";

    public PermisoDenegadoException(String mensaje) {
        super(mensaje);
    }
}
