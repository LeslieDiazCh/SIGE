package pe.edu.sigesm.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record MatriculaRequest(

        @NotNull(message = "Debe seleccionar un estudiante")
        @Positive(message = "El estudiante seleccionado no es válido")
        Long estudianteId
) {
}
