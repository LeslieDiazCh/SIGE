package pe.edu.sigesm.dto;

import pe.edu.sigesm.domain.EstadoEstudiante;
import pe.edu.sigesm.domain.Estudiante;
import pe.edu.sigesm.domain.Facultad;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record EstudianteResponse(
        Long id,
        String codigo,
        String nombres,
        String apellidoPaterno,
        String apellidoMaterno,
        String nombreCompleto,
        String dni,
        String correo,
        String telefono,
        LocalDate fechaNacimiento,
        Facultad facultad,
        String facultadNombre,
        String escuela,
        Integer ciclo,
        EstadoEstudiante estado,
        String estadoDescripcion,
        LocalDateTime fechaRegistro
) {

    public static EstudianteResponse from(Estudiante estudiante) {
        return new EstudianteResponse(
                estudiante.getId(),
                estudiante.getCodigo(),
                estudiante.getNombres(),
                estudiante.getApellidoPaterno(),
                estudiante.getApellidoMaterno(),
                estudiante.getNombreCompleto(),
                estudiante.getDni(),
                estudiante.getCorreo(),
                estudiante.getTelefono(),
                estudiante.getFechaNacimiento(),
                estudiante.getFacultad(),
                estudiante.getFacultad().getNombre(),
                estudiante.getEscuela(),
                estudiante.getCiclo(),
                estudiante.getEstado(),
                estudiante.getEstado().getDescripcion(),
                estudiante.getFechaRegistro()
        );
    }
}
