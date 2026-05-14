// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos la clase List para trabajar con listas de objetos
import java.util.List;

// Importamos Collectors para convertir streams en listas
import java.util.stream.Collectors;

// Importamos las anotaciones relacionadas con controladores y peticiones HTTP
import org.springframework.web.bind.annotation.*;

// Importamos la entidad Expediente para trabajar con expedientes médicos
import com.veterinaria.clinica_backend.entities.Expediente;

// Importamos la entidad Mascota para trabajar con mascotas
import com.veterinaria.clinica_backend.entities.Mascota;

// Importamos el repositorio de expedientes para acceder a la base de datos
import com.veterinaria.clinica_backend.repositories.ExpedienteRepository;

// Importamos el repositorio de mascotas para acceder a la información de mascotas
import com.veterinaria.clinica_backend.repositories.MascotaRepository;

// Importamos la anotación @Transactional para manejar transacciones en la base de datos
import org.springframework.transaction.annotation.Transactional;

// Permitimos solicitudes desde cualquier origen
// Esto evita problemas de CORS cuando el frontend consume la API
@CrossOrigin(origins = "*") 

// Indicamos que esta clase es un controlador REST
@RestController

// Definimos la ruta base de este controlador
// Todas las rutas comenzarán con /api/expedientes
@RequestMapping("/api/expedientes")

// Declaramos la clase ExpedienteController
public class ExpedienteController {

    // Declaramos el repositorio de expedientes como final
    // final significa que la referencia no cambiará después de inicializarse
    private final ExpedienteRepository repository;

    // Declaramos el repositorio de mascotas
    private final MascotaRepository mascotaRepo;

    // Constructor del controlador
    // Aquí recibimos los repositorios y los asignamos a las variables de la clase
    public ExpedienteController(ExpedienteRepository repository, MascotaRepository mascotaRepo) {

        // Guardamos el repositorio de expedientes recibido
        this.repository = repository;

        // Guardamos el repositorio de mascotas recibido
        this.mascotaRepo = mascotaRepo;
    }

    // Indicamos que este método responderá a peticiones GET
    @GetMapping

    // Método que devuelve todos los expedientes registrados
    public List<Expediente> getAll() { 

        // findAll() obtiene todos los registros de la tabla expedientes
        return repository.findAll(); 
    }

    // Indicamos que este método responderá a peticiones POST
    @PostMapping

    // Método para guardar un nuevo expediente
    // @RequestBody convierte el JSON recibido en un objeto Expediente
    public Expediente save(@RequestBody Expediente expediente) { 

        // save() almacena el expediente en la base de datos
        return repository.save(expediente); 
    }

    // Indicamos que este método responderá a peticiones PUT
    // {id} representa el identificador del expediente a actualizar
    @PutMapping("/{id}")

    // @Transactional asegura que toda la operación se ejecute como una transacción
    @Transactional

    // Método para actualizar un expediente existente
    public Expediente update(@PathVariable Integer id, @RequestBody Expediente expAct) {

        // Buscamos el expediente por su id
        return repository.findById(id).map(e -> {

            // Actualizamos el campo de alergias conocidas
            e.setAlergias_conocidas(expAct.getAlergias_conocidas());

            // Comentario indicando que getActivo() es el estándar usado por Lombok para atributos Boolean
            // Usamos getActivo() que es el estándar de Lombok para Boolean

            // Actualizamos el estado activo del expediente
            e.setActivo(expAct.getActivo()); 

            // Actualizamos la fecha de apertura
            e.setFecha_apertura(expAct.getFecha_apertura());

            // Guardamos los cambios realizados en la base de datos
            return repository.save(e);

        // Si no se encuentra el expediente, lanzamos una excepción
        }).orElseThrow(() -> new RuntimeException("Expediente no encontrado con ID: " + id));
    }

    // Indicamos que este método responderá a peticiones DELETE
    // {id} representa el identificador del expediente a eliminar
    @DeleteMapping("/{id}")

    // @Transactional asegura que la eliminación sea parte de una transacción
    @Transactional

    // Método para eliminar un expediente
    public void delete(@PathVariable Integer id) {

        // deleteById() elimina el expediente usando el id recibido
        repository.deleteById(id);
    }

    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/expedientes/mascotas-sin-expediente
    @GetMapping("/mascotas-sin-expediente")

    // Método que devuelve las mascotas que aún no tienen expediente
    public List<Mascota> getMascotasSinExpediente() {

        // Obtenemos todas las mascotas registradas
        List<Mascota> todas = mascotaRepo.findAll();

        // Obtenemos una lista con los IDs de mascotas que ya tienen expediente
        List<Integer> idsConExpediente = repository.findAll().stream()

                // map() transforma cada expediente en el id de su mascota
                .map(e -> e.getMascota().getId_mascota())

                // collect() convierte el stream en una lista
                .collect(Collectors.toList());

        // Retornamos únicamente las mascotas que no están en la lista de IDs con expediente
        return todas.stream()

                // filter() filtra las mascotas que no tienen expediente
                .filter(m -> !idsConExpediente.contains(m.getId_mascota()))

                // Convertimos nuevamente el stream en una lista
                .collect(Collectors.toList());
    }
}