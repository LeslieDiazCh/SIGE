package pe.edu.sigesm.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.sigesm.domain.Curso;
import pe.edu.sigesm.domain.Docente;
import pe.edu.sigesm.domain.Usuario;
import pe.edu.sigesm.dto.CursoRequest;
import pe.edu.sigesm.dto.CursoResponse;
import pe.edu.sigesm.exception.ConflictoException;
import pe.edu.sigesm.exception.RecursoNoEncontradoException;
import pe.edu.sigesm.exception.ReglaNegocioException;
import pe.edu.sigesm.repository.ConteoPorClave;
import pe.edu.sigesm.repository.CursoRepository;
import pe.edu.sigesm.repository.MatriculaRepository;
import pe.edu.sigesm.security.PermisoDenegadoException;
import pe.edu.sigesm.validation.Normalizador;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class CursoService {

    private final CursoRepository cursoRepository;
    private final MatriculaRepository matriculaRepository;
    private final DocenteService docenteService;

    public CursoService(CursoRepository cursoRepository, MatriculaRepository matriculaRepository, DocenteService docenteService) {
        this.cursoRepository = cursoRepository;
        this.matriculaRepository = matriculaRepository;
        this.docenteService = docenteService;
    }

    public List<CursoResponse> listar() {
        Map<Long, Long> matriculados = matriculadosPorCurso();
        return cursoRepository.findAllByOrderByPeriodoDescCicloAscNombreAsc()
                .stream()
                .map(curso -> CursoResponse.from(curso, matriculados.getOrDefault(curso.getId(), 0L)))
                .toList();
    }

    public List<CursoResponse> listarDelDocente(Usuario usuario) {
        Docente docente = usuario.getDocente();
        if (docente == null) {
            throw new PermisoDenegadoException("La cuenta actual no está asociada a un docente");
        }
        Map<Long, Long> matriculados = matriculadosPorCurso();
        return cursoRepository.findByDocenteIdOrderByPeriodoDescNombreAsc(docente.getId())
                .stream()
                .map(curso -> CursoResponse.from(curso, matriculados.getOrDefault(curso.getId(), 0L)))
                .toList();
    }

    public CursoResponse obtener(Long id) {
        Curso curso = buscar(id);
        return CursoResponse.from(curso, matriculaRepository.countByCursoId(id));
    }

    @Transactional
    public CursoResponse crear(CursoRequest request) {
        Curso curso = new Curso();
        aplicarDatos(curso, request);
        if (cursoRepository.existsByCodigoAndPeriodo(curso.getCodigo(), curso.getPeriodo())) {
            throw conflictoCodigo(curso);
        }
        return CursoResponse.from(cursoRepository.save(curso), 0);
    }

    @Transactional
    public CursoResponse actualizar(Long id, CursoRequest request) {
        Curso curso = buscar(id);
        aplicarDatos(curso, request);
        if (cursoRepository.existsByCodigoAndPeriodoAndIdNot(curso.getCodigo(), curso.getPeriodo(), id)) {
            throw conflictoCodigo(curso);
        }
        long matriculados = matriculaRepository.countByCursoId(id);
        if (curso.getVacantes() < matriculados) {
            throw new ReglaNegocioException("Las vacantes no pueden ser menores que los " + matriculados + " estudiantes ya matriculados");
        }
        return CursoResponse.from(cursoRepository.save(curso), matriculados);
    }

    @Transactional
    public void eliminar(Long id) {
        Curso curso = buscar(id);
        if (matriculaRepository.existsByCursoId(id)) {
            throw new ConflictoException("No se puede eliminar el curso porque tiene estudiantes matriculados. Retire las matrículas antes de eliminarlo");
        }
        cursoRepository.delete(curso);
    }

    Curso buscar(Long id) {
        return cursoRepository.findWithDocenteById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("El curso", id));
    }

    private void aplicarDatos(Curso curso, CursoRequest request) {
        curso.setCodigo(Normalizador.mayusculas(request.codigo()));
        curso.setNombre(Normalizador.texto(request.nombre()));
        curso.setCreditos(request.creditos());
        curso.setCiclo(request.ciclo());
        curso.setPeriodo(Normalizador.mayusculas(request.periodo()));
        curso.setVacantes(request.vacantes());
        curso.setFacultad(request.facultad());
        curso.setDocente(request.docenteId() == null ? null : docenteService.buscar(request.docenteId()));
    }

    private ConflictoException conflictoCodigo(Curso curso) {
        String mensaje = "El curso " + curso.getCodigo() + " ya está registrado en el periodo " + curso.getPeriodo();
        return new ConflictoException(mensaje, Map.of("codigo", mensaje));
    }

    private Map<Long, Long> matriculadosPorCurso() {
        return matriculaRepository.contarPorCurso().stream()
                .collect(Collectors.toMap(ConteoPorClave::getClave, ConteoPorClave::getTotal));
    }
}
