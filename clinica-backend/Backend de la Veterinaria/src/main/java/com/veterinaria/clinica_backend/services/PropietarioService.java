// Definimos el paquete donde se encuentra esta clase dentro del proyecto
package com.veterinaria.clinica_backend.services;

// Importamos la clase List para poder manejar listas de objetos
import java.util.List;

// Importamos la anotación Autowired para realizar la inyección automática de dependencias
import org.springframework.beans.factory.annotation.Autowired;

// Importamos la anotación Service para indicar que esta clase será tratada como un servicio
import org.springframework.stereotype.Service;

// Importamos la entidad Propietario para trabajar con objetos de tipo Propietario
import com.veterinaria.clinica_backend.entities.Propietario;

// Importamos el repositorio PropietarioRepository para realizar operaciones en la base de datos
import com.veterinaria.clinica_backend.repositories.PropietarioRepository;

// Con esta anotación indicamos que Spring administrará esta clase como un servicio
@Service
public class PropietarioService {

    // Con Autowired hacemos que Spring inyecte automáticamente el repositorio
    @Autowired

    // Declaramos una variable de tipo PropietarioRepository para acceder a la base de datos
    private PropietarioRepository propietarioRepository;

    // Este método sirve para obtener todos los propietarios registrados en la base de datos
    public List<Propietario> listarTodo() { 
        
        // findAll() recupera todos los registros almacenados en la tabla Propietario
        return propietarioRepository.findAll(); 
    }

    // Este método sirve para guardar un propietario en la base de datos
    public Propietario guardar(Propietario p) { 
        
        // save() almacena el objeto p en la base de datos y devuelve el registro guardado
        return propietarioRepository.save(p); 
    }
}