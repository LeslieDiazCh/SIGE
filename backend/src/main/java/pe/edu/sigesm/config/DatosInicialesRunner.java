package pe.edu.sigesm.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.sigesm.domain.CategoriaDocente;
import pe.edu.sigesm.domain.Curso;
import pe.edu.sigesm.domain.Docente;
import pe.edu.sigesm.domain.EstadoEstudiante;
import pe.edu.sigesm.domain.Estudiante;
import pe.edu.sigesm.domain.Facultad;
import pe.edu.sigesm.domain.Matricula;
import pe.edu.sigesm.repository.CursoRepository;
import pe.edu.sigesm.repository.DocenteRepository;
import pe.edu.sigesm.repository.EstudianteRepository;
import pe.edu.sigesm.repository.MatriculaRepository;
import pe.edu.sigesm.repository.UsuarioRepository;
import pe.edu.sigesm.service.CuentaService;

import java.math.BigDecimal;
import java.time.LocalDate;

@Component
@ConditionalOnProperty(prefix = "app.datos-iniciales", name = "habilitados", havingValue = "true")
public class DatosInicialesRunner implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DatosInicialesRunner.class);
    private static final String PERIODO_ACTUAL = "2026-II";

    private final UsuarioRepository usuarioRepository;
    private final EstudianteRepository estudianteRepository;
    private final DocenteRepository docenteRepository;
    private final CursoRepository cursoRepository;
    private final MatriculaRepository matriculaRepository;
    private final CuentaService cuentaService;
    private final AppProperties appProperties;

    public DatosInicialesRunner(UsuarioRepository usuarioRepository,
                                EstudianteRepository estudianteRepository,
                                DocenteRepository docenteRepository,
                                CursoRepository cursoRepository,
                                MatriculaRepository matriculaRepository,
                                CuentaService cuentaService,
                                AppProperties appProperties) {
        this.usuarioRepository = usuarioRepository;
        this.estudianteRepository = estudianteRepository;
        this.docenteRepository = docenteRepository;
        this.cursoRepository = cursoRepository;
        this.matriculaRepository = matriculaRepository;
        this.cuentaService = cuentaService;
        this.appProperties = appProperties;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (usuarioRepository.count() > 0) {
            return;
        }

        cuentaService.crearAdministrador("admin", appProperties.datosIniciales().adminPassword(), "Administrador del Sistema");

        Docente quispe = docente("D10234", "Rosa Elena", "Quispe", "Huamán", "41237856", "rosa.quispe@unmsm.edu.pe", "987654321", Facultad.SISTEMAS, CategoriaDocente.PRINCIPAL);
        Docente mendoza = docente("D20517", "Carlos Alberto", "Mendoza", "Ríos", "40895123", "carlos.mendoza@unmsm.edu.pe", null, Facultad.SISTEMAS, CategoriaDocente.ASOCIADO);
        Docente torres = docente("D30821", "María Fernanda", "Torres", "Salazar", "43561278", "maria.torres@unmsm.edu.pe", "956321478", Facultad.MATEMATICAS, CategoriaDocente.AUXILIAR);

        Estudiante ramirez = estudiante("20231045", "Luis Ángel", "Ramírez", "Castillo", "72345618", "luis.ramirez@unmsm.edu.pe", "912345678", LocalDate.of(2004, 3, 15), Facultad.SISTEMAS, "Ingeniería de Software", 6, EstadoEstudiante.ACTIVO);
        Estudiante flores = estudiante("20232187", "Ana Lucía", "Flores", "Paredes", "73456129", "ana.flores@unmsm.edu.pe", null, LocalDate.of(2005, 7, 22), Facultad.SISTEMAS, "Ingeniería de Sistemas", 6, EstadoEstudiante.ACTIVO);
        Estudiante chavez = estudiante("20221532", "Jorge Luis", "Chávez", "Soto", "71234567", "jorge.chavez@unmsm.edu.pe", "934567812", LocalDate.of(2003, 11, 2), Facultad.SISTEMAS, "Ingeniería de Software", 8, EstadoEstudiante.ACTIVO);
        Estudiante gutierrez = estudiante("20240318", "Valeria Sofía", "Gutiérrez", "León", "74567812", "valeria.gutierrez@unmsm.edu.pe", null, LocalDate.of(2006, 1, 30), Facultad.MATEMATICAS, "Computación Científica", 4, EstadoEstudiante.ACTIVO);
        estudiante("20210876", "Diego Alonso", "Vargas", "Medina", "70981234", "diego.vargas@unmsm.edu.pe", "998877665", LocalDate.of(2002, 5, 18), Facultad.INDUSTRIAL, "Ingeniería Industrial", 10, EstadoEstudiante.RESERVA);
        estudiante("20191420", "Camila Andrea", "Rojas", "Núñez", "70123987", "camila.rojas@unmsm.edu.pe", null, LocalDate.of(2000, 9, 9), Facultad.ECONOMIA, "Economía", 12, EstadoEstudiante.EGRESADO);
        Estudiante huaman = estudiante("20232954", "Kevin Josué", "Huamán", "Pérez", "72890456", "kevin.huaman@unmsm.edu.pe", "945612378", LocalDate.of(2005, 2, 27), Facultad.SISTEMAS, "Ingeniería de Sistemas", 6, EstadoEstudiante.ACTIVO);
        estudiante("20220711", "Mariana Isabel", "Cáceres", "Ortiz", "71567234", "mariana.caceres@unmsm.edu.pe", null, LocalDate.of(2003, 12, 12), Facultad.PSICOLOGIA, "Psicología", 8, EstadoEstudiante.RETIRADO);

        Curso software = curso("SIS301", "Ingeniería de Software II", 4, 6, 40, Facultad.SISTEMAS, quispe);
        Curso basesDatos = curso("SIS305", "Base de Datos II", 4, 6, 35, Facultad.SISTEMAS, mendoza);
        Curso web = curso("SIS402", "Taller de Desarrollo Web", 3, 6, 30, Facultad.SISTEMAS, quispe);
        Curso numerico = curso("MAT201", "Análisis Numérico", 4, 4, 30, Facultad.MATEMATICAS, torres);

        matricula(ramirez, software, "16", "15", "17");
        matricula(flores, software, "12", "10", "11");
        matricula(huaman, software, "8", "9", "10");
        matricula(chavez, software, "14", "13", null);
        matricula(ramirez, basesDatos, "15", "14", null);
        matricula(flores, basesDatos, null, null, null);
        matricula(huaman, basesDatos, null, null, null);
        matricula(ramirez, web, null, null, null);
        matricula(flores, web, null, null, null);
        matricula(huaman, web, null, null, null);
        matricula(gutierrez, numerico, "18", "17", "19");

        log.info("Datos iniciales de SIGE-SM registrados");
    }

    private Docente docente(String codigo, String nombres, String paterno, String materno, String dni, String correo,
                            String telefono, Facultad facultad, CategoriaDocente categoria) {
        Docente docente = new Docente();
        docente.setCodigo(codigo);
        docente.setNombres(nombres);
        docente.setApellidoPaterno(paterno);
        docente.setApellidoMaterno(materno);
        docente.setDni(dni);
        docente.setCorreo(correo);
        docente.setTelefono(telefono);
        docente.setFacultad(facultad);
        docente.setCategoria(categoria);
        Docente guardado = docenteRepository.save(docente);
        cuentaService.crearCuentaDocente(guardado);
        return guardado;
    }

    private Estudiante estudiante(String codigo, String nombres, String paterno, String materno, String dni, String correo,
                                  String telefono, LocalDate nacimiento, Facultad facultad, String escuela, int ciclo,
                                  EstadoEstudiante estado) {
        Estudiante estudiante = new Estudiante();
        estudiante.setCodigo(codigo);
        estudiante.setNombres(nombres);
        estudiante.setApellidoPaterno(paterno);
        estudiante.setApellidoMaterno(materno);
        estudiante.setDni(dni);
        estudiante.setCorreo(correo);
        estudiante.setTelefono(telefono);
        estudiante.setFechaNacimiento(nacimiento);
        estudiante.setFacultad(facultad);
        estudiante.setEscuela(escuela);
        estudiante.setCiclo(ciclo);
        estudiante.setEstado(estado);
        Estudiante guardado = estudianteRepository.save(estudiante);
        cuentaService.crearCuentaEstudiante(guardado);
        return guardado;
    }

    private Curso curso(String codigo, String nombre, int creditos, int ciclo, int vacantes, Facultad facultad, Docente docente) {
        Curso curso = new Curso();
        curso.setCodigo(codigo);
        curso.setNombre(nombre);
        curso.setCreditos(creditos);
        curso.setCiclo(ciclo);
        curso.setPeriodo(PERIODO_ACTUAL);
        curso.setVacantes(vacantes);
        curso.setFacultad(facultad);
        curso.setDocente(docente);
        return cursoRepository.save(curso);
    }

    private void matricula(Estudiante estudiante, Curso curso, String practicas, String parcial, String examenFinal) {
        Matricula matricula = new Matricula();
        matricula.setEstudiante(estudiante);
        matricula.setCurso(curso);
        matricula.setNotaPracticas(practicas == null ? null : new BigDecimal(practicas));
        matricula.setNotaParcial(parcial == null ? null : new BigDecimal(parcial));
        matricula.setNotaFinal(examenFinal == null ? null : new BigDecimal(examenFinal));
        matriculaRepository.save(matricula);
    }
}
