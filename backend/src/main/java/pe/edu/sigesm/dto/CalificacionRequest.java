package pe.edu.sigesm.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;

import java.math.BigDecimal;

public record CalificacionRequest(

        @DecimalMin(value = "0.0", message = "La nota de prácticas debe estar entre 0 y 20")
        @DecimalMax(value = "20.0", message = "La nota de prácticas debe estar entre 0 y 20")
        @Digits(integer = 2, fraction = 2, message = "La nota de prácticas admite como máximo 2 decimales")
        BigDecimal notaPracticas,

        @DecimalMin(value = "0.0", message = "La nota del examen parcial debe estar entre 0 y 20")
        @DecimalMax(value = "20.0", message = "La nota del examen parcial debe estar entre 0 y 20")
        @Digits(integer = 2, fraction = 2, message = "La nota del examen parcial admite como máximo 2 decimales")
        BigDecimal notaParcial,

        @DecimalMin(value = "0.0", message = "La nota del examen final debe estar entre 0 y 20")
        @DecimalMax(value = "20.0", message = "La nota del examen final debe estar entre 0 y 20")
        @Digits(integer = 2, fraction = 2, message = "La nota del examen final admite como máximo 2 decimales")
        BigDecimal notaFinal
) {
}
