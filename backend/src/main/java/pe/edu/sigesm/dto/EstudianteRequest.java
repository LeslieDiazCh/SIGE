package pe.edu.sigesm.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import pe.edu.sigesm.domain.EstadoEstudiante;
import pe.edu.sigesm.domain.Facultad;
import pe.edu.sigesm.validation.EdadEntre;
import pe.edu.sigesm.validation.Patrones;

import java.time.LocalDate;

public record EstudianteRequest(

        @NotBlank(message = "El código es obligatorio")
        @Pattern(regexp = Patrones.CODIGO_ESTUDIANTE, message = "El código debe tener 8 dígitos e iniciar con el año de ingreso (ej. 20231045)")
        String codigo,

        @NotBlank(message = "Los nombres son obligatorios")
        @Size(min = 2, max = 60, message = "Los nombres deben tener entre 2 y 60 caracteres")
        @Pattern(regexp = Patrones.NOMBRE, message = "Los nombres solo pueden contener letras")
        String nombres,

        @NotBlank(message = "El apellido paterno es obligatorio")
        @Size(min = 2, max = 40, message = "El apellido paterno debe tener entre 2 y 40 caracteres")
        @Pattern(regexp = Patrones.NOMBRE, message = "El apellido paterno solo puede contener letras")
        String apellidoPaterno,

        @NotBlank(message = "El apellido materno es obligatorio")
        @Size(min = 2, max = 40, message = "El apellido materno debe tener entre 2 y 40 caracteres")
        @Pattern(regexp = Patrones.NOMBRE, message = "El apellido materno solo puede contener letras")
        String apellidoMaterno,

        @NotBlank(message = "El DNI es obligatorio")
        @Pattern(regexp = Patrones.DNI, message = "El DNI debe tener exactamente 8 dígitos")
        String dni,

        @NotBlank(message = "El correo es obligatorio")
        @Size(max = 100, message = "El correo no debe superar los 100 caracteres")
        @Email(message = "El correo no tiene un formato válido")
        @Pattern(regexp = Patrones.CORREO_INSTITUCIONAL, message = "Debe registrar el correo institucional (@unmsm.edu.pe)")
        String correo,

        @Pattern(regexp = Patrones.TELEFONO_OPCIONAL, message = "El teléfono debe tener 9 dígitos e iniciar con 9")
        String telefono,

        @NotNull(message = "La fecha de nacimiento es obligatoria")
        @EdadEntre(min = 15, max = 80, message = "El estudiante debe tener entre 15 y 80 años")
        LocalDate fechaNacimiento,

        @NotNull(message = "La facultad es obligatoria")
        Facultad facultad,

        @NotBlank(message = "La escuela profesional es obligatoria")
        @Size(min = 3, max = 100, message = "La escuela profesional debe tener entre 3 y 100 caracteres")
        String escuela,

        @NotNull(message = "El ciclo es obligatorio")
        @Min(value = 1, message = "El ciclo debe estar entre 1 y 12")
        @Max(value = 12, message = "El ciclo debe estar entre 1 y 12")
        Integer ciclo,

        @NotNull(message = "El estado es obligatorio")
        EstadoEstudiante estado
) {
}
