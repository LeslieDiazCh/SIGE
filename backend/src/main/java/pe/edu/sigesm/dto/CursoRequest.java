package pe.edu.sigesm.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import pe.edu.sigesm.domain.Facultad;
import pe.edu.sigesm.validation.Patrones;

public record CursoRequest(

        @NotBlank(message = "El código es obligatorio")
        @Pattern(regexp = Patrones.CODIGO_CURSO, message = "El código debe tener 2 o 3 letras mayúsculas seguidas de 3 dígitos (ej. SIS301)")
        String codigo,

        @NotBlank(message = "El nombre es obligatorio")
        @Size(min = 3, max = 100, message = "El nombre debe tener entre 3 y 100 caracteres")
        String nombre,

        @NotNull(message = "Los créditos son obligatorios")
        @Min(value = 1, message = "Los créditos deben estar entre 1 y 6")
        @Max(value = 6, message = "Los créditos deben estar entre 1 y 6")
        Integer creditos,

        @NotNull(message = "El ciclo es obligatorio")
        @Min(value = 1, message = "El ciclo debe estar entre 1 y 12")
        @Max(value = 12, message = "El ciclo debe estar entre 1 y 12")
        Integer ciclo,

        @NotBlank(message = "El periodo es obligatorio")
        @Pattern(regexp = Patrones.PERIODO, message = "El periodo debe tener el formato AAAA-I o AAAA-II (ej. 2026-II)")
        String periodo,

        @NotNull(message = "Las vacantes son obligatorias")
        @Min(value = 5, message = "Las vacantes deben estar entre 5 y 60")
        @Max(value = 60, message = "Las vacantes deben estar entre 5 y 60")
        Integer vacantes,

        @NotNull(message = "La facultad es obligatoria")
        Facultad facultad,

        @Positive(message = "El docente seleccionado no es válido")
        Long docenteId
) {
}
