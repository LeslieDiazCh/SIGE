package pe.edu.sigesm.service;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.context.SecurityContextHolderStrategy;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.sigesm.domain.Usuario;
import pe.edu.sigesm.dto.LoginRequest;
import pe.edu.sigesm.dto.UsuarioActualResponse;
import pe.edu.sigesm.security.SesionService;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final SecurityContextRepository securityContextRepository;
    private final SesionService sesionService;
    private final SecurityContextHolderStrategy contextHolderStrategy = SecurityContextHolder.getContextHolderStrategy();

    public AuthService(AuthenticationManager authenticationManager,
                       SecurityContextRepository securityContextRepository,
                       SesionService sesionService) {
        this.authenticationManager = authenticationManager;
        this.securityContextRepository = securityContextRepository;
        this.sesionService = sesionService;
    }

    @Transactional(readOnly = true)
    public UsuarioActualResponse iniciarSesion(LoginRequest request, HttpServletRequest httpRequest, HttpServletResponse httpResponse) {
        Authentication autenticacion = authenticationManager.authenticate(
                UsernamePasswordAuthenticationToken.unauthenticated(request.username().trim(), request.password()));

        HttpSession sesionPrevia = httpRequest.getSession(false);
        if (sesionPrevia != null) {
            httpRequest.changeSessionId();
        }

        SecurityContext contexto = contextHolderStrategy.createEmptyContext();
        contexto.setAuthentication(autenticacion);
        contextHolderStrategy.setContext(contexto);
        securityContextRepository.saveContext(contexto, httpRequest, httpResponse);

        return usuarioActual(httpRequest);
    }

    @Transactional(readOnly = true)
    public UsuarioActualResponse usuarioActual(HttpServletRequest httpRequest) {
        Usuario usuario = sesionService.usuarioActual();
        HttpSession sesion = httpRequest.getSession(false);
        int expiraEn = sesion != null ? sesion.getMaxInactiveInterval() : 0;
        return UsuarioActualResponse.from(usuario, expiraEn);
    }
}
