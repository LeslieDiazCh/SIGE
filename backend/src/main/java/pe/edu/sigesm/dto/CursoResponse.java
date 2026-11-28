package pe.edu.sigesm.dto;

import pe.edu.sigesm.domain.Curso;
import pe.edu.sigesm.domain.Docente;
import pe.edu.sigesm.domain.Facultad;

public record CursoResponse(
        Long id,
        String codigo,
        String nombre,
        Integer creditos,
        Integer ciclo,
        String periodo,
        Integer vacantes,
        Facultad facultad,
        String facultadNombre,
        Long docenteId,
        String docenteNombre,
        long matriculados
) {

    public static CursoResponse from(Curso curso, long matriculados) {
        Docente docente = curso.getDocente();
        return new CursoResponse(
                curso.getId(),
                curso.getCodigo(),
                curso.getNombre(),
                curso.getCreditos(),
                curso.getCiclo(),
                curso.getPeriodo(),
                curso.getVacantes(),
                curso.getFacultad(),
                curso.getFacultad().getNombre(),
                docente != null ? docente.getId() : null,
                docente != null ? docente.getNombreCompleto() : null,
                matriculados
        );
    }
}
