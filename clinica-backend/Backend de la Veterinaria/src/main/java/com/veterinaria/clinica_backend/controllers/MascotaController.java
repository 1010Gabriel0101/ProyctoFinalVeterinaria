// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos la clase List para manejar listas de objetos
import java.util.List;

// Importamos las anotaciones necesarias para trabajar con controladores REST y peticiones HTTP
import org.springframework.web.bind.annotation.*;

// Importamos todas las entidades del paquete entities
import com.veterinaria.clinica_backend.entities.*;

// Importamos todos los repositorios del paquete repositories
import com.veterinaria.clinica_backend.repositories.*;

// Indicamos que esta clase será un controlador REST
@RestController

// Definimos la ruta base de este controlador
// Todas las rutas comenzarán con /api/mascotas
@RequestMapping("/api/mascotas")

// Permitimos solicitudes desde cualquier origen
@CrossOrigin(origins = "*")

// Declaramos la clase MascotaController
public class MascotaController {

    // Declaramos el repositorio de mascotas
    private final MascotaRepository mascotaRepo;

    // Declaramos el repositorio de especies
    private final CatEspecieRepository especieRepo;

    // Declaramos el repositorio de razas
    private final CatRazaRepository razaRepo;

    // Constructor del controlador
    // Aquí recibimos los repositorios y los asignamos a las variables de la clase
    public MascotaController(MascotaRepository mascotaRepo, CatEspecieRepository especieRepo, CatRazaRepository razaRepo) {

        // Guardamos el repositorio de mascotas recibido
        this.mascotaRepo = mascotaRepo;

        // Guardamos el repositorio de especies recibido
        this.especieRepo = especieRepo;

        // Guardamos el repositorio de razas recibido
        this.razaRepo = razaRepo;
    }

    // Indicamos que este método responderá a peticiones GET
    @GetMapping

    // Método que devuelve todas las mascotas registradas
    public List<Mascota> getAll() { 

        // findAll() obtiene todos los registros de mascotas
        return mascotaRepo.findAll(); 
    }

    // Indicamos que este método responderá a peticiones POST
    @PostMapping

    // Método para guardar una nueva mascota
    // @RequestBody convierte el JSON recibido en un objeto Mascota
    public Mascota save(@RequestBody Mascota mascota) { 

        // save() guarda la mascota en la base de datos
        return mascotaRepo.save(mascota); 
    }

    // Comentario indicando que este bloque corresponde a la actualización de mascotas
    // --- NUEVO: ACTUALIZAR MASCOTA ---

    // Indicamos que este método responderá a peticiones PUT
    // {id} representa el identificador de la mascota a actualizar
    @PutMapping("/{id}")

    // Método para actualizar una mascota existente
    public Mascota update(@PathVariable Integer id, @RequestBody Mascota mascotaAct) {

        // Buscamos la mascota por su id
        return mascotaRepo.findById(id).map(m -> {

            // Actualizamos el nombre de la mascota
            m.setNombre(mascotaAct.getNombre());

            // Actualizamos la fecha de nacimiento
            m.setFecha_nac(mascotaAct.getFecha_nac());

            // Actualizamos el sexo de la mascota
            m.setSexo(mascotaAct.getSexo());

            // Actualizamos el color de la mascota
            m.setColor(mascotaAct.getColor());

            // Actualizamos la foto de la mascota
            m.setFoto_mascota(mascotaAct.getFoto_mascota());

            // Actualizamos la especie asociada a la mascota
            m.setEspecie(mascotaAct.getEspecie());

            // Actualizamos la raza asociada a la mascota
            m.setRaza(mascotaAct.getRaza());

            // Actualizamos el propietario de la mascota
            m.setPropietario(mascotaAct.getPropietario());

            // Guardamos los cambios realizados en la base de datos
            return mascotaRepo.save(m);

        // Si la mascota no existe, lanzamos una excepción
        }).orElseThrow(() -> new RuntimeException("Mascota no encontrada"));
    }

    // Indicamos que este método responderá a peticiones DELETE
    // {id} representa el identificador de la mascota a eliminar
    @DeleteMapping("/{id}")

    // Método para eliminar una mascota por su id
    public void delete(@PathVariable Integer id) {

        // deleteById() elimina la mascota usando el id recibido
        mascotaRepo.deleteById(id);
    }

    // Indicamos que este método responderá a peticiones GET
    @GetMapping("/especies")

    // Método que devuelve todas las especies registradas
    public List<CatEspecie> getEspecies() { 

        // findAll() obtiene todas las especies de la base de datos
        return especieRepo.findAll(); 
    }

    // Indicamos que este método responderá a peticiones GET
    // {id} representa el id de la especie
    @GetMapping("/razas/por-especie/{id}")

    // Método que devuelve las razas pertenecientes a una especie específica
    public List<CatRaza> getRazasPorEspecie(@PathVariable Integer id) {

        // findByEspecieId() busca todas las razas asociadas al id de especie recibido
        return razaRepo.findByEspecieId(id);
    }
}