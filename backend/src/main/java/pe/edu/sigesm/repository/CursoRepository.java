package pe.edu.sigesm.repository;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.sigesm.domain.Curso;

import java.util.List;
import java.util.Optional;

public interface CursoRepository extends JpaRepository<Curso, Long> {

    @EntityGraph(attributePaths = "docente")
    List<Curso> findAllByOrderByPeriodoDescCicloAscNombreAsc();

    @EntityGraph(attributePaths = "docente")
    List<Curso> findByDocenteIdOrderByPeriodoDescNombreAsc(Long docenteId);

    @EntityGraph(attributePaths = "docente")
    Optional<Curso> findWithDocenteById(Long id);

    boolean existsByCodigoAndPeriodo(String codigo, String periodo);

    boolean existsByCodigoAndPeriodoAndIdNot(String codigo, String periodo, Long id);

    boolean existsByDocenteId(Long docenteId);
}
