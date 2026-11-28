package pe.edu.sigesm.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.sigesm.domain.Docente;

import java.util.List;

public interface DocenteRepository extends JpaRepository<Docente, Long> {

    List<Docente> findAllByOrderByApellidoPaternoAscApellidoMaternoAscNombresAsc();

    boolean existsByCodigo(String codigo);

    boolean existsByDni(String dni);

    boolean existsByCorreo(String correo);

    boolean existsByCodigoAndIdNot(String codigo, Long id);

    boolean existsByDniAndIdNot(String dni, Long id);

    boolean existsByCorreoAndIdNot(String correo, Long id);
}
