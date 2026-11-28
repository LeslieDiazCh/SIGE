package pe.edu.sigesm.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

@ConfigurationProperties(prefix = "app")
public record AppProperties(Cors cors, Seguridad seguridad, DatosIniciales datosIniciales) {

    public record Cors(List<String> allowedOrigins) {
    }

    public record Seguridad(boolean cookieSegura) {
    }

    public record DatosIniciales(boolean habilitados, String adminPassword) {
    }
}
