package sim.tps.api.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;


@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VectorEstado {
    private int semana;
    private float randomCantidad; // el random usado para determinar cuántos autos se vendieron
    private int cantidadVendida; // N
    private List<Float> randomTipos; // lista de randoms, uno por cada auto vendido
    private List<String> tiposVendidos; // por ejemplo ["A","C","B",...], largo = cantidadVendida
    private List<Float> comisionesPorAuto; // comisión individual por auto, mismo largo
    private float comisionTotal; // suma de comisiones de la semana
    private float acumulador; // suma de las comisionesTotal de la semana
    private float promedio; // promedio = acumulador / semana

}
