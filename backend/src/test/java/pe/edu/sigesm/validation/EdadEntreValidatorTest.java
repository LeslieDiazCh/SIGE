package pe.edu.sigesm.validation;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.lang.annotation.Annotation;
import java.time.Clock;
import java.time.LocalDate;
import java.time.ZoneId;

import static org.assertj.core.api.Assertions.assertThat;

class EdadEntreValidatorTest {

    private EdadEntreValidator validador;

    @BeforeEach
    void configurar() {
        Clock reloj = Clock.fixed(LocalDate.of(2026, 11, 28).atStartOfDay(ZoneId.of("America/Lima")).toInstant(), ZoneId.of("America/Lima"));
        validador = new EdadEntreValidator(reloj);
        validador.initialize(anotacion(15, 80));
    }

    @Test
    void aceptaEdadDentroDelRango() {
        assertThat(validador.isValid(LocalDate.of(2004, 3, 15), null)).isTrue();
    }

    @Test
    void rechazaMenoresDeLaEdadMinima() {
        assertThat(validador.isValid(LocalDate.of(2012, 1, 1), null)).isFalse();
    }

    @Test
    void rechazaFechasFuturas() {
        assertThat(validador.isValid(LocalDate.of(2027, 1, 1), null)).isFalse();
    }

    @Test
    void ignoraValoresNulos() {
        assertThat(validador.isValid(null, null)).isTrue();
    }

    private EdadEntre anotacion(int min, int max) {
        return new EdadEntre() {
            @Override
            public int min() {
                return min;
            }

            @Override
            public int max() {
                return max;
            }

            @Override
            public String message() {
                return "";
            }

            @Override
            public Class<?>[] groups() {
                return new Class<?>[0];
            }

            @Override
            @SuppressWarnings("unchecked")
            public Class<? extends jakarta.validation.Payload>[] payload() {
                return new Class[0];
            }

            @Override
            public Class<? extends Annotation> annotationType() {
                return EdadEntre.class;
            }
        };
    }
}
