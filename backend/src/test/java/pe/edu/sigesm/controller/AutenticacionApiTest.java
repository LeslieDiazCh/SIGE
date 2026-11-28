package pe.edu.sigesm.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.security.test.context.support.WithUserDetails;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class AutenticacionApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void iniciaSesionMantieneLaSesionYLaCierra() throws Exception {
        MvcResult login = mockMvc.perform(post("/api/auth/login").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"Admin#2026\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.rol").value("ADMIN"))
                .andReturn();

        MockHttpSession sesion = (MockHttpSession) login.getRequest().getSession(false);
        assertThat(sesion).isNotNull();

        mockMvc.perform(get("/api/auth/me").session(sesion))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("admin"));

        mockMvc.perform(post("/api/auth/logout").session(sesion).with(csrf()))
                .andExpect(status().isNoContent());

        assertThat(sesion.isInvalid()).isTrue();
    }

    @Test
    void rechazaCredencialesIncorrectas() throws Exception {
        mockMvc.perform(post("/api/auth/login").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"incorrecta\"}"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("CREDENCIALES_INVALIDAS"));
    }

    @Test
    @WithUserDetails("20231045")
    void unEstudianteConsultaSoloSusCalificaciones() throws Exception {
        mockMvc.perform(get("/api/me/matriculas"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3));

        mockMvc.perform(get("/api/dashboard"))
                .andExpect(status().isForbidden());
    }

    @Test
    @WithUserDetails("D20517")
    void unDocenteNoPuedeCalificarCursosAjenos() throws Exception {
        String cursosAjenos = mockMvc.perform(get("/api/me/cursos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andReturn().getResponse().getContentAsString();
        assertThat(cursosAjenos).doesNotContain("SIS301");

        mockMvc.perform(put("/api/matriculas/1/calificacion").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"notaPracticas\":20,\"notaParcial\":20,\"notaFinal\":20}"))
                .andExpect(status().isForbidden());
    }

    @Test
    @WithUserDetails("D10234")
    void elDocenteAsignadoRegistraCalificaciones() throws Exception {
        mockMvc.perform(put("/api/matriculas/1/calificacion").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"notaPracticas\":18,\"notaParcial\":17,\"notaFinal\":19}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.promedio").value(18.10))
                .andExpect(jsonPath("$.estado").value("APROBADO"));
    }

    @Test
    @WithUserDetails("D10234")
    void rechazaNotasFueraDeRango() throws Exception {
        mockMvc.perform(put("/api/matriculas/1/calificacion").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"notaPracticas\":21,\"notaParcial\":-1,\"notaFinal\":15.555}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.notaPracticas").exists())
                .andExpect(jsonPath("$.fieldErrors.notaParcial").exists())
                .andExpect(jsonPath("$.fieldErrors.notaFinal").exists());
    }
}
