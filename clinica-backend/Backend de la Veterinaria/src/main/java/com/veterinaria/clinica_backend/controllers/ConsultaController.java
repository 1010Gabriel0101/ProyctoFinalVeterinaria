// Define la ubicación del archivo dentro de la estructura de paquetes del backend
package com.veterinaria.clinica_backend.controllers;

// Importaciones de las entidades necesarias (Consulta y Expediente)
import com.veterinaria.clinica_backend.entities.Consulta;
import com.veterinaria.clinica_backend.entities.Expediente;
// Importaciones de los repositorios para interactuar con la base de datos
import com.veterinaria.clinica_backend.repositories.ConsultaRepository;
import com.veterinaria.clinica_backend.repositories.ExpedienteRepository;
// Inyección de dependencias de Spring Boot
import org.springframework.beans.factory.annotation.Autowired;
// Anotaciones para definir endpoints, rutas y tipos de peticiones HTTP
import org.springframework.web.bind.annotation.*;
// Manejo de transacciones para asegurar que las operaciones en la BD sean atómicas (todo o nada)
import org.springframework.transaction.annotation.Transactional;

// Utilidad para manejar colecciones de datos
import java.util.List;

/**
 * @RestController: Define esta clase como un controlador de servicios web REST.
 * @RequestMapping: Establece la ruta base URL (/api/consultas) para acceder a estos métodos.
 * @CrossOrigin: Habilita el intercambio de recursos de origen cruzado (necesario para React).
 */
@RestController
@RequestMapping("/api/consultas")
@CrossOrigin(origins = "*")
public class ConsultaController {

    /**
     * Inyección automática del repositorio de Consultas para realizar el CRUD.
     */
    @Autowired
    private ConsultaRepository consultaRepo;

    /**
     * Inyección automática del repositorio de Expedientes para validaciones y búsquedas relacionadas.
     */
    @Autowired
    private ExpedienteRepository expedienteRepo;

    /**
     * Endpoint GET: Obtiene la lista completa de todas las consultas registradas en la veterinaria.
     */
    @GetMapping
    public List<Consulta> getAll() {
        return consultaRepo.findAll();
    }

    /**
     * Endpoint POST: Recibe un objeto JSON de tipo Consulta y lo guarda como un nuevo registro.
     */
    @PostMapping
    public Consulta save(@RequestBody Consulta consulta) {
        return consultaRepo.save(consulta);
    }

    /**
     * Endpoint PUT: Actualiza una consulta existente identificada por su ID.
     * @Transactional: Asegura la integridad de los datos durante la actualización.
     * @PathVariable: Extrae el ID de la consulta desde la URL.
     * @RequestBody: Recibe los nuevos datos clínicos para actualizar el registro.
     */
    @PutMapping("/{id}")
    @Transactional
    public Consulta update(@PathVariable Integer id, @RequestBody Consulta consultaAct) {
        return consultaRepo.findById(id).map(c -> {
            // Actualiza los datos generales y vitales del paciente en la consulta
            c.setFecha_hora(consultaAct.getFecha_hora());
            c.setMotivo(consultaAct.getMotivo());
            c.setPeso_kg(consultaAct.getPeso_kg());
            c.setTemperatura_c(consultaAct.getTemperatura_c());
            c.setDiagnostico(consultaAct.getDiagnostico());
            // Actualiza los objetos relacionados (Quién atendió y a qué expediente pertenece)
            c.setMedico(consultaAct.getMedico());
            c.setExpediente(consultaAct.getExpediente());
            return consultaRepo.save(c);
        }).orElseThrow(() -> new RuntimeException("Consulta no encontrada"));
    }

    /**
     * Endpoint DELETE: Elimina permanentemente una consulta de la base de datos por su ID.
     */
    @DeleteMapping("/{id}")
    @Transactional
    public void delete(@PathVariable Integer id) {
        consultaRepo.deleteById(id);
    }

    /**
     * Endpoint GET específico: Busca y retorna el expediente de una mascota usando su idMascota.
     * Es vital para que el Frontend sepa a qué expediente ligar la nueva consulta.
     */
    @GetMapping("/expediente/mascota/{idMascota}")
    public Expediente getExpediente(@PathVariable Integer idMascota) {
        // Llama al método personalizado del repositorio para encontrar el expediente vinculado
        return expedienteRepo.buscarPorIdDeMascota(idMascota)
                .orElseThrow(() -> new RuntimeException("No existe expediente para esta mascota"));
    }
}