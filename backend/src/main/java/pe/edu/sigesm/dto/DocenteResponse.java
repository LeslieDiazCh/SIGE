package pe.edu.sigesm.dto;

import pe.edu.sigesm.domain.CategoriaDocente;
import pe.edu.sigesm.domain.Docente;
import pe.edu.sigesm.domain.Facultad;

public record DocenteResponse(
        Long id,
        String codigo,
        String nombres,
        String apellidoPaterno,
        String apellidoMaterno,
        String nombreCompleto,
        String dni,
        String correo,
        String telefono,
        Facultad facultad,
        String facultadNombre,
        CategoriaDocente categoria,
        String categoriaDescripcion
) {

    public static DocenteResponse from(Docente docente) {
        return new DocenteResponse(
                docente.getId(),
                docente.getCodigo(),
                docente.getNombres(),
                docente.getApellidoPaterno(),
                docente.getApellidoMaterno(),
                docente.getNombreCompleto(),
                docente.getDni(),
                docente.getCorreo(),
                docente.getTelefono(),
                docente.getFacultad(),
                docente.getFacultad().getNombre(),
                docente.getCategoria(),
                docente.getCategoria().getDescripcion()
        );
    }
}
