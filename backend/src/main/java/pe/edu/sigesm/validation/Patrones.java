package pe.edu.sigesm.validation;

public final class Patrones {

    public static final String NOMBRE = "^\\s*[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[\\s'-]+[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*\\s*$";
    public static final String DNI = "^\\d{8}$";
    public static final String TELEFONO_OPCIONAL = "^(9\\d{8})?$";
    public static final String CORREO_INSTITUCIONAL = "^[a-zA-Z0-9._%+-]+@(?i:unmsm\\.edu\\.pe)$";
    public static final String CODIGO_ESTUDIANTE = "^(19|20)\\d{6}$";
    public static final String CODIGO_DOCENTE = "^D\\d{5}$";
    public static final String CODIGO_CURSO = "^[A-Z]{2,3}\\d{3}$";
    public static final String PERIODO = "^20\\d{2}-(I|II)$";

    private Patrones() {
    }
}
