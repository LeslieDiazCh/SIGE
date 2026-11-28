package pe.edu.sigesm.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.sigesm.domain.EstadoEstudiante;
import pe.edu.sigesm.dto.ConteoItem;
import pe.edu.sigesm.dto.DashboardResponse;
import pe.edu.sigesm.dto.EstudianteResponse;
import pe.edu.sigesm.repository.ConteoPorClave;
import pe.edu.sigesm.repository.CursoRepository;
import pe.edu.sigesm.repository.DocenteRepository;
import pe.edu.sigesm.repository.EstudianteRepository;
import pe.edu.sigesm.repository.MatriculaRepository;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class DashboardService {

    private final EstudianteRepository estudianteRepository;
    private final DocenteRepository docenteRepository;
    private final CursoRepository cursoRepository;
    private final MatriculaRepository matriculaRepository;

    public DashboardService(EstudianteRepository estudianteRepository,
                            DocenteRepository docenteRepository,
                            CursoRepository cursoRepository,
                            MatriculaRepository matriculaRepository) {
        this.estudianteRepository = estudianteRepository;
        this.docenteRepository = docenteRepository;
        this.cursoRepository = cursoRepository;
        this.matriculaRepository = matriculaRepository;
    }

    public DashboardResponse resumen() {
        Map<EstadoEstudiante, Long> porEstado = estudianteRepository.contarPorEstado().stream()
                .collect(Collectors.toMap(ConteoPorClave::getClave, ConteoPorClave::getTotal));

        List<ConteoItem> estados = Arrays.stream(EstadoEstudiante.values())
                .map(estado -> new ConteoItem(estado.name(), estado.getDescripcion(), porEstado.getOrDefault(estado, 0L)))
                .toList();

        List<ConteoItem> facultades = estudianteRepository.contarPorFacultad().stream()
                .map(conteo -> new ConteoItem(conteo.getClave().name(), conteo.getClave().getNombre(), conteo.getTotal()))
                .toList();

        List<EstudianteResponse> ultimos = estudianteRepository.findTop5ByOrderByFechaRegistroDescIdDesc().stream()
                .map(EstudianteResponse::from)
                .toList();

        return new DashboardResponse(
                estudianteRepository.count(),
                porEstado.getOrDefault(EstadoEstudiante.ACTIVO, 0L),
                docenteRepository.count(),
                cursoRepository.count(),
                matriculaRepository.count(),
                estados,
                facultades,
                ultimos
        );
    }
}
