// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos la clase List para trabajar con listas de objetos
import java.util.List;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.veterinaria.clinica_backend.entities.CatVacuna;
import com.veterinaria.clinica_backend.entities.Recordatorio;
import com.veterinaria.clinica_backend.entities.VacunaAplicada;
import com.veterinaria.clinica_backend.repositories.CatVacunaRepository;
import com.veterinaria.clinica_backend.repositories.RecordatorioRepository;
import com.veterinaria.clinica_backend.repositories.VacunaAplicadaRepository;

// Indicamos que esta clase será un controlador REST
@RestController

// Definimos la ruta base para todas las peticiones relacionadas con vacunación
@RequestMapping("/api/vacunacion")

// Permitimos solicitudes desde cualquier origen
@CrossOrigin(origins = "*")

// Declaramos la clase VacunasController
public class VacunasController {

    // Declaramos el repositorio del catálogo de vacunas
    private final CatVacunaRepository catRepo;

    // Declaramos el repositorio de vacunas aplicadas
    private final VacunaAplicadaRepository aplicadaRepo;

    // Declaramos el repositorio de recordatorios
    private final RecordatorioRepository recordatorioRepo;

    // Constructor del controlador
    // Aquí recibimos los repositorios y los asignamos a las variables de la clase
    public VacunasController(CatVacunaRepository catRepo, VacunaAplicadaRepository aplicadaRepo, RecordatorioRepository recordatorioRepo) {

        // Guardamos el repositorio del catálogo de vacunas recibido
        this.catRepo = catRepo;

        // Guardamos el repositorio de vacunas aplicadas recibido
        this.aplicadaRepo = aplicadaRepo;

        // Guardamos el repositorio de recordatorios recibido
        this.recordatorioRepo = recordatorioRepo;
    }

  
    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/vacunacion/catalogo
    @GetMapping("/catalogo")

    // Método que devuelve todas las vacunas del catálogo
    public List<CatVacuna> getCatalogo() { 

        // findAll() obtiene todos los registros del catálogo de vacunas
        return catRepo.findAll(); 
    }

    // Indicamos que este método responderá a peticiones POST
    // La ruta será /api/vacunacion/catalogo
    @PostMapping("/catalogo")

    // Método para guardar una nueva vacuna en el catálogo
    // @RequestBody convierte el JSON recibido en un objeto CatVacuna
    public CatVacuna saveVacuna(@RequestBody CatVacuna vacuna) { 

        // save() guarda la vacuna en la base de datos
        return catRepo.save(vacuna); 
    }

    // Indicamos que este método responderá a peticiones PUT
    // {id} representa el identificador de la vacuna a actualizar
    @PutMapping("/catalogo/{id}")

    // Método para actualizar una vacuna existente
    public CatVacuna updateVacuna(@PathVariable Integer id, @RequestBody CatVacuna vacuna) {

        // Buscamos la vacuna por su id
        return catRepo.findById(id).map(v -> {

            // Actualizamos el nombre de la vacuna
            v.setNombre_vacuna(vacuna.getNombre_vacuna());

            // Actualizamos el laboratorio de la vacuna
            v.setLaboratorio(vacuna.getLaboratorio());

            // Guardamos los cambios realizados
            return catRepo.save(v);

        // Si la vacuna no existe, lanzamos una excepción
        }).orElseThrow(() -> new RuntimeException("Vacuna no encontrada"));
    }

    // Indicamos que este método responderá a peticiones DELETE
    // {id} representa el identificador de la vacuna a eliminar
    @DeleteMapping("/catalogo/{id}")

    // Método para eliminar una vacuna del catálogo
    public void deleteVacuna(@PathVariable Integer id) { 

        // deleteById() elimina la vacuna usando el id recibido
        catRepo.deleteById(id); 
    }

    // Indicamos que este método responderá a peticiones POST
    // La ruta será /api/vacunacion/aplicar
    @PostMapping("/aplicar")

    // @Transactional asegura que todas las operaciones formen parte de una sola transacción
    @Transactional 

    // Método para registrar una vacuna aplicada
    public VacunaAplicada registrarAplicacion(@RequestBody VacunaAplicada nueva) {

        // Guardamos la nueva aplicación de vacuna
        VacunaAplicada guardada = aplicadaRepo.save(nueva);
        
        // Verificamos si existe una fecha para la próxima dosis
        if (guardada.getFecha_proxima_dosis() != null) {

            // Creamos un nuevo objeto Recordatorio
            Recordatorio rec = new Recordatorio();

            // Asociamos la vacuna aplicada al recordatorio
            rec.setVacunaAplicada(guardada);

            // Asignamos la fecha del recordatorio usando la fecha de próxima dosis
            rec.setFecha_recordatorio(guardada.getFecha_proxima_dosis());

            // Indicamos que el recordatorio aún no ha sido enviado
            rec.setEnviado(false);

            // Definimos el medio del recordatorio
            rec.setMedio("Dashboard");

            // Guardamos el recordatorio en la base de datos
            recordatorioRepo.save(rec);
        }

        // Retornamos la vacuna aplicada guardada
        return guardada;
    }

    // Indicamos que este método responderá a peticiones PUT
    // {id} representa el identificador del registro de vacuna aplicada
    @PutMapping("/aplicar/{id}")

    // @Transactional asegura que las operaciones formen parte de una transacción
    @Transactional

    // Método para actualizar una vacuna aplicada
    public VacunaAplicada actualizarAplicacion(@PathVariable Integer id, @RequestBody VacunaAplicada actualizada) {

        // Buscamos el registro de vacuna aplicada por su id
        return aplicadaRepo.findById(id).map(v -> {

            // Actualizamos la fecha de aplicación
            v.setFecha_aplicacion(actualizada.getFecha_aplicacion());

            // Actualizamos la fecha de próxima dosis
            v.setFecha_proxima_dosis(actualizada.getFecha_proxima_dosis());

            // Actualizamos el médico asociado
            v.setMedico(actualizada.getMedico());

            // Actualizamos la vacuna asociada
            v.setVacuna(actualizada.getVacuna());

            // Actualizamos el expediente asociado
            v.setExpediente(actualizada.getExpediente());
            
          
            
            // Guardamos los cambios realizados
            return aplicadaRepo.save(v);

        // Si no se encuentra el registro, lanzamos una excepción
        }).orElseThrow(() -> new RuntimeException("Registro no encontrado"));
    }

    // Indicamos que este método responderá a peticiones DELETE
    // {id} representa el identificador de la vacuna aplicada
    @DeleteMapping("/aplicar/{id}")

    // @Transactional asegura que la eliminación forme parte de una transacción
    @Transactional

    // Método para eliminar un registro de vacuna aplicada
    public void eliminarAplicacion(@PathVariable Integer id) {
   
        // deleteById() elimina el registro usando el id recibido
        aplicadaRepo.deleteById(id);
    }

    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/vacunacion/historial
    @GetMapping("/historial")

    // Método que devuelve el historial de vacunas aplicadas
    public List<VacunaAplicada> getHistorial() { 

        // findAll() obtiene todos los registros de vacunas aplicadas
        return aplicadaRepo.findAll(); 
    }

    // Indicamos que este método responderá a peticiones GET
    // La ruta será /api/vacunacion/recordatorios
    @GetMapping("/recordatorios")

    // Método que devuelve todos los recordatorios registrados
    public List<Recordatorio> getRecordatorios() { 

        // findAll() obtiene todos los registros de recordatorios
        return recordatorioRepo.findAll(); 
    }
}