package sim.tps.api.services;

import org.springframework.stereotype.Service;
import sim.tps.api.dto.RequestDto;
import sim.tps.api.dto.VectorEstado;
import sim.tps.api.services.ResultadoMontecarlo;

import java.util.ArrayList;
import java.util.List;

@Service
public class MontecarloService {

    //comisiones fijas A..E, del ejercicio, aca es donde se las puede cambiar pero no en el front
    private static final float[] COMISIONES = new float[]{100f, 300f, 600f, 1000f, 2000f};


    //método principal, recibe el RequestDto (el que es puro json) y devuelve ResultadoMontecarlo,
    // encapsula el promedio final y cuantas simualciones se hicieron
    public ResultadoMontecarlo simular(RequestDto request) {

        //construccion de vectores de distribucion
        float[] distribucionCantidad = new float[]{
                request.getProbAuto0(),
                request.getProbAuto1(),
                request.getProbAuto2(),
                request.getProbAuto3(),
                request.getProbAuto4(),
                request.getProbAuto5(),
                request.getProbAuto6(),
                request.getProbAuto7(),
                request.getProbAuto8()
        };
        //construccion de vecotres de tipo de auto
        float[] distribucionTipos = new float[]{
                request.getTipoAutoA(),
                request.getTipoAutoB(),
                request.getTipoAutoC(),
                request.getTipoAutoD(),
                request.getTipoAutoE()
        };
        //parametros de visualizacion
        int n = request.getN(); // numero de experimentos
        int primerRta = request.getPrimerRta(); //desde donde mostrar
        int cantAMostrar = request.getCantAMostrar(); //cuantas lineas mostrar a partir de la priomer respueta

        //no se puede simular un num negativo o cero semanas
        if (n <= 0) throw new IllegalArgumentException("Debe simular al menos una semana (n > 0)");
        //la primer respuesta tiene que ser almenos 1 porque se indexa desde el 1
        if (primerRta < 1) throw new IllegalArgumentException("primer_rta debe comenzar en 1 o más");
        //no puede ser negativo
        if (cantAMostrar < 0) throw new IllegalArgumentException("cant_a_mostrar no puede ser negativo");


        //inicializacion del experimento y acumuladores
        Experimento experimento = new Experimento(distribucionCantidad, distribucionTipos, COMISIONES);
        //crea la instancia experimento con las distribuciones(cant y tipos) y vector de comisiones(fijo)


        float sumaComisiones = 0f; // acumulador previo, representa la SEGUNDA fila en memoria,
        // el acum global de comisiones, antes de cada nuevo experimento, se actualiza iterativamente

        //contiene los vectores estado seleccionados para mostrar
        List<VectorEstado> tabla = new ArrayList<>();

        //montecarlo, se ejecuta n experimentos independientes, empieza en 1 para que el calculo de promedio tenga sentido
        for (int iteracion = 1; iteracion <= n; iteracion++) {

            //llama al experimento para simular 1(una) semana especifica, se pasa iteracion
            // para que el vector estado registre que experimento es y pasa suma comisiones como acum previo
            // estadoSemana contiene, toda la fila
            VectorEstado estadoSemana = experimento.simularUnaSemana(iteracion, sumaComisiones);
            // el vector ya contiene acumulador y promedio actualizados
            sumaComisiones = estadoSemana.getAcumulador(); // actualizo acumulador para la próxima iteración (sobreescribiendo)

            //filtro para guardar en la tabla que se muestra desde primerRespuesta a mostrar a primerRta a mostrar + cant a mostrar
            if ((primerRta <= iteracion && iteracion < primerRta + cantAMostrar) || iteracion == n) { // iteracion == n, guarda el ultimo para el promedio
                tabla.add(estadoSemana);
            }
        }


        //objetivo del ejericicio, mostrar promedio
        float promedioFinal = sumaComisiones / n;

        //construccion del resultado "empaquetando", promedioFInal, n y la tabla a mostrar (en json)
        return new ResultadoMontecarlo(promedioFinal, n, tabla);
    }
}
