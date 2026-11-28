package pe.edu.sigesm.domain;

public enum Rol {
    ADMIN("Administrador"),
    DOCENTE("Docente"),
    ESTUDIANTE("Estudiante");

    private final String descripcion;

    Rol(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getDescripcion() {
        return descripcion;
    }
}
