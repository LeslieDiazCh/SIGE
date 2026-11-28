package pe.edu.sigesm.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.time.Clock;
import java.time.LocalDate;
import java.time.Period;

public class EdadEntreValidator implements ConstraintValidator<EdadEntre, LocalDate> {

    private final Clock clock;
    private int min;
    private int max;

    public EdadEntreValidator() {
        this(Clock.systemDefaultZone());
    }

    EdadEntreValidator(Clock clock) {
        this.clock = clock;
    }

    @Override
    public void initialize(EdadEntre anotacion) {
        this.min = anotacion.min();
        this.max = anotacion.max();
    }

    @Override
    public boolean isValid(LocalDate fechaNacimiento, ConstraintValidatorContext context) {
        if (fechaNacimiento == null) {
            return true;
        }
        LocalDate hoy = LocalDate.now(clock);
        if (fechaNacimiento.isAfter(hoy)) {
            return false;
        }
        int edad = Period.between(fechaNacimiento, hoy).getYears();
        return edad >= min && edad <= max;
    }
}
