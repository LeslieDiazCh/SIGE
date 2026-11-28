package pe.edu.sigesm.domain;

public enum EstadoEstudiante {
    ACTIVO("Activo"),
    RESERVA("Reserva de matrícula"),
    RETIRADO("Retirado"),
    EGRESADO("Egresado");

    private final String descripcion;

    EstadoEstudiante(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getDescripcion() {
        return descripcion;
    }
}
