package pe.edu.sigesm.exception;

import java.util.Map;

public class ConflictoException extends RuntimeException {

    private final Map<String, String> campos;

    public ConflictoException(String mensaje) {
        this(mensaje, Map.of());
    }

    public ConflictoException(String mensaje, Map<String, String> campos) {
        super(mensaje);
        this.campos = Map.copyOf(campos);
    }

    public Map<String, String> getCampos() {
        return campos;
    }
}
