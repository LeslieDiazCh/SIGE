package pe.edu.sigesm.security;

import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.authentication.AuthenticationCredentialsNotFoundException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import pe.edu.sigesm.domain.Usuario;
import pe.edu.sigesm.repository.UsuarioRepository;

@Service
public class SesionService {

    private final UsuarioRepository usuarioRepository;

    public SesionService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public Usuario usuarioActual() {
        Authentication autenticacion = SecurityContextHolder.getContext().getAuthentication();
        if (autenticacion == null || autenticacion instanceof AnonymousAuthenticationToken) {
            throw new AuthenticationCredentialsNotFoundException("No existe una sesión activa");
        }
        return usuarioRepository.findByUsername(autenticacion.getName())
                .orElseThrow(() -> new AuthenticationCredentialsNotFoundException("El usuario de la sesión ya no existe"));
    }
}
