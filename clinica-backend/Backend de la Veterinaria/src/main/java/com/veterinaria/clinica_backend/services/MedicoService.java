// Definimos el paquete donde se encuentra esta clase dentro del proyecto
package com.veterinaria.clinica_backend.services;

// Importamos la clase List para poder manejar listas de objetos
import java.util.List;

// Importamos la anotación Autowired para realizar la inyección automática de dependencias
import org.springframework.beans.factory.annotation.Autowired;

// Importamos la anotación Service para indicar que esta clase será tratada como un servicio
import org.springframework.stereotype.Service;

// Importamos la entidad Medico para poder trabajar con objetos de tipo Medico
import com.veterinaria.clinica_backend.entities.Medico;

// Importamos el repositorio MedicoRepository para realizar operaciones en la base de datos
import com.veterinaria.clinica_backend.repositories.MedicoRepository;

// Con esta anotación indicamos que Spring administrará esta clase como un servicio
@Service
public class MedicoService {

    // Con Autowired le pedimos a Spring que inyecte automáticamente el repositorio
    @Autowired

    // Declaramos el repositorio que permitirá acceder a los datos de los médicos
    private MedicoRepository medicoRepository;

    // Este método sirve para obtener todos los médicos registrados en la base de datos
    public List<Medico> listarTodo() { 
        
        // findAll() obtiene todos los registros de la tabla Medico
        return medicoRepository.findAll(); 
    }

    // Este método sirve para guardar un médico en la base de datos
    public Medico guardar(Medico medico) { 
        
        // save() almacena el objeto medico en la base de datos y devuelve el registro guardado
        return medicoRepository.save(medico); 
    }
}