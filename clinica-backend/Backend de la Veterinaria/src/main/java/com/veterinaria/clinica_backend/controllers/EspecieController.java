// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos la entidad CatEspecie para poder trabajar con objetos de tipo especie
import com.veterinaria.clinica_backend.entities.CatEspecie;

// Importamos el repositorio que nos permitirá acceder y manipular la tabla de especies en la base de datos
import com.veterinaria.clinica_backend.repositories.CatEspecieRepository;

// Importamos la anotación @Autowired para realizar la inyección automática de dependencias
import org.springframework.beans.factory.annotation.Autowired;

// Importamos todas las anotaciones relacionadas con peticiones HTTP y controladores REST
import org.springframework.web.bind.annotation.*;

// Importamos la clase List para manejar listas de objetos
import java.util.List;

// Indicamos que esta clase será un controlador REST
// Esto permite responder peticiones HTTP devolviendo datos en formato JSON
@RestController

// Definimos la ruta base para todas las peticiones relacionadas con especies
// Todas las rutas comenzarán con /api/especies
@RequestMapping("/api/especies")

// Permitimos conexiones desde cualquier origen
// Esto es útil para que el frontend pueda consumir la API sin restricciones de CORS
@CrossOrigin(origins = "*")

// Declaramos la clase del controlador llamada EspecieController
public class EspecieController {

    // Con @Autowired le decimos a Spring que inyecte automáticamente una instancia del repositorio
    @Autowired

    // Declaramos el repositorio que utilizaremos para acceder a la base de datos
    private CatEspecieRepository catEspecieRepository;

    // Indicamos que este método responderá a peticiones GET
    @GetMapping

    // Método que devolverá una lista de objetos CatEspecie
    public List<CatEspecie> listarEspecies() {

        // findAll() obtiene todas las especies registradas en la base de datos
        return catEspecieRepository.findAll();
    }

    // Indicamos que este método responderá a peticiones POST
    @PostMapping

    // Método para guardar una nueva especie
    // @RequestBody convierte el JSON recibido en un objeto CatEspecie
    public CatEspecie guardarEspecie(@RequestBody CatEspecie especie) {

        // save() guarda la especie en la base de datos
        return catEspecieRepository.save(especie);
    }

    // Indicamos que este método responderá a peticiones PUT
    // {id} representa el identificador de la especie que se desea actualizar
    @PutMapping("/{id}")

    // Método para actualizar una especie existente
    // @PathVariable obtiene el id desde la URL
    // @RequestBody recibe los nuevos datos de la especie
    public CatEspecie actualizarEspecie(@PathVariable Integer id, @RequestBody CatEspecie especieActualizada) {

        // Buscamos la especie por su id
        // findById() devuelve un Optional
        return catEspecieRepository.findById(id).map(especie -> {

            // Actualizamos el nombre de la especie con el nuevo valor recibido
            especie.setNombre_especie(especieActualizada.getNombre_especie());

            // Guardamos los cambios en la base de datos
            return catEspecieRepository.save(especie);

        // Si no se encuentra la especie, lanzamos una excepción indicando el error
        }).orElseThrow(() -> new RuntimeException("Especie no encontrada con id: " + id));
    }

    // Indicamos que este método responderá a peticiones DELETE
    // {id} representa el identificador de la especie a eliminar
    @DeleteMapping("/{id}")

    // Método para eliminar una especie por su id
    public void eliminarEspecie(@PathVariable Integer id) {

        // deleteById() elimina el registro de la base de datos usando el id recibido
        catEspecieRepository.deleteById(id);
    }
}