package pe.edu.sigesm.validation;

import java.util.Arrays;
import java.util.Locale;
import java.util.stream.Collectors;

public final class Normalizador {

    private static final Locale ES_PE = Locale.forLanguageTag("es-PE");

    private Normalizador() {
    }

    public static String nombrePropio(String valor) {
        if (valor == null) {
            return null;
        }
        String limpio = valor.trim().replaceAll("\\s+", " ").toLowerCase(ES_PE);
        return Arrays.stream(limpio.split(" "))
                .map(Normalizador::capitalizar)
                .collect(Collectors.joining(" "));
    }

    public static String texto(String valor) {
        return valor == null ? null : valor.trim().replaceAll("\\s+", " ");
    }

    public static String correo(String valor) {
        return valor == null ? null : valor.trim().toLowerCase(ES_PE);
    }

    public static String mayusculas(String valor) {
        return valor == null ? null : valor.trim().toUpperCase(ES_PE);
    }

    public static String opcional(String valor) {
        if (valor == null) {
            return null;
        }
        String limpio = valor.trim();
        return limpio.isEmpty() ? null : limpio;
    }

    private static String capitalizar(String palabra) {
        if (palabra.isEmpty()) {
            return palabra;
        }
        StringBuilder resultado = new StringBuilder(palabra.length());
        boolean inicio = true;
        for (char c : palabra.toCharArray()) {
            resultado.append(inicio ? Character.toUpperCase(c) : c);
            inicio = c == '-' || c == '\'';
        }
        return resultado.toString();
    }
}
