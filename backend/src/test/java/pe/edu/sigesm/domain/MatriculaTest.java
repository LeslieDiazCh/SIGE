package pe.edu.sigesm.domain;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

class MatriculaTest {

    @Test
    void sinNotasCompletasElEstadoEsPendiente() {
        Matricula matricula = matricula("15", "14", null);

        assertThat(matricula.getPromedio()).isNull();
        assertThat(matricula.getEstadoCalificacion()).isEqualTo(EstadoCalificacion.PENDIENTE);
    }

    @Test
    void calculaElPromedioPonderado() {
        Matricula matricula = matricula("16", "15", "17");

        assertThat(matricula.getPromedio()).isEqualByComparingTo("16.10");
        assertThat(matricula.getEstadoCalificacion()).isEqualTo(EstadoCalificacion.APROBADO);
    }

    @Test
    void unPromedioDeDiezPuntoCincoSeRedondeaYAprueba() {
        Matricula matricula = matricula("10.5", "10.5", "10.5");

        assertThat(matricula.getPromedio()).isEqualByComparingTo("10.50");
        assertThat(matricula.getEstadoCalificacion()).isEqualTo(EstadoCalificacion.APROBADO);
    }

    @Test
    void unPromedioMenorADiezPuntoCincoDesaprueba() {
        Matricula matricula = matricula("10", "10", "10.8");

        assertThat(matricula.getPromedio()).isEqualByComparingTo("10.32");
        assertThat(matricula.getEstadoCalificacion()).isEqualTo(EstadoCalificacion.DESAPROBADO);
    }

    private Matricula matricula(String practicas, String parcial, String examenFinal) {
        Matricula matricula = new Matricula();
        matricula.setNotaPracticas(practicas == null ? null : new BigDecimal(practicas));
        matricula.setNotaParcial(parcial == null ? null : new BigDecimal(parcial));
        matricula.setNotaFinal(examenFinal == null ? null : new BigDecimal(examenFinal));
        return matricula;
    }
}
