package pe.edu.sigesm.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Documented
@Constraint(validatedBy = EdadEntreValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER, ElementType.RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
public @interface EdadEntre {

    int min();

    int max();

    String message() default "La edad debe estar entre {min} y {max} años";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
