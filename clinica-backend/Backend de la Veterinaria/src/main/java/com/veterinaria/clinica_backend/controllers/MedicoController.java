// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos la entidad Medico para trabajar con médicos
import com.veterinaria.clinica_backend.entities.Medico;

// Importamos la entidad Persona para trabajar con los datos personales del médico
import com.veterinaria.clinica_backend.entities.Persona;

// Importamos la entidad Direccion para trabajar con las direcciones
import com.veterinaria.clinica_backend.entities.Direccion;

// Importamos el repositorio de médicos para acceder a la base de datos
import com.veterinaria.clinica_backend.repositories.MedicoRepository;

// Importamos el repositorio de personas
import com.veterinaria.clinica_backend.repositories.PersonaRepository;

// Importamos el repositorio de direcciones
import com.veterinaria.clinica_backend.repositories.DireccionRepository;

// Importamos la anotación @Autowired para la inyección automática de dependencias
import org.springframework.beans.factory.annotation.Autowired;

// Importamos las anotaciones relacionadas con controladores REST y peticiones HTTP
import org.springframework.web.bind.annotation.*;

// Importamos la anotación @Transactional para manejar transacciones
import org.springframework.transaction.annotation.Transactional;

// Importamos la clase List para manejar listas de objetos
import java.util.List;

// Permitimos solicitudes únicamente desde http://localhost:5173
// Generalmente esta dirección corresponde al frontend desarrollado con Vite
@CrossOrigin(origins = "http://localhost:5173")

// Indicamos que esta clase será un controlador REST
@RestController

// Definimos la ruta base para todas las peticiones relacionadas con médicos
@RequestMapping("/api/medicos")

// Declaramos la clase MedicoController
public class MedicoController {

    // Inyectamos automáticamente el repositorio de médicos
    @Autowired

    // Declaramos el repositorio de médicos
    private MedicoRepository medicoRepository;
    
    // Inyectamos automáticamente el repositorio de personas
    @Autowired
    
    // Declaramos el repositorio de personas
    private PersonaRepository personaRepository;
    
    // Inyectamos automáticamente el repositorio de direcciones
    @Autowired 
    
    // Declaramos el repositorio de direcciones
    private DireccionRepository direccionRepository;

    // Indicamos que este método responderá a peticiones GET
    @GetMapping

    // Método que devuelve todos los médicos registrados
    public List<Medico> getAll() {

        // findAll() obtiene todos los registros de médicos
        return medicoRepository.findAll();
    }

    // Indicamos que este método responderá a peticiones POST
    @PostMapping

    // @Transactional asegura que todas las operaciones se ejecuten como una sola transacción
    @Transactional

    // Método para guardar un nuevo médico
    public Medico save(@RequestBody Medico medico) {

        // Obtenemos la dirección asociada a la persona del médico
        Direccion dir = medico.getPersona().getDireccion();

        // Verificamos si la dirección no es null
        // Si existe, la guardamos en la base de datos
        if (dir != null) direccionRepository.save(dir);
        
        // Obtenemos la persona asociada al médico
        Persona per = medico.getPersona();

        // Verificamos que la persona no sea null
        if (per != null) {

            // Asignamos la dirección a la persona
            per.setDireccion(dir);

            // Guardamos la persona en la base de datos
            personaRepository.save(per);
        }
        
        // Asignamos la persona al médico
        medico.setPersona(per);

        // Verificamos si el atributo activo es null
        // Si lo es, automáticamente lo ponemos en true
        if (medico.getActivo() == null) medico.setActivo(true);
        
        // Guardamos el médico en la base de datos y retornamos el resultado
        return medicoRepository.save(medico);
    }

    // Indicamos que este método responderá a peticiones PUT
    // {id} representa el identificador del médico a actualizar
    @PutMapping("/{id}")

    // @Transactional asegura que todas las operaciones formen parte de una transacción
    @Transactional

    // Método para actualizar un médico existente
    public Medico update(@PathVariable Integer id, @RequestBody Medico medicoAct) {

        // Buscamos el médico por su id
        return medicoRepository.findById(id).map(medico -> {

            // Comentario indicando que aquí se actualizan especialidad y cédula
            // 1. Actualizar Especialidad y Cédula

            // Actualizamos la especialidad del médico
            medico.setEspecialidad(medicoAct.getEspecialidad());

            // Actualizamos la cédula profesional
            medico.setCedula_profesional(medicoAct.getCedula_profesional());

            // Actualizamos el estado activo del médico
            medico.setActivo(medicoAct.getActivo());

            // Comentario indicando que aquí se actualiza la persona
            // 2. Actualizar Persona

            // Obtenemos la persona actual del médico
            Persona per = medico.getPersona();

            // Obtenemos la nueva información de persona recibida
            Persona perN = medicoAct.getPersona();

            // Actualizamos el nombre
            per.setNombre(perN.getNombre());

            // Actualizamos el apellido paterno
            per.setApellidoP(perN.getApellidoP());

            // Actualizamos el apellido materno
            per.setApellidoM(perN.getApellidoM());

            // Actualizamos la fecha de nacimiento
            per.setFecha_nac(perN.getFecha_nac());

            // Actualizamos el sexo
            per.setSexo(perN.getSexo());

            // Actualizamos el número telefónico
            per.setNum_telefono(perN.getNum_telefono());

            // Actualizamos el correo electrónico
            per.setCorreo(perN.getCorreo());

            // Comentario indicando que aquí se actualiza la dirección
            // 3. Actualizar Dirección

            // Obtenemos la dirección actual
            Direccion dir = per.getDireccion();

            // Obtenemos la nueva dirección recibida
            Direccion dirN = perN.getDireccion();

            // Actualizamos la calle
            dir.setCalle(dirN.getCalle());

            // Actualizamos el número exterior
            dir.setNumero_ext(dirN.getNumero_ext());

            // Actualizamos el número interior
            dir.setNumero_int(dirN.getNumero_int());

            // Actualizamos la colonia
            dir.setColonia(dirN.getColonia());

            // Guardamos la dirección actualizada
            direccionRepository.save(dir);

            // Guardamos la persona actualizada
            personaRepository.save(per);

            // Guardamos el médico actualizado
            return medicoRepository.save(medico);

        // Si no se encuentra el médico, lanzamos una excepción
        }).orElseThrow(() -> new RuntimeException("Médico no encontrado"));
    }

    // Comentario indicando que este bloque corresponde a la eliminación de médicos
    // --- NUEVO: ELIMINAR MÉDICO ---

    // Indicamos que este método responderá a peticiones DELETE
    // {id} representa el identificador del médico a eliminar
    @DeleteMapping("/{id}")

    // @Transactional asegura que todas las eliminaciones se ejecuten como una sola transacción
    @Transactional

    // Método para eliminar un médico
    public void delete(@PathVariable Integer id) {

        // Buscamos el médico por su id
        // ifPresent() ejecuta el bloque únicamente si el médico existe
        medicoRepository.findById(id).ifPresent(m -> {

            // Obtenemos el id de la persona asociada al médico
            Integer personaId = m.getPersona().getId_persona();

            // Obtenemos el id de la dirección asociada a la persona
            Integer direccionId = m.getPersona().getDireccion().getId_direccion();
            
            // Eliminamos el médico usando su id
            medicoRepository.deleteById(id);

            // Eliminamos la persona asociada
            personaRepository.deleteById(personaId);

            // Eliminamos la dirección asociada
            direccionRepository.deleteById(direccionId);
        });
    }
}