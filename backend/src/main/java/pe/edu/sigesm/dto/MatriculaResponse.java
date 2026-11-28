package pe.edu.sigesm.dto;

import pe.edu.sigesm.domain.Curso;
import pe.edu.sigesm.domain.EstadoCalificacion;
import pe.edu.sigesm.domain.Estudiante;
import pe.edu.sigesm.domain.Matricula;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record MatriculaResponse(
        Long id,
        Long estudianteId,
        String estudianteCodigo,
        String estudianteNombre,
        Long cursoId,
        String cursoCodigo,
        String cursoNombre,
        Integer creditos,
        String periodo,
        String docenteNombre,
        BigDecimal notaPracticas,
        BigDecimal notaParcial,
        BigDecimal notaFinal,
        BigDecimal promedio,
        EstadoCalificacion estado,
        LocalDateTime fechaMatricula
) {

    public static MatriculaResponse from(Matricula matricula) {
        Estudiante estudiante = matricula.getEstudiante();
        Curso curso = matricula.getCurso();
        return new MatriculaResponse(
                matricula.getId(),
                estudiante.getId(),
                estudiante.getCodigo(),
                estudiante.getApellidoPaterno() + " " + estudiante.getApellidoMaterno() + ", " + estudiante.getNombres(),
                curso.getId(),
                curso.getCodigo(),
                curso.getNombre(),
                curso.getCreditos(),
                curso.getPeriodo(),
                curso.getDocente() != null ? curso.getDocente().getNombreCompleto() : null,
                matricula.getNotaPracticas(),
                matricula.getNotaParcial(),
                matricula.getNotaFinal(),
                matricula.getPromedio(),
                matricula.getEstadoCalificacion(),
                matricula.getFechaMatricula()
        );
    }
}
