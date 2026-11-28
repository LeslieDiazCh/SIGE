package pe.edu.sigesm.dto;

import pe.edu.sigesm.domain.Rol;
import pe.edu.sigesm.domain.Usuario;

public record UsuarioActualResponse(
        String username,
        String nombre,
        Rol rol,
        String rolDescripcion,
        int sesionExpiraEnSegundos
) {

    public static UsuarioActualResponse from(Usuario usuario, int sesionExpiraEnSegundos) {
        return new UsuarioActualResponse(
                usuario.getUsername(),
                usuario.getNombreMostrado(),
                usuario.getRol(),
                usuario.getRol().getDescripcion(),
                sesionExpiraEnSegundos
        );
    }
}
