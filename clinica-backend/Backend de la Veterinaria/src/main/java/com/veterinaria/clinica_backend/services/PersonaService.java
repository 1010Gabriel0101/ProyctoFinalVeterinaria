// Definimos el paquete donde se encuentra esta clase dentro del proyecto
package com.veterinaria.clinica_backend.services;

// Importamos la clase List para poder trabajar con listas de objetos
import java.util.List;

// Importamos la anotación Autowired para permitir la inyección automática de dependencias
import org.springframework.beans.factory.annotation.Autowired;

// Importamos la anotación Service para indicar que esta clase será un servicio de Spring
import org.springframework.stereotype.Service;

// Importamos la entidad Persona para trabajar con objetos de tipo Persona
import com.veterinaria.clinica_backend.entities.Persona;

// Importamos el repositorio PersonaRepository para realizar operaciones sobre la base de datos
import com.veterinaria.clinica_backend.repositories.PersonaRepository;

// Con esta anotación indicamos que Spring gestionará esta clase como un servicio
@Service
public class PersonaService {

    // Con Autowired hacemos que Spring cree e inyecte automáticamente el repositorio
    @Autowired

    // Declaramos una variable de tipo PersonaRepository para acceder a los datos de personas
    private PersonaRepository personaRepository;

    // Este método sirve para obtener todas las personas registradas en la base de datos
    public List<Persona> listarTodo() { 
        
        // findAll() recupera todos los registros almacenados en la tabla Persona
        return personaRepository.findAll(); 
    }

    // Este método sirve para guardar una persona en la base de datos
    public Persona guardar(Persona persona) { 
        
        // save() almacena el objeto persona y devuelve el registro guardado
        return personaRepository.save(persona); 
    }
}