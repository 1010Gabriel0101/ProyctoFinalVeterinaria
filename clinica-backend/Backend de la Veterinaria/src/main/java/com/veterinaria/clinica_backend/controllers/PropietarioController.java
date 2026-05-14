// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos la entidad Propietario para trabajar con propietarios
import com.veterinaria.clinica_backend.entities.Propietario;

// Importamos la entidad Persona para trabajar con la información personal
import com.veterinaria.clinica_backend.entities.Persona;

// Importamos la entidad Direccion para trabajar con direcciones
import com.veterinaria.clinica_backend.entities.Direccion;

// Importamos el repositorio de propietarios para acceder a la base de datos
import com.veterinaria.clinica_backend.repositories.PropietarioRepository;

// Importamos el repositorio de personas
import com.veterinaria.clinica_backend.repositories.PersonaRepository;

// Importamos el repositorio de direcciones
import com.veterinaria.clinica_backend.repositories.DireccionRepository;

// Importamos la anotación @Autowired para la inyección automática de dependencias
import org.springframework.beans.factory.annotation.Autowired;

// Importamos las anotaciones necesarias para trabajar con controladores REST y peticiones HTTP
import org.springframework.web.bind.annotation.*;

// Importamos la anotación @Transactional para manejar transacciones
import org.springframework.transaction.annotation.Transactional;

// Importamos la clase List para trabajar con listas de objetos
import java.util.List;

// Permitimos solicitudes desde cualquier origen
@CrossOrigin(origins = "*") 

// Indicamos que esta clase será un controlador REST
@RestController

// Definimos la ruta base para todas las peticiones relacionadas con propietarios
@RequestMapping("/api/propietarios")

// Declaramos la clase PropietarioController
public class PropietarioController {

    // Inyectamos automáticamente el repositorio de propietarios
    @Autowired

    // Declaramos el repositorio de propietarios
    private PropietarioRepository propietarioRepository;
    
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

    // Método que devuelve todos los propietarios registrados
    public List<Propietario> getAll() {

        // findAll() obtiene todos los registros de propietarios
        return propietarioRepository.findAll();
    }

    // Indicamos que este método responderá a peticiones POST
    @PostMapping

    // @Transactional asegura que todas las operaciones se ejecuten como una sola transacción
    @Transactional

    // Método para guardar un nuevo propietario
    public Propietario save(@RequestBody Propietario propietario) {

        // Comentario indicando el paso 1 del proceso
        // 1. Extraemos la dirección de la persona y la guardamos

        // Obtenemos la dirección asociada a la persona del propietario
        Direccion dir = propietario.getPersona().getDireccion();

        // Verificamos que la dirección no sea null
        if (dir != null) {

            // Guardamos la dirección en la base de datos
            direccionRepository.save(dir);
        }
        
        // Comentario indicando el paso 2 del proceso
        // 2. Extraemos la persona, le asignamos la dirección ya guardada y la guardamos

        // Obtenemos la persona asociada al propietario
        Persona per = propietario.getPersona();

        // Verificamos que la persona no sea null
        if (per != null) {

            // Asignamos la dirección a la persona
            per.setDireccion(dir);

            // Guardamos la persona en la base de datos
            personaRepository.save(per);
        }
        
        // Comentario indicando el paso 3 del proceso
        // 3. Le asignamos la persona al propietario y guardamos al propietario

        // Asignamos la persona al propietario
        propietario.setPersona(per);

        // Guardamos el propietario en la base de datos
        return propietarioRepository.save(propietario);
    }

    // Comentario indicando que los demás métodos permanecen igual
    // ... (tus otros métodos se quedan igual)

    // Indicamos que este método responderá a peticiones PUT
    // {id} representa el identificador del propietario a actualizar
    @PutMapping("/{id}")

    // @Transactional asegura que todas las operaciones formen parte de una transacción
    @Transactional

    // Método para actualizar un propietario existente
    public Propietario update(@PathVariable Integer id, @RequestBody Propietario propietarioActualizado) {

        // Buscamos el propietario por su id
        return propietarioRepository.findById(id).map(propietario -> {

            // Comentario indicando que aquí se actualizará la dirección
            // Actualizar Dirección

            // Obtenemos la dirección actual registrada
            Direccion dirExistente = propietario.getPersona().getDireccion();

            // Obtenemos la nueva dirección recibida
            Direccion dirNueva = propietarioActualizado.getPersona().getDireccion();

            // Actualizamos la calle
            dirExistente.setCalle(dirNueva.getCalle());

            // Actualizamos el número exterior
            dirExistente.setNumero_ext(dirNueva.getNumero_ext());

            // Actualizamos el número interior
            dirExistente.setNumero_int(dirNueva.getNumero_int());

            // Actualizamos la colonia
            dirExistente.setColonia(dirNueva.getColonia());

            // Guardamos la dirección actualizada
            direccionRepository.save(dirExistente);

            // Comentario indicando que aquí se actualizará la persona
            // Actualizar Persona

            // Obtenemos la persona actual registrada
            Persona perExistente = propietario.getPersona();

            // Obtenemos la nueva información de persona recibida
            Persona perNueva = propietarioActualizado.getPersona();

            // Actualizamos el nombre
            perExistente.setNombre(perNueva.getNombre());

            // Actualizamos el apellido paterno
            perExistente.setApellidoP(perNueva.getApellidoP());

            // Actualizamos el apellido materno
            perExistente.setApellidoM(perNueva.getApellidoM());

            // Actualizamos la fecha de nacimiento
            perExistente.setFecha_nac(perNueva.getFecha_nac());

            // Actualizamos el número telefónico
            perExistente.setNum_telefono(perNueva.getNum_telefono());

            // Actualizamos el correo electrónico
            perExistente.setCorreo(perNueva.getCorreo());

            // Actualizamos el sexo
            perExistente.setSexo(perNueva.getSexo());

            // Guardamos la persona actualizada
            personaRepository.save(perExistente);

            // Guardamos el propietario actualizado
            return propietarioRepository.save(propietario);

        // Si no se encuentra el propietario, lanzamos una excepción
        }).orElseThrow(() -> new RuntimeException("Propietario no encontrado"));
    }

    // Indicamos que este método responderá a peticiones DELETE
    // {id} representa el identificador del propietario a eliminar
    @DeleteMapping("/{id}")

    // @Transactional asegura que todas las eliminaciones formen parte de una transacción
    @Transactional

    // Método para eliminar un propietario
    public void delete(@PathVariable Integer id) {

        // Buscamos el propietario por su id
        // ifPresent() ejecuta el bloque únicamente si el propietario existe
        propietarioRepository.findById(id).ifPresent(propietario -> {

            // Obtenemos el id de la persona asociada
            Integer personaId = propietario.getPersona().getId_persona();

            // Obtenemos el id de la dirección asociada
            Integer direccionId = propietario.getPersona().getDireccion().getId_direccion();
            
            // Eliminamos el propietario usando su id
            propietarioRepository.deleteById(id);

            // Eliminamos la persona asociada
            personaRepository.deleteById(personaId);

            // Eliminamos la dirección asociada
            direccionRepository.deleteById(direccionId);
        });
    }
}