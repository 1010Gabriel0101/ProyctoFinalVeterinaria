// Definimos el paquete donde se encuentra esta clase dentro del proyecto
package com.veterinaria.clinica_backend.services;

// Importamos la clase List para poder manejar listas de objetos
import java.util.List;

// Importamos la anotación Autowired para realizar la inyección automática de dependencias
import org.springframework.beans.factory.annotation.Autowired;

// Importamos la anotación Service para indicar que esta clase funcionará como servicio
import org.springframework.stereotype.Service;

// Importamos la entidad Expediente para poder trabajar con objetos de este tipo
import com.veterinaria.clinica_backend.entities.Expediente;

// Importamos el repositorio ExpedienteRepository para realizar operaciones en la base de datos
import com.veterinaria.clinica_backend.repositories.ExpedienteRepository;

// Con esta anotación indicamos que esta clase será administrada por Spring como un servicio
@Service
public class ExpedienteService {

    // Con Autowired le pedimos a Spring que inyecte automáticamente el repositorio
    @Autowired

    // Declaramos el repositorio que se encargará de acceder a la base de datos
    private ExpedienteRepository expedienteRepository;

    // Este método sirve para obtener todos los expedientes registrados en la base de datos
    public List<Expediente> listarTodo() { 
        
        // findAll() recupera todos los registros de la tabla Expediente
        return expedienteRepository.findAll(); 
    }

    // Este método sirve para guardar un expediente en la base de datos
    public Expediente guardar(Expediente e) { 
        
        // save() almacena el expediente recibido y devuelve el objeto guardado
        return expedienteRepository.save(e); 
    }
}