package pe.edu.sigesm.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;

@Entity
@Table(name = "matriculas", uniqueConstraints = @UniqueConstraint(name = "uk_matricula_estudiante_curso", columnNames = {"estudiante_id", "curso_id"}))
public class Matricula {

    public static final BigDecimal PESO_PRACTICAS = new BigDecimal("0.30");
    public static final BigDecimal PESO_PARCIAL = new BigDecimal("0.30");
    public static final BigDecimal PESO_FINAL = new BigDecimal("0.40");
    public static final int NOTA_APROBATORIA = 11;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "estudiante_id", nullable = false)
    private Estudiante estudiante;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "curso_id", nullable = false)
    private Curso curso;

    @Column(name = "nota_practicas", precision = 4, scale = 2)
    private BigDecimal notaPracticas;

    @Column(name = "nota_parcial", precision = 4, scale = 2)
    private BigDecimal notaParcial;

    @Column(name = "nota_final", precision = 4, scale = 2)
    private BigDecimal notaFinal;

    @CreationTimestamp
    @Column(name = "fecha_matricula", nullable = false, updatable = false)
    private LocalDateTime fechaMatricula;

    public boolean isCalificada() {
        return notaPracticas != null && notaParcial != null && notaFinal != null;
    }

    public BigDecimal getPromedio() {
        if (!isCalificada()) {
            return null;
        }
        return notaPracticas.multiply(PESO_PRACTICAS)
                .add(notaParcial.multiply(PESO_PARCIAL))
                .add(notaFinal.multiply(PESO_FINAL))
                .setScale(2, RoundingMode.HALF_UP);
    }

    public EstadoCalificacion getEstadoCalificacion() {
        BigDecimal promedio = getPromedio();
        if (promedio == null) {
            return EstadoCalificacion.PENDIENTE;
        }
        int promedioRedondeado = promedio.setScale(0, RoundingMode.HALF_UP).intValue();
        return promedioRedondeado >= NOTA_APROBATORIA ? EstadoCalificacion.APROBADO : EstadoCalificacion.DESAPROBADO;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Estudiante getEstudiante() {
        return estudiante;
    }

    public void setEstudiante(Estudiante estudiante) {
        this.estudiante = estudiante;
    }

    public Curso getCurso() {
        return curso;
    }

    public void setCurso(Curso curso) {
        this.curso = curso;
    }

    public BigDecimal getNotaPracticas() {
        return notaPracticas;
    }

    public void setNotaPracticas(BigDecimal notaPracticas) {
        this.notaPracticas = notaPracticas;
    }

    public BigDecimal getNotaParcial() {
        return notaParcial;
    }

    public void setNotaParcial(BigDecimal notaParcial) {
        this.notaParcial = notaParcial;
    }

    public BigDecimal getNotaFinal() {
        return notaFinal;
    }

    public void setNotaFinal(BigDecimal notaFinal) {
        this.notaFinal = notaFinal;
    }

    public LocalDateTime getFechaMatricula() {
        return fechaMatricula;
    }
}
