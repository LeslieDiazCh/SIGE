package pe.edu.sigesm.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pe.edu.sigesm.domain.CategoriaDocente;
import pe.edu.sigesm.domain.EstadoEstudiante;
import pe.edu.sigesm.domain.Facultad;
import pe.edu.sigesm.dto.CatalogoItem;
import pe.edu.sigesm.dto.CatalogosResponse;

import java.util.Arrays;
import java.util.Comparator;

@RestController
@RequestMapping("/api/catalogos")
public class CatalogoController {

    private static final CatalogosResponse CATALOGOS = new CatalogosResponse(
            Arrays.stream(Facultad.values())
                    .map(f -> new CatalogoItem(f.name(), f.getNombre()))
                    .sorted(Comparator.comparing(CatalogoItem::descripcion))
                    .toList(),
            Arrays.stream(EstadoEstudiante.values())
                    .map(e -> new CatalogoItem(e.name(), e.getDescripcion()))
                    .toList(),
            Arrays.stream(CategoriaDocente.values())
                    .map(c -> new CatalogoItem(c.name(), c.getDescripcion()))
                    .toList()
    );

    @GetMapping
    public CatalogosResponse catalogos() {
        return CATALOGOS;
    }
}
