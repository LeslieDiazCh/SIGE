package pe.edu.sigesm.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class EstudianteApiTest {

    private static final String ESTUDIANTE_VALIDO = """
            {
              "codigo": "20250001",
              "nombres": "  sofía  belén ",
              "apellidoPaterno": "aguilar",
              "apellidoMaterno": "ponce",
              "dni": "76543210",
              "correo": "Sofia.Aguilar@UNMSM.edu.pe",
              "telefono": "987123456",
              "fechaNacimiento": "2006-04-10",
              "facultad": "SISTEMAS",
              "escuela": "Ingeniería de Software",
              "ciclo": 2,
              "estado": "ACTIVO"
            }
            """;

    @Autowired
    private MockMvc mockMvc;

    @Test
    void sinSesionDevuelve401() throws Exception {
        mockMvc.perform(get("/api/estudiantes"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("NO_AUTENTICADO"));
    }

    @Test
    @WithMockUser(roles = "ESTUDIANTE")
    void unEstudianteNoPuedeGestionarEstudiantes() throws Exception {
        mockMvc.perform(get("/api/estudiantes"))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.code").value("ACCESO_DENEGADO"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void elAdministradorListaEstudiantes() throws Exception {
        mockMvc.perform(get("/api/estudiantes"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(8));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void registraUnEstudianteNormalizandoSusDatos() throws Exception {
        mockMvc.perform(post("/api/estudiantes").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(ESTUDIANTE_VALIDO))
                .andExpect(status().isCreated())
                .andExpect(header().exists("Location"))
                .andExpect(jsonPath("$.nombres").value("Sofía Belén"))
                .andExpect(jsonPath("$.apellidoPaterno").value("Aguilar"))
                .andExpect(jsonPath("$.correo").value("sofia.aguilar@unmsm.edu.pe"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void rechazaDatosInvalidosIndicandoCadaCampo() throws Exception {
        String invalido = """
                {
                  "codigo": "123",
                  "nombres": "Juan123",
                  "apellidoPaterno": "",
                  "apellidoMaterno": "Pérez",
                  "dni": "1234",
                  "correo": "juan@gmail.com",
                  "telefono": "12345",
                  "fechaNacimiento": "2020-01-01",
                  "facultad": "SISTEMAS",
                  "escuela": "Ingeniería de Software",
                  "ciclo": 15,
                  "estado": "ACTIVO"
                }
                """;
        mockMvc.perform(post("/api/estudiantes").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalido))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDACION"))
                .andExpect(jsonPath("$.fieldErrors.codigo").exists())
                .andExpect(jsonPath("$.fieldErrors.nombres").exists())
                .andExpect(jsonPath("$.fieldErrors.apellidoPaterno").exists())
                .andExpect(jsonPath("$.fieldErrors.dni").exists())
                .andExpect(jsonPath("$.fieldErrors.correo").exists())
                .andExpect(jsonPath("$.fieldErrors.telefono").exists())
                .andExpect(jsonPath("$.fieldErrors.fechaNacimiento").exists())
                .andExpect(jsonPath("$.fieldErrors.ciclo").exists());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void rechazaUnDniDuplicado() throws Exception {
        String duplicado = ESTUDIANTE_VALIDO.replace("76543210", "72345618");
        mockMvc.perform(post("/api/estudiantes").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(duplicado))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.fieldErrors.dni").exists());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void rechazaEscriturasSinTokenCsrf() throws Exception {
        mockMvc.perform(post("/api/estudiantes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(ESTUDIANTE_VALIDO))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.code").value("CSRF_INVALIDO"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void actualizaYEliminaUnEstudiante() throws Exception {
        String actualizado = ESTUDIANTE_VALIDO
                .replace("76543210", "72345618")
                .replace("20250001", "20231045")
                .replace("Sofia.Aguilar@UNMSM.edu.pe", "luis.ramirez@unmsm.edu.pe")
                .replace("\"ciclo\": 2", "\"ciclo\": 7");

        String idRamirez = idDeEstudiante("20231045");

        mockMvc.perform(put("/api/estudiantes/" + idRamirez).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(actualizado))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.ciclo").value(7));

        mockMvc.perform(delete("/api/estudiantes/" + idRamirez).with(csrf()))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/estudiantes/" + idRamirez))
                .andExpect(status().isNotFound());
    }

    private String idDeEstudiante(String codigo) throws Exception {
        String json = mockMvc.perform(get("/api/estudiantes"))
                .andReturn().getResponse().getContentAsString();
        int posicionCodigo = json.indexOf("\"codigo\":\"" + codigo + "\"");
        int inicioId = json.lastIndexOf("\"id\":", posicionCodigo) + 5;
        int finId = json.indexOf(',', inicioId);
        return json.substring(inicioId, finId);
    }
}
