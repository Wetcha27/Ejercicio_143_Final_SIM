package sim.tps.api.dto;


import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class RequestDto {

    // Numero de autos vendidos
    @JsonProperty("prob_auto_0")
    private float probAuto0;

    @JsonProperty("prob_auto_1")
    private float probAuto1;

    @JsonProperty("prob_auto_2")
    private float probAuto2;

    @JsonProperty("prob_auto_3")
    private float probAuto3;

    @JsonProperty("prob_auto_4")
    private float probAuto4;

    @JsonProperty("prob_auto_5")
    private float probAuto5;

    @JsonProperty("prob_auto_6")
    private float probAuto6;

    @JsonProperty("prob_auto_7")
    private float probAuto7;

    @JsonProperty("prob_auto_8")
    private float probAuto8;

    // Tipo de auto

    @JsonProperty("tipo_auto_a")
    private float tipoAutoA;

    @JsonProperty("tipo_auto_b")
    private float tipoAutoB;

    @JsonProperty("tipo_auto_c")
    private float tipoAutoC;

    @JsonProperty("tipo_auto_d")
    private float tipoAutoD;

    @JsonProperty("tipo_auto_e")
    private float tipoAutoE;

    // Visualizacion

    private int n;

    @JsonProperty("primer_rta")
    private int primerRta;

    @JsonProperty("cant_a_mostrar")
    private int cantAMostrar;








}
