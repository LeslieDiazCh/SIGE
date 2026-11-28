package pe.edu.sigesm.domain;

public enum CategoriaDocente {
    PRINCIPAL("Principal"),
    ASOCIADO("Asociado"),
    AUXILIAR("Auxiliar"),
    CONTRATADO("Contratado");

    private final String descripcion;

    CategoriaDocente(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getDescripcion() {
        return descripcion;
    }
}
