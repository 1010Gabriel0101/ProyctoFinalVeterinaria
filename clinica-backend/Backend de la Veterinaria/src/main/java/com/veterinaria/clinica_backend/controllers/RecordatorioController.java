// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos la clase List para trabajar con listas de objetos
import java.util.List;

// Importamos la anotación @CrossOrigin para permitir solicitudes desde otros orígenes
import org.springframework.web.bind.annotation.CrossOrigin;

// Importamos la anotación @GetMapping para manejar peticiones GET
import org.springframework.web.bind.annotation.GetMapping;

// Importamos la anotación @PathVariable para obtener valores desde la URL
import org.springframework.web.bind.annotation.PathVariable;

// Importamos la anotación @PutMapping para manejar peticiones PUT
import org.springframework.web.bind.annotation.PutMapping;

// Importamos la anotación @RequestMapping para definir rutas base
import org.springframework.web.bind.annotation.RequestMapping;

// Importamos la anotación @RestController para indicar que esta clase será un controlador REST
import org.springframework.web.bind.annotation.RestController;

// Importamos la entidad Recordatorio para trabajar con recordatorios
import com.veterinaria.clinica_backend.entities.Recordatorio;

// Importamos el repositorio de recordatorios para acceder a la base de datos
import com.veterinaria.clinica_backend.repositories.RecordatorioRepository;

// Indicamos que esta clase será un controlador REST
@RestController

// Definimos la ruta base para todas las peticiones relacionadas con recordatorios
@RequestMapping("/api/recordatorios")

// Permitimos solicitudes desde cualquier origen
@CrossOrigin(origins = "*")

// Declaramos la clase RecordatorioController
public class RecordatorioController {

    // Declaramos el repositorio de recordatorios como final
    // final significa que la referencia no cambiará después de inicializarse
    private final RecordatorioRepository repository;

    // Constructor del controlador
    // Aquí recibimos el repositorio y lo asignamos a la variable de la clase
    public RecordatorioController(RecordatorioRepository repository) {

        // Guardamos el repositorio recibido
        this.repository = repository;
    }

    // Indicamos que este método responderá a peticiones GET
    @GetMapping

    // Método que devuelve todos los recordatorios registrados
    public List<Recordatorio> getAll() {

        // findAll() obtiene todos los registros de recordatorios
        return repository.findAll();
    }

    // Indicamos que este método responderá a peticiones PUT
    // {id} representa el identificador del recordatorio
    // /marcar-enviado indica que se marcará el recordatorio como enviado
    @PutMapping("/{id}/marcar-enviado")

    // Método para marcar un recordatorio como enviado
    public Recordatorio marcarEnviado(@PathVariable Integer id) {

        // Buscamos el recordatorio por su id
        return repository.findById(id)

                // map() se ejecuta si el recordatorio existe
                .map(r -> {

                    // Cambiamos el valor del atributo enviado a true
                    r.setEnviado(true);

                    // Guardamos el recordatorio actualizado en la base de datos
                    return repository.save(r);

                // Si no se encuentra el recordatorio, lanzamos una excepción
                }).orElseThrow(() -> new RuntimeException("Recordatorio no encontrado"));
    }
}