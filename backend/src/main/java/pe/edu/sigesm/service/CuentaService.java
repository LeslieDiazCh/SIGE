package pe.edu.sigesm.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.sigesm.domain.Docente;
import pe.edu.sigesm.domain.Estudiante;
import pe.edu.sigesm.domain.Rol;
import pe.edu.sigesm.domain.Usuario;
import pe.edu.sigesm.repository.UsuarioRepository;

@Service
@Transactional
public class CuentaService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public CuentaService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Usuario crearAdministrador(String username, String password, String nombre) {
        Usuario usuario = new Usuario();
        usuario.setUsername(username);
        usuario.setPassword(passwordEncoder.encode(password));
        usuario.setNombreMostrado(nombre);
        usuario.setRol(Rol.ADMIN);
        return usuarioRepository.save(usuario);
    }

    public void crearCuentaEstudiante(Estudiante estudiante) {
        Usuario usuario = new Usuario();
        usuario.setUsername(estudiante.getCodigo());
        usuario.setPassword(passwordEncoder.encode(estudiante.getDni()));
        usuario.setNombreMostrado(estudiante.getNombreCompleto());
        usuario.setRol(Rol.ESTUDIANTE);
        usuario.setEstudiante(estudiante);
        usuarioRepository.save(usuario);
    }

    public void sincronizarCuentaEstudiante(Estudiante estudiante) {
        usuarioRepository.findByEstudianteId(estudiante.getId()).ifPresentOrElse(usuario -> {
            usuario.setUsername(estudiante.getCodigo());
            usuario.setNombreMostrado(estudiante.getNombreCompleto());
        }, () -> crearCuentaEstudiante(estudiante));
    }

    public void eliminarCuentaEstudiante(Long estudianteId) {
        usuarioRepository.findByEstudianteId(estudianteId).ifPresent(usuarioRepository::delete);
    }

    public void crearCuentaDocente(Docente docente) {
        Usuario usuario = new Usuario();
        usuario.setUsername(docente.getCodigo());
        usuario.setPassword(passwordEncoder.encode(docente.getDni()));
        usuario.setNombreMostrado(docente.getNombreCompleto());
        usuario.setRol(Rol.DOCENTE);
        usuario.setDocente(docente);
        usuarioRepository.save(usuario);
    }

    public void sincronizarCuentaDocente(Docente docente) {
        usuarioRepository.findByDocenteId(docente.getId()).ifPresentOrElse(usuario -> {
            usuario.setUsername(docente.getCodigo());
            usuario.setNombreMostrado(docente.getNombreCompleto());
        }, () -> crearCuentaDocente(docente));
    }

    public void eliminarCuentaDocente(Long docenteId) {
        usuarioRepository.findByDocenteId(docenteId).ifPresent(usuarioRepository::delete);
    }

    @Transactional(readOnly = true)
    public boolean usuarioDisponible(String username, Long usuarioActualId) {
        return usuarioRepository.findByUsername(username)
                .map(usuario -> usuario.getId().equals(usuarioActualId))
                .orElse(true);
    }

    @Transactional(readOnly = true)
    public Long idCuentaEstudiante(Long estudianteId) {
        return usuarioRepository.findByEstudianteId(estudianteId).map(Usuario::getId).orElse(null);
    }

    @Transactional(readOnly = true)
    public Long idCuentaDocente(Long docenteId) {
        return usuarioRepository.findByDocenteId(docenteId).map(Usuario::getId).orElse(null);
    }
}
