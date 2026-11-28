package pe.edu.sigesm.dto;

import java.util.List;

public record DashboardResponse(
        long totalEstudiantes,
        long estudiantesActivos,
        long totalDocentes,
        long totalCursos,
        long totalMatriculas,
        List<ConteoItem> estudiantesPorEstado,
        List<ConteoItem> estudiantesPorFacultad,
        List<EstudianteResponse> ultimosEstudiantes
) {
}
