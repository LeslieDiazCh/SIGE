package pe.edu.sigesm.dto;

import java.util.List;

public record CatalogosResponse(
        List<CatalogoItem> facultades,
        List<CatalogoItem> estadosEstudiante,
        List<CatalogoItem> categoriasDocente
) {
}
