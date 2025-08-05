package sim.tps.api.controllers;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import sim.tps.api.dto.RequestDto;
import sim.tps.api.services.MontecarloService;
import sim.tps.api.services.ResultadoMontecarlo;

@RestController
@RequestMapping("/montecarlo") //ruta
@RequiredArgsConstructor
@CrossOrigin(origins= "*")
public class MontecarloController {

    private final MontecarloService montecarloService;

    @PostMapping("/simular") //post al metodo, ejecuta el experimento con los datos que le enviamos(probs, n, primresp,cantresp)
    public ResponseEntity<?> simular(@RequestBody RequestDto request) { //requestbody toma el json enviado en el body de la pteicion y lo deseriealiza en la instancia de RequestDto
        try {
            ResultadoMontecarlo response = montecarloService.simular(request); //llama al montecarlo service para ejecutar el exp y devuleve un ResultadoMontecarlo(dto)
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) { //captura IllegalArg.. lanzada desde cualqueira validacion en el service
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("Error: " + e.getMessage());
        }
    }
}
