// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos todas las entidades del paquete entities
import com.veterinaria.clinica_backend.entities.*;

// Importamos todos los repositorios del paquete repositories
import com.veterinaria.clinica_backend.repositories.*;

// Importamos las anotaciones necesarias para trabajar con controladores REST y peticiones HTTP
import org.springframework.web.bind.annotation.*;

// Importamos la clase List para manejar listas de objetos
import java.util.List;

// Permitimos solicitudes únicamente desde http://localhost:5173
// Aquí autorizas a React (Frontend) a contactar al Backend
@CrossOrigin(origins = "http://localhost:5173")

// Indicamos que esta clase será un controlador REST
@RestController

// Definimos la ruta base para todas las peticiones relacionadas con personas
@RequestMapping("/api/personas")

// Declaramos la clase PersonaController
public class PersonaController {

    // Declaramos el repositorio de personas
    private final PersonaRepository personaRepo;

    // Declaramos el repositorio de direcciones
    private final DireccionRepository direccionRepo;

    // Constructor del controlador
    // Aquí recibimos los repositorios y los asignamos a las variables de la clase
    public PersonaController(PersonaRepository personaRepo, DireccionRepository direccionRepo) {

        // Guardamos el repositorio de personas recibido
        this.personaRepo = personaRepo;

        // Guardamos el repositorio de direcciones recibido
        this.direccionRepo = direccionRepo;
    }

    // Indicamos que este método responderá a peticiones GET
    @GetMapping

    // Método que devuelve todas las personas registradas
    public List<Persona> getAll() { 

        // findAll() obtiene todos los registros de personas
        return personaRepo.findAll(); 
    }

    // Indicamos que este método responderá a peticiones POST
    @PostMapping

    // Método para guardar una nueva persona
    // @RequestBody convierte el JSON recibido en un objeto Persona
    public Persona save(@RequestBody Persona persona) { 

        // save() guarda la persona en la base de datos
        return personaRepo.save(persona); 
    }

    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/personas/direcciones
    @GetMapping("/direcciones")

    // Método que devuelve todas las direcciones registradas
    public List<Direccion> getDirecciones() { 

        // findAll() obtiene todas las direcciones de la base de datos
        return direccionRepo.findAll(); 
    }
}