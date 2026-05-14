// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos la entidad MedRecetado para trabajar con recetas médicas
import com.veterinaria.clinica_backend.entities.MedRecetado;

// Importamos el repositorio de recetas para acceder a la base de datos
import com.veterinaria.clinica_backend.repositories.MedRecetadoRepository;

// Importamos las anotaciones necesarias para trabajar con controladores REST y peticiones HTTP
import org.springframework.web.bind.annotation.*;

// Importamos la clase List para trabajar con listas de objetos
import java.util.List;

// Indicamos que esta clase será un controlador REST
@RestController

// Definimos la ruta base para todas las peticiones relacionadas con recetas
@RequestMapping("/api/recetas")

// Permitimos solicitudes desde cualquier origen
@CrossOrigin(origins = "*")

// Declaramos la clase RecetasController
public class RecetasController {

    // Declaramos el repositorio de recetas como final
    // final significa que la referencia no cambiará después de inicializarse
    private final MedRecetadoRepository repository;

    // Constructor del controlador
    // Aquí recibimos el repositorio y lo asignamos a la variable de la clase
    public RecetasController(MedRecetadoRepository repository) {

        // Guardamos el repositorio recibido
        this.repository = repository;
    }

    // Indicamos que este método responderá a peticiones GET
    @GetMapping

    // Método que devuelve todas las recetas registradas
    public List<MedRecetado> getAll() {

        // findAll() obtiene todos los registros de recetas
        return repository.findAll();
    }

    // Indicamos que este método responderá a peticiones POST
    @PostMapping

    // Método para guardar una nueva receta
    // @RequestBody convierte el JSON recibido en un objeto MedRecetado
    public MedRecetado save(@RequestBody MedRecetado receta) {

        // save() guarda la receta en la base de datos
        return repository.save(receta);
    }

    // Indicamos que este método responderá a peticiones DELETE
    // {id} representa el identificador de la receta a eliminar
    @DeleteMapping("/{id}")

    // Método para eliminar una receta por su id
    public void delete(@PathVariable Integer id) {

        // deleteById() elimina la receta usando el id recibido
        repository.deleteById(id);
    }
}