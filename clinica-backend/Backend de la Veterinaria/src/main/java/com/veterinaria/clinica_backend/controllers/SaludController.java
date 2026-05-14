// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos todas las entidades del paquete entities
import com.veterinaria.clinica_backend.entities.*;

// Importamos todos los repositorios del paquete repositories
import com.veterinaria.clinica_backend.repositories.*;

// Importamos las anotaciones necesarias para trabajar con controladores REST y peticiones HTTP
import org.springframework.web.bind.annotation.*;

// Importamos la clase List para trabajar con listas de objetos
import java.util.List;

// Permitimos solicitudes únicamente desde http://localhost:5173
// Aquí autorizas a React (Frontend) a contactar al Backend
@CrossOrigin(origins = "http://localhost:5173")

// Indicamos que esta clase será un controlador REST
@RestController

// Definimos la ruta base para todas las peticiones relacionadas con salud
@RequestMapping("/api/salud")

// Declaramos la clase SaludController
public class SaludController {

    // Declaramos el repositorio de consultas
    private final ConsultaRepository consultaRepo;

    // Declaramos el repositorio de medicinas
    private final CatMedicinasRepository medRepo;

    // Declaramos el repositorio de recetas
    private final MedRecetadoRepository recetaRepo;

    // Constructor del controlador
    // Aquí recibimos los repositorios y los asignamos a las variables de la clase
    public SaludController(ConsultaRepository consultaRepo, CatMedicinasRepository medRepo, MedRecetadoRepository recetaRepo) {

        // Guardamos el repositorio de consultas recibido
        this.consultaRepo = consultaRepo;

        // Guardamos el repositorio de medicinas recibido
        this.medRepo = medRepo;

        // Guardamos el repositorio de recetas recibido
        this.recetaRepo = recetaRepo;
    }

    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/salud/consultas
    @GetMapping("/consultas")

    // Método que devuelve todas las consultas registradas
    public List<Consulta> getConsultas() { 

        // findAll() obtiene todos los registros de consultas
        return consultaRepo.findAll(); 
    }

    // Indicamos que este método responderá a peticiones POST
    // La ruta será /api/salud/consultas
    @PostMapping("/consultas")

    // Método para guardar una nueva consulta
    // @RequestBody convierte el JSON recibido en un objeto Consulta
    public Consulta saveConsulta(@RequestBody Consulta consulta) { 

        // save() guarda la consulta en la base de datos
        return consultaRepo.save(consulta); 
    }

    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/salud/medicinas
    @GetMapping("/medicinas")

    // Método que devuelve todas las medicinas registradas
    public List<CatMedicinas> getMedicinas() { 

        // findAll() obtiene todos los registros de medicinas
        return medRepo.findAll(); 
    }

    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/salud/recetas
    @GetMapping("/recetas")

    // Método que devuelve todas las recetas registradas
    public List<MedRecetado> getRecetas() { 

        // findAll() obtiene todos los registros de recetas
        return recetaRepo.findAll(); 
    }
}