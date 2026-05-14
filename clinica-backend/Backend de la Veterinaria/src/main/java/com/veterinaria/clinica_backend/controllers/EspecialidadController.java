// Define el paquete donde reside este archivo dentro de la estructura del proyecto.
package com.veterinaria.clinica_backend.controllers;

// Importación de la entidad CatEspecialidad, que representa el modelo de datos de la tabla de especialidades médicas.
import com.veterinaria.clinica_backend.entities.CatEspecialidad;
// Importación del repositorio encargado de realizar las operaciones de lectura/escritura en la base de datos.
import com.veterinaria.clinica_backend.repositories.CatEspecialidadRepository;
// Inyección de dependencias de Spring para conectar componentes de forma automática.
import org.springframework.beans.factory.annotation.Autowired;
// Importaciones de anotaciones para definir el comportamiento de la API REST (Rutas, tipos de peticiones, etc.).
import org.springframework.web.bind.annotation.*;

// Utilidad para manejar listas dinámicas de objetos.
import java.util.List;

/**
 * @CrossOrigin: Se pone para permitir que aplicaciones externas como el frontedn puedan consultar }
 * este Backend sin que el navegador bloquee la petición por seguridad.
 */
@CrossOrigin(origins = "http://localhost:5173")
/**
 * @RestController: Se pone para indicar que esta clase es un controlador de Spring donde los 
 * métodos devolverán datos directamente (usualmente en formato JSON) en lugar de una página HTML.
 */
@RestController
/**
 * @RequestMapping: Se pone para establecer la ruta base de acceso a estos servicios. 
 * Cualquier petición a "/api/catalogos/especialidades" será dirigida a esta clase.
 */
@RequestMapping("/api/catalogos/especialidades")
public class EspecialidadController {

    /**
     * @Autowired: Se utiliza para que Spring busque automáticamente una instancia de 
     * CatEspecialidadRepository y la "inyecte" aquí. Esto evita tener que usar "new" 
     * y facilita la comunicación con la base de datos.
     */
    @Autowired
    private CatEspecialidadRepository especialidadRepository;

    /**
     * @GetMapping: Se pone para indicar que este método responderá a peticiones HTTP de tipo GET.
     * Se usa para obtener información; en este caso, devuelve la lista de todas las especialidades
     * registradas para que el Frontend pueda llenar los menús desplegables (Selects).
     */
    @GetMapping
    public List<CatEspecialidad> getAll() {
        // Ejecuta la consulta "SELECT * FROM CatEspecialidad" a través del repositorio y devuelve la lista.
        return especialidadRepository.findAll();
    }
}