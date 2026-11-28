package pe.edu.sigesm.domain;

public enum Facultad {
    MEDICINA("Medicina"),
    DERECHO("Derecho y Ciencia Política"),
    LETRAS("Letras y Ciencias Humanas"),
    FARMACIA("Farmacia y Bioquímica"),
    ODONTOLOGIA("Odontología"),
    EDUCACION("Educación"),
    QUIMICA("Química e Ingeniería Química"),
    VETERINARIA("Medicina Veterinaria"),
    ADMINISTRACION("Ciencias Administrativas"),
    BIOLOGIA("Ciencias Biológicas"),
    CONTABILIDAD("Ciencias Contables"),
    ECONOMIA("Ciencias Económicas"),
    FISICA("Ciencias Físicas"),
    MATEMATICAS("Ciencias Matemáticas"),
    SOCIALES("Ciencias Sociales"),
    GEOLOGIA("Ingeniería Geológica, Minera, Metalúrgica y Geográfica"),
    INDUSTRIAL("Ingeniería Industrial"),
    PSICOLOGIA("Psicología"),
    ELECTRONICA("Ingeniería Electrónica y Eléctrica"),
    SISTEMAS("Ingeniería de Sistemas e Informática");

    private final String nombre;

    Facultad(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }
}
