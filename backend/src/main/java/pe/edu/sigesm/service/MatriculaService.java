package pe.edu.sigesm.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.sigesm.domain.Curso;
import pe.edu.sigesm.domain.EstadoEstudiante;
import pe.edu.sigesm.domain.Estudiante;
import pe.edu.sigesm.domain.Matricula;
import pe.edu.sigesm.domain.Rol;
import pe.edu.sigesm.domain.Usuario;
import pe.edu.sigesm.dto.CalificacionRequest;
import pe.edu.sigesm.dto.MatriculaRequest;
import pe.edu.sigesm.dto.MatriculaResponse;
import pe.edu.sigesm.exception.ConflictoException;
import pe.edu.sigesm.exception.RecursoNoEncontradoException;
import pe.edu.sigesm.exception.ReglaNegocioException;
import pe.edu.sigesm.repository.MatriculaRepository;
import pe.edu.sigesm.security.PermisoDenegadoException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class MatriculaService {

    private final MatriculaRepository matriculaRepository;
    private final CursoService cursoService;
    private final EstudianteService estudianteService;

    public MatriculaService(MatriculaRepository matriculaRepository, CursoService cursoService, EstudianteService estudianteService) {
        this.matriculaRepository = matriculaRepository;
        this.cursoService = cursoService;
        this.estudianteService = estudianteService;
    }

    public List<MatriculaResponse> listarPorCurso(Long cursoId, Usuario usuario) {
        Curso curso = cursoService.buscar(cursoId);
        if (usuario.getRol() == Rol.DOCENTE) {
            verificarDocenteDelCurso(curso, usuario);
        }
        return matriculaRepository.findByCursoIdOrdenado(cursoId).stream()
                .map(MatriculaResponse::from)
                .toList();
    }

    public List<MatriculaResponse> listarDelEstudiante(Usuario usuario) {
        Estudiante estudiante = usuario.getEstudiante();
        if (estudiante == null) {
            throw new PermisoDenegadoException("La cuenta actual no está asociada a un estudiante");
        }
        return matriculaRepository.findByEstudianteIdOrdenado(estudiante.getId()).stream()
                .map(MatriculaResponse::from)
                .toList();
    }

    @Transactional
    public MatriculaResponse matricular(Long cursoId, MatriculaRequest request) {
        Curso curso = cursoService.buscar(cursoId);
        Estudiante estudiante = estudianteService.buscar(request.estudianteId());
        if (estudiante.getEstado() != EstadoEstudiante.ACTIVO) {
            throw new ReglaNegocioException("Solo se pueden matricular estudiantes en estado Activo");
        }
        if (matriculaRepository.existsByEstudianteIdAndCursoId(estudiante.getId(), cursoId)) {
            throw new ConflictoException("El estudiante ya se encuentra matriculado en este curso");
        }
        if (matriculaRepository.countByCursoId(cursoId) >= curso.getVacantes()) {
            throw new ReglaNegocioException("El curso no tiene vacantes disponibles");
        }
        Matricula matricula = new Matricula();
        matricula.setCurso(curso);
        matricula.setEstudiante(estudiante);
        return MatriculaResponse.from(matriculaRepository.save(matricula));
    }

    @Transactional
    public void retirar(Long matriculaId) {
        Matricula matricula = buscar(matriculaId);
        matriculaRepository.delete(matricula);
    }

    @Transactional
    public MatriculaResponse calificar(Long matriculaId, CalificacionRequest request, Usuario usuario) {
        Matricula matricula = buscar(matriculaId);
        verificarDocenteDelCurso(matricula.getCurso(), usuario);
        matricula.setNotaPracticas(normalizarNota(request.notaPracticas()));
        matricula.setNotaParcial(normalizarNota(request.notaParcial()));
        matricula.setNotaFinal(normalizarNota(request.notaFinal()));
        return MatriculaResponse.from(matriculaRepository.save(matricula));
    }

    private Matricula buscar(Long id) {
        return matriculaRepository.findWithDetalleById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("La matrícula", id));
    }

    private void verificarDocenteDelCurso(Curso curso, Usuario usuario) {
        boolean esDocenteDelCurso = usuario.getDocente() != null
                && curso.getDocente() != null
                && curso.getDocente().getId().equals(usuario.getDocente().getId());
        if (!esDocenteDelCurso) {
            throw new PermisoDenegadoException("Solo el docente asignado puede gestionar las calificaciones de este curso");
        }
    }

    private BigDecimal normalizarNota(BigDecimal nota) {
        return nota == null ? null : nota.setScale(2, RoundingMode.HALF_UP);
    }
}
