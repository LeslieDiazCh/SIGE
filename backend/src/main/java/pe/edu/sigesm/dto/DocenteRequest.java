package pe.edu.sigesm.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import pe.edu.sigesm.domain.CategoriaDocente;
import pe.edu.sigesm.domain.Facultad;
import pe.edu.sigesm.validation.Patrones;

public record DocenteRequest(

        @NotBlank(message = "El código es obligatorio")
        @Pattern(regexp = Patrones.CODIGO_DOCENTE, message = "El código debe iniciar con D seguido de 5 dígitos (ej. D10234)")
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

        @NotNull(message = "La facultad es obligatoria")
        Facultad facultad,

        @NotNull(message = "La categoría es obligatoria")
        CategoriaDocente categoria
) {
}
