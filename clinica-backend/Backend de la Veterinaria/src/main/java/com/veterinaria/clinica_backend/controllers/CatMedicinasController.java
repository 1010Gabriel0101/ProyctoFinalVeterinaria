// Define el paquete donde se encuentra este controlador dentro de la estructura del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importación de la entidad que representa la tabla de medicinas
import com.veterinaria.clinica_backend.entities.CatMedicinas;
// Importación del repositorio para realizar operaciones en la base de datos
import com.veterinaria.clinica_backend.repositories.CatMedicinasRepository;
// Inyección de dependencias de Spring
import org.springframework.beans.factory.annotation.Autowired;
// Componentes para crear servicios web RESTful y manejar peticiones HTTP
import org.springframework.web.bind.annotation.*;

// Utilidad para manejar listas de objetos
import java.util.List;

/**
 * @RestController: Indica que esta clase es un controlador donde cada método 
 * devuelve un objeto JSON.
 */
@RestController
/**
 * @RequestMapping: Define la ruta base (URL) para todos los endpoints de este controlador.
 */
@RequestMapping("/api/medicinas")
/**
 * @CrossOrigin: Permite que aplicaciones externas como el Frontend en React 
 * puedan realizar peticiones a este servidor. El "*" permite cualquier origen.
 */
@CrossOrigin(origins = "*")
public class CatMedicinasController {

    /**
     * @Autowired: Spring inyecta la independencia del repositorio 
     * para que podamos usar sus métodos (findAll, save, etc.) sin instanciarlo a cada rato.
     */
    @Autowired
    private CatMedicinasRepository repository;

    /**
     * @GetMapping: Maneja peticiones HTTP:GET.
     * Se usa para obtener la lista completa de todas las medicinas registradas.
     */
    @GetMapping
    public List<CatMedicinas> getAll() {
        // Retorna todos los registros de la tabla medicinas
        return repository.findAll();
    }

    /**
     * @PostMapping: Maneja peticiones HTTP:POST.
     * Se usa para registrar una nueva medicina en el catálogo.
     * @RequestBody: Convierte el JSON que viene del Frontend en un objeto de tipo CatMedicinas.
     */
    @PostMapping
    public CatMedicinas save(@RequestBody CatMedicinas medicina) {
        // Guarda el nuevo registro y lo retorna con su ID generado
        return repository.save(medicina);
    }

    /**
     * @PutMapping: Maneja peticiones HTTP:PUT.
     * Se utiliza para actualizar la información de una medicina existente.
     * @PathVariable: Toma el ID directamente de la URL como por ejemplo /api/medicinas/5.
     */
    @PutMapping("/{id}")
    public CatMedicinas update(@PathVariable Integer id, @RequestBody CatMedicinas medicina) {
        // Busca la medicina por ID; si existe, actualiza sus campos, si no, lanza un error.
        return repository.findById(id).map(m -> {
                    // Actualiza el nombre o componente principal de la medicina
                    m.setPrincipio_activo(medicina.getPrincipio_activo());
                    // Actualiza la forma en la que viene la medicina como apolleta, inyeccion, etc
                    m.setPresentacion(medicina.getPresentacion());
                    // Actualiza el laboratorio o fabricante
                    m.setMarca(medicina.getMarca());
                    // Guarda los cambios realizados
                    return repository.save(m);
                }).orElseThrow(() -> new RuntimeException("Medicina no encontrada"));
    }

    /**
     * @DeleteMapping: Maneja peticiones HTTP:DELETE.
     * Se usa para eliminar un registro del catálogo permanentemente por su ID.
     */
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        // Elimina el registro correspondiente de la base de datos por su id
        repository.deleteById(id);
    }
}