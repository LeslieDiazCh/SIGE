package pe.edu.sigesm.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import pe.edu.sigesm.domain.EstadoEstudiante;
import pe.edu.sigesm.domain.Estudiante;
import pe.edu.sigesm.domain.Facultad;

import java.util.List;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {

    List<Estudiante> findAllByOrderByApellidoPaternoAscApellidoMaternoAscNombresAsc();

    List<Estudiante> findByEstadoOrderByApellidoPaternoAscApellidoMaternoAscNombresAsc(EstadoEstudiante estado);

    List<Estudiante> findTop5ByOrderByFechaRegistroDescIdDesc();

    boolean existsByCodigo(String codigo);

    boolean existsByDni(String dni);

    boolean existsByCorreo(String correo);

    boolean existsByCodigoAndIdNot(String codigo, Long id);

    boolean existsByDniAndIdNot(String dni, Long id);

    boolean existsByCorreoAndIdNot(String correo, Long id);

    long countByEstado(EstadoEstudiante estado);

    @Query("select e.estado as clave, count(e) as total from Estudiante e group by e.estado")
    List<ConteoPorClave<EstadoEstudiante>> contarPorEstado();

    @Query("select e.facultad as clave, count(e) as total from Estudiante e group by e.facultad order by count(e) desc")
    List<ConteoPorClave<Facultad>> contarPorFacultad();
}
