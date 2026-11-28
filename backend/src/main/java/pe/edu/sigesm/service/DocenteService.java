package pe.edu.sigesm.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.sigesm.domain.Docente;
import pe.edu.sigesm.dto.DocenteRequest;
import pe.edu.sigesm.dto.DocenteResponse;
import pe.edu.sigesm.exception.ConflictoException;
import pe.edu.sigesm.exception.RecursoNoEncontradoException;
import pe.edu.sigesm.repository.CursoRepository;
import pe.edu.sigesm.repository.DocenteRepository;
import pe.edu.sigesm.validation.Normalizador;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional(readOnly = true)
public class DocenteService {

    private final DocenteRepository docenteRepository;
    private final CursoRepository cursoRepository;
    private final CuentaService cuentaService;

    public DocenteService(DocenteRepository docenteRepository, CursoRepository cursoRepository, CuentaService cuentaService) {
        this.docenteRepository = docenteRepository;
        this.cursoRepository = cursoRepository;
        this.cuentaService = cuentaService;
    }

    public List<DocenteResponse> listar() {
        return docenteRepository.findAllByOrderByApellidoPaternoAscApellidoMaternoAscNombresAsc()
                .stream()
                .map(DocenteResponse::from)
                .toList();
    }

    public DocenteResponse obtener(Long id) {
        return DocenteResponse.from(buscar(id));
    }

    @Transactional
    public DocenteResponse crear(DocenteRequest request) {
        Docente docente = new Docente();
        aplicarDatos(docente, request);
        validarUnicidad(docente, null);
        Docente guardado = docenteRepository.save(docente);
        cuentaService.crearCuentaDocente(guardado);
        return DocenteResponse.from(guardado);
    }

    @Transactional
    public DocenteResponse actualizar(Long id, DocenteRequest request) {
        Docente docente = buscar(id);
        aplicarDatos(docente, request);
        validarUnicidad(docente, id);
        Docente guardado = docenteRepository.save(docente);
        cuentaService.sincronizarCuentaDocente(guardado);
        return DocenteResponse.from(guardado);
    }

    @Transactional
    public void eliminar(Long id) {
        Docente docente = buscar(id);
        if (cursoRepository.existsByDocenteId(id)) {
            throw new ConflictoException("No se puede eliminar al docente porque tiene cursos asignados. Reasigne sus cursos antes de eliminarlo");
        }
        cuentaService.eliminarCuentaDocente(id);
        docenteRepository.delete(docente);
    }

    Docente buscar(Long id) {
        return docenteRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("El docente", id));
    }

    private void aplicarDatos(Docente docente, DocenteRequest request) {
        docente.setCodigo(Normalizador.mayusculas(request.codigo()));
        docente.setNombres(Normalizador.nombrePropio(request.nombres()));
        docente.setApellidoPaterno(Normalizador.nombrePropio(request.apellidoPaterno()));
        docente.setApellidoMaterno(Normalizador.nombrePropio(request.apellidoMaterno()));
        docente.setDni(request.dni().trim());
        docente.setCorreo(Normalizador.correo(request.correo()));
        docente.setTelefono(Normalizador.opcional(request.telefono()));
        docente.setFacultad(request.facultad());
        docente.setCategoria(request.categoria());
    }

    private void validarUnicidad(Docente docente, Long id) {
        Map<String, String> conflictos = new LinkedHashMap<>();
        boolean codigoDuplicado = id == null
                ? docenteRepository.existsByCodigo(docente.getCodigo())
                : docenteRepository.existsByCodigoAndIdNot(docente.getCodigo(), id);
        Long cuentaId = id == null ? null : cuentaService.idCuentaDocente(id);
        if (codigoDuplicado || !cuentaService.usuarioDisponible(docente.getCodigo(), cuentaId)) {
            conflictos.put("codigo", "El código " + docente.getCodigo() + " ya está registrado");
        }
        boolean dniDuplicado = id == null
                ? docenteRepository.existsByDni(docente.getDni())
                : docenteRepository.existsByDniAndIdNot(docente.getDni(), id);
        if (dniDuplicado) {
            conflictos.put("dni", "El DNI " + docente.getDni() + " ya está registrado");
        }
        boolean correoDuplicado = id == null
                ? docenteRepository.existsByCorreo(docente.getCorreo())
                : docenteRepository.existsByCorreoAndIdNot(docente.getCorreo(), id);
        if (correoDuplicado) {
            conflictos.put("correo", "El correo " + docente.getCorreo() + " ya está registrado");
        }
        if (!conflictos.isEmpty()) {
            throw new ConflictoException("Ya existe un docente con algunos de los datos ingresados", conflictos);
        }
    }
}
