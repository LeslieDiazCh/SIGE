package pe.edu.sigesm.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pe.edu.sigesm.dto.CursoResponse;
import pe.edu.sigesm.dto.MatriculaResponse;
import pe.edu.sigesm.security.SesionService;
import pe.edu.sigesm.service.CursoService;
import pe.edu.sigesm.service.MatriculaService;

import java.util.List;

@RestController
@RequestMapping("/api/me")
public class PerfilController {

    private final CursoService cursoService;
    private final MatriculaService matriculaService;
    private final SesionService sesionService;

    public PerfilController(CursoService cursoService, MatriculaService matriculaService, SesionService sesionService) {
        this.cursoService = cursoService;
        this.matriculaService = matriculaService;
        this.sesionService = sesionService;
    }

    @GetMapping("/cursos")
    @PreAuthorize("hasRole('DOCENTE')")
    public List<CursoResponse> misCursos() {
        return cursoService.listarDelDocente(sesionService.usuarioActual());
    }

    @GetMapping("/matriculas")
    @PreAuthorize("hasRole('ESTUDIANTE')")
    public List<MatriculaResponse> misMatriculas() {
        return matriculaService.listarDelEstudiante(sesionService.usuarioActual());
    }
}
