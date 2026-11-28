package pe.edu.sigesm.controller;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pe.edu.sigesm.dto.CalificacionRequest;
import pe.edu.sigesm.dto.MatriculaResponse;
import pe.edu.sigesm.security.SesionService;
import pe.edu.sigesm.service.MatriculaService;

@RestController
@RequestMapping("/api/matriculas")
public class MatriculaController {

    private final MatriculaService matriculaService;
    private final SesionService sesionService;

    public MatriculaController(MatriculaService matriculaService, SesionService sesionService) {
        this.matriculaService = matriculaService;
        this.sesionService = sesionService;
    }

    @PutMapping("/{id}/calificacion")
    @PreAuthorize("hasRole('DOCENTE')")
    public MatriculaResponse calificar(@PathVariable Long id, @Valid @RequestBody CalificacionRequest request) {
        return matriculaService.calificar(id, request, sesionService.usuarioActual());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> retirar(@PathVariable Long id) {
        matriculaService.retirar(id);
        return ResponseEntity.noContent().build();
    }
}
