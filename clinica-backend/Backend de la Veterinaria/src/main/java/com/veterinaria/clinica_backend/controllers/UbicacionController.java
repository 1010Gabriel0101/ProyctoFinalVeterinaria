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
@CrossOrigin(origins = "http://localhost:5173")

// Indicamos que esta clase será un controlador REST
@RestController

// Definimos la ruta base para todas las peticiones relacionadas con ubicación
@RequestMapping("/api/catalogos/ubicacion")

// Declaramos la clase UbicacionController
public class UbicacionController {

    // Declaramos el repositorio de estados
    private final CatEstadoRepository estadoRepo;

    // Declaramos el repositorio de municipios
    private final CatMunicipioRepository municipioRepo;

    // Declaramos el repositorio de colonias
    private final CatColoniaRepository coloniaRepo;

    // Constructor del controlador
    // Aquí recibimos los repositorios y los asignamos a las variables de la clase
    public UbicacionController(CatEstadoRepository estadoRepo, 
                               CatMunicipioRepository municipioRepo, 
                               CatColoniaRepository coloniaRepo) {

        // Guardamos el repositorio de estados recibido
        this.estadoRepo = estadoRepo;

        // Guardamos el repositorio de municipios recibido
        this.municipioRepo = municipioRepo;

        // Guardamos el repositorio de colonias recibido
        this.coloniaRepo = coloniaRepo;
    }

    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/catalogos/ubicacion/estados
    @GetMapping("/estados")

    // Método que devuelve todos los estados registrados
    public List<CatEstado> getEstados() { 

        // findAll() obtiene todos los registros de estados
        return estadoRepo.findAll(); 
    }

    // Indicamos que este método responderá a peticiones GET
    // {id} representa el identificador del estado
    @GetMapping("/municipios/por-estado/{id}")

    // Método que devuelve los municipios pertenecientes a un estado específico
    public List<CatMunicipio> getMunicipiosPorEstado(@PathVariable Integer id) {

        // findByEstadoId() busca todos los municipios asociados al estado recibido
        return municipioRepo.findByEstadoId(id);
    }

    // Indicamos que este método responderá a peticiones GET
    // {id} representa el identificador del municipio
    @GetMapping("/colonias/por-municipio/{id}")

    // Método que devuelve las colonias pertenecientes a un municipio específico
    public List<CatColonia> getColoniasPorMunicipio(@PathVariable Integer id) {

        // findByMunicipioId() busca todas las colonias asociadas al municipio recibido
        return coloniaRepo.findByMunicipioId(id);
    }

    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/catalogos/ubicacion/municipios
    @GetMapping("/municipios")

    // Método que devuelve todos los municipios registrados
    public List<CatMunicipio> getMunicipios() { 

        // findAll() obtiene todos los registros de municipios
        return municipioRepo.findAll(); 
    }

    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/catalogos/ubicacion/colonias
    @GetMapping("/colonias")

    // Método que devuelve todas las colonias registradas
    public List<CatColonia> getColonias() { 

        // findAll() obtiene todos los registros de colonias
        return coloniaRepo.findAll(); 
    }
}