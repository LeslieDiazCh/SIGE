package pe.edu.sigesm.repository;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import pe.edu.sigesm.domain.Matricula;

import java.util.List;
import java.util.Optional;

public interface MatriculaRepository extends JpaRepository<Matricula, Long> {

    @EntityGraph(attributePaths = {"estudiante", "curso", "curso.docente"})
    @Query("select m from Matricula m where m.curso.id = :cursoId order by m.estudiante.apellidoPaterno, m.estudiante.apellidoMaterno, m.estudiante.nombres")
    List<Matricula> findByCursoIdOrdenado(Long cursoId);

    @EntityGraph(attributePaths = {"estudiante", "curso", "curso.docente"})
    @Query("select m from Matricula m where m.estudiante.id = :estudianteId order by m.curso.periodo desc, m.curso.nombre")
    List<Matricula> findByEstudianteIdOrdenado(Long estudianteId);

    @EntityGraph(attributePaths = {"estudiante", "curso", "curso.docente"})
    Optional<Matricula> findWithDetalleById(Long id);

    boolean existsByEstudianteIdAndCursoId(Long estudianteId, Long cursoId);

    boolean existsByCursoId(Long cursoId);

    long countByCursoId(Long cursoId);

    @Query("select m.curso.id as clave, count(m) as total from Matricula m group by m.curso.id")
    List<ConteoPorClave<Long>> contarPorCurso();

    @Modifying
    @Query("delete from Matricula m where m.estudiante.id = :estudianteId")
    void eliminarPorEstudiante(Long estudianteId);
}
