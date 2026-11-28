package pe.edu.sigesm.controller;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import pe.edu.sigesm.dto.CursoRequest;
import pe.edu.sigesm.dto.CursoResponse;
import pe.edu.sigesm.dto.MatriculaRequest;
import pe.edu.sigesm.dto.MatriculaResponse;
import pe.edu.sigesm.security.SesionService;
import pe.edu.sigesm.service.CursoService;
import pe.edu.sigesm.service.MatriculaService;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/cursos")
public class CursoController {

    private final CursoService cursoService;
    private final MatriculaService matriculaService;
    private final SesionService sesionService;

    public CursoController(CursoService cursoService, MatriculaService matriculaService, SesionService sesionService) {
        this.cursoService = cursoService;
        this.matriculaService = matriculaService;
        this.sesionService = sesionService;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<CursoResponse> listar() {
        return cursoService.listar();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'DOCENTE')")
    public CursoResponse obtener(@PathVariable Long id) {
        return cursoService.obtener(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CursoResponse> crear(@Valid @RequestBody CursoRequest request) {
        CursoResponse creado = cursoService.crear(request);
        URI ubicacion = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(creado.id()).toUri();
        return ResponseEntity.created(ubicacion).body(creado);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public CursoResponse actualizar(@PathVariable Long id, @Valid @RequestBody CursoRequest request) {
        return cursoService.actualizar(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        cursoService.eliminar(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/matriculas")
    @PreAuthorize("hasAnyRole('ADMIN', 'DOCENTE')")
    public List<MatriculaResponse> listarMatriculas(@PathVariable Long id) {
        return matriculaService.listarPorCurso(id, sesionService.usuarioActual());
    }

    @PostMapping("/{id}/matriculas")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MatriculaResponse> matricular(@PathVariable Long id, @Valid @RequestBody MatriculaRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(matriculaService.matricular(id, request));
    }
}
