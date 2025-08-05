package sim.tps.api.services;

import sim.tps.api.dto.VectorEstado;

import java.util.List;

public class ResultadoMontecarlo {
    private float comisionPromedio;
    private int totalSimulaciones;
    private List<VectorEstado> ejemplos;

    public ResultadoMontecarlo(float comisionPromedio, int totalSimulaciones, List<VectorEstado> ejemplos) {
        this.comisionPromedio = comisionPromedio;
        this.totalSimulaciones = totalSimulaciones;
        this.ejemplos = ejemplos;
    }

    public float getComisionPromedio() {
        return comisionPromedio;
    }
    public int getTotalSimulaciones() {
        return totalSimulaciones;
    }
    public List<VectorEstado> getEjemplos() {
        return ejemplos;
    }
}
