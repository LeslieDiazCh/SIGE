package pe.edu.sigesm.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.sigesm.domain.EstadoEstudiante;
import pe.edu.sigesm.domain.Estudiante;
import pe.edu.sigesm.dto.EstudianteRequest;
import pe.edu.sigesm.dto.EstudianteResponse;
import pe.edu.sigesm.exception.ConflictoException;
import pe.edu.sigesm.exception.RecursoNoEncontradoException;
import pe.edu.sigesm.repository.EstudianteRepository;
import pe.edu.sigesm.repository.MatriculaRepository;
import pe.edu.sigesm.validation.Normalizador;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional(readOnly = true)
public class EstudianteService {

    private final EstudianteRepository estudianteRepository;
    private final MatriculaRepository matriculaRepository;
    private final CuentaService cuentaService;

    public EstudianteService(EstudianteRepository estudianteRepository,
                             MatriculaRepository matriculaRepository,
                             CuentaService cuentaService) {
        this.estudianteRepository = estudianteRepository;
        this.matriculaRepository = matriculaRepository;
        this.cuentaService = cuentaService;
    }

    public List<EstudianteResponse> listar(EstadoEstudiante estado) {
        List<Estudiante> estudiantes = estado == null
                ? estudianteRepository.findAllByOrderByApellidoPaternoAscApellidoMaternoAscNombresAsc()
                : estudianteRepository.findByEstadoOrderByApellidoPaternoAscApellidoMaternoAscNombresAsc(estado);
        return estudiantes.stream().map(EstudianteResponse::from).toList();
    }

    public EstudianteResponse obtener(Long id) {
        return EstudianteResponse.from(buscar(id));
    }

    @Transactional
    public EstudianteResponse crear(EstudianteRequest request) {
        Estudiante estudiante = new Estudiante();
        aplicarDatos(estudiante, request);
        validarUnicidad(estudiante, null);
        Estudiante guardado = estudianteRepository.save(estudiante);
        cuentaService.crearCuentaEstudiante(guardado);
        return EstudianteResponse.from(guardado);
    }

    @Transactional
    public EstudianteResponse actualizar(Long id, EstudianteRequest request) {
        Estudiante estudiante = buscar(id);
        aplicarDatos(estudiante, request);
        validarUnicidad(estudiante, id);
        Estudiante guardado = estudianteRepository.save(estudiante);
        cuentaService.sincronizarCuentaEstudiante(guardado);
        return EstudianteResponse.from(guardado);
    }

    @Transactional
    public void eliminar(Long id) {
        Estudiante estudiante = buscar(id);
        matriculaRepository.eliminarPorEstudiante(id);
        cuentaService.eliminarCuentaEstudiante(id);
        estudianteRepository.delete(estudiante);
    }

    Estudiante buscar(Long id) {
        return estudianteRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("El estudiante", id));
    }

    private void aplicarDatos(Estudiante estudiante, EstudianteRequest request) {
        estudiante.setCodigo(request.codigo().trim());
        estudiante.setNombres(Normalizador.nombrePropio(request.nombres()));
        estudiante.setApellidoPaterno(Normalizador.nombrePropio(request.apellidoPaterno()));
        estudiante.setApellidoMaterno(Normalizador.nombrePropio(request.apellidoMaterno()));
        estudiante.setDni(request.dni().trim());
        estudiante.setCorreo(Normalizador.correo(request.correo()));
        estudiante.setTelefono(Normalizador.opcional(request.telefono()));
        estudiante.setFechaNacimiento(request.fechaNacimiento());
        estudiante.setFacultad(request.facultad());
        estudiante.setEscuela(Normalizador.texto(request.escuela()));
        estudiante.setCiclo(request.ciclo());
        estudiante.setEstado(request.estado());
    }

    private void validarUnicidad(Estudiante estudiante, Long id) {
        Map<String, String> conflictos = new LinkedHashMap<>();
        boolean codigoDuplicado = id == null
                ? estudianteRepository.existsByCodigo(estudiante.getCodigo())
                : estudianteRepository.existsByCodigoAndIdNot(estudiante.getCodigo(), id);
        Long cuentaId = id == null ? null : cuentaService.idCuentaEstudiante(id);
        if (codigoDuplicado || !cuentaService.usuarioDisponible(estudiante.getCodigo(), cuentaId)) {
            conflictos.put("codigo", "El código " + estudiante.getCodigo() + " ya está registrado");
        }
        boolean dniDuplicado = id == null
                ? estudianteRepository.existsByDni(estudiante.getDni())
                : estudianteRepository.existsByDniAndIdNot(estudiante.getDni(), id);
        if (dniDuplicado) {
            conflictos.put("dni", "El DNI " + estudiante.getDni() + " ya está registrado");
        }
        boolean correoDuplicado = id == null
                ? estudianteRepository.existsByCorreo(estudiante.getCorreo())
                : estudianteRepository.existsByCorreoAndIdNot(estudiante.getCorreo(), id);
        if (correoDuplicado) {
            conflictos.put("correo", "El correo " + estudiante.getCorreo() + " ya está registrado");
        }
        if (!conflictos.isEmpty()) {
            throw new ConflictoException("Ya existe un estudiante con algunos de los datos ingresados", conflictos);
        }
    }
}
