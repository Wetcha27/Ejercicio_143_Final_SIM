package sim.tps.api.services;

import sim.tps.api.dto.VectorEstado;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;



// Encapsula la lógica de simulación aleatoria de uan semana de ventas de autos, tomando en cuenta dos incertidumbres, rnd cant de autos y
// rnd tipo de cada auto, aplicando la comisión correspondiente
public class Experimento {

    private final float[] acumuladoCantidad; // largo 9, para 0..8 autos
    private final float[] acumuladoTipos; // largo 5, para A..E
    private final float[] comisiones; // largo 5: A..E
    private final Random generador;

    public Experimento(float[] distribucionCantidad, float[] distribucionTipos, float[] comisiones) {
        this.acumuladoCantidad = acumular(distribucionCantidad);
        this.acumuladoTipos = acumular(distribucionTipos);
        this.comisiones = comisiones;
        this.generador = new Random();
    }

    // convierte vector de probabilidades (deben sumar 1) a acumuladas; lanza una excepcion si no da 1
    private float[] acumular(float[] probs) {
        float[] acumuladas = new float[probs.length];
        float suma = 0f;
        for (int i = 0; i < probs.length; i++) {
            if (probs[i] < 0f) throw new IllegalArgumentException("Probabilidades negativas no permitidas");
            suma += probs[i]; // probs = [0.2, 0.5, 0,3] entonces acumuladas = [0.2, 0.7, 1.0]
            acumuladas[i] = suma; // va acumulando las probabilidades de la suma, decir
        }
        if (Math.abs(suma - 1f) > 1e-6) { // tolerancia, errores de redondeo al sumar floar aveces no da 1, por eso 10^-6
            throw new IllegalArgumentException("Las probabilidades deben sumar 1.0 pero suman " + suma);
        }
        return acumuladas;
    }

    // Muestreo por transformada inversa, dado un random ~ U(0,1), recorre el arreglo acumulado y devuelve el primer indice (random < acumuladas[i]
    private int detectarIntervalo(float random, float[] acumuladas) {
        for (int i = 0; i < acumuladas.length; i++) {
            if (random < acumuladas[i]) return i;   // si random es muy cercano a 1,
        }
        return acumuladas.length - 1; //si acum es 1 o muy cercano, devuelve un indice dentro de rango
    }


    //Simula una semana y devuelve el estado (comisión de esa semana, randoms, etc.)

    public VectorEstado simularUnaSemana(int semanaIndex, float acumuladorPrevio) {
        //semanaIndex indica el numero de experimento acutal, usado para calcular el promedio historico
        //acumuladorPrevio suma de comisiones obtenidas en todas las semanas anteriores
        float randomCantidad = generador.nextFloat();
        int cantidadVendida = detectarIntervalo(randomCantidad, acumuladoCantidad); //determianr cantidad de ventas

        List<Float> randomTipos = new ArrayList<>(); //guarda los randoms para determinar los tipos de autos
        List<String> tiposVendidos = new ArrayList<>(); //guarda el tipo de auto
        List<Float> comisionesPorAuto = new ArrayList<>(); //guarda la comision por auto
        float comisionTotal = 0f; //acumulador de ganado en la semana

        //for por cada tipo de auto vendido, o podemos decir que es un for por el numero de autos que se vendió
        for (int i = 0; i < cantidadVendida; i++) {
            float rtipo = generador.nextFloat(); //generar otro random para el siguiente tipo de auto
            int tipoIdx = detectarIntervalo(rtipo, acumuladoTipos); //muestrear el tipo de auto
            String tipoStr = switch (tipoIdx) { //filtro dependiendo del intervalo en el que cae
                case 0 -> "A";
                case 1 -> "B";
                case 2 -> "C";
                case 3 -> "D";
                case 4 -> "E";
                default -> "?";
            };
            float comision = comisiones[tipoIdx]; //registro la comision generada por el auto

            randomTipos.add(rtipo); // guardando en randomTipos el random del auto
            tiposVendidos.add(tipoStr); // guardando en tiposVendidos el tipo vendido
            comisionesPorAuto.add(comision); // guardando la comision por auto
            comisionTotal += comision; // comision total
        }

        float nuevoAcumulador = acumuladorPrevio + comisionTotal; //suma el historico anterior MAS lo ganado en la semana
        // Objetivo del ejercicio
        float promedio = nuevoAcumulador / semanaIndex; //calcula el promedio, dividiendo lo recaudado hasta ahora / la cantidad de Experimentos

        //construyo el objeto de salida con builder (lombok) para crear un vector estado completo con todos los campos
        return VectorEstado.builder()
                .semana(semanaIndex)
                .randomCantidad(randomCantidad)
                .cantidadVendida(cantidadVendida)
                .randomTipos(randomTipos)
                .tiposVendidos(tiposVendidos)
                .comisionesPorAuto(comisionesPorAuto)
                .comisionTotal(comisionTotal)
                .acumulador(nuevoAcumulador)
                .promedio(promedio)
                .build();
    }
}
