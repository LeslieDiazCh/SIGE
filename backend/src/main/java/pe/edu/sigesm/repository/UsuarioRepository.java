package pe.edu.sigesm.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.sigesm.domain.Usuario;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByUsername(String username);

    Optional<Usuario> findByEstudianteId(Long estudianteId);

    Optional<Usuario> findByDocenteId(Long docenteId);

    boolean existsByUsername(String username);
}
