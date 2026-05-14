// Definimos el paquete al que pertenece esta clase dentro del proyecto
package com.veterinaria.clinica_backend.services;

// Importamos la clase List para poder trabajar con listas de objetos
import java.util.List;

// Importamos la anotación Autowired para que Spring inyecte dependencias automáticamente
import org.springframework.beans.factory.annotation.Autowired;

// Importamos la anotación Service para indicar que esta clase será un servicio de Spring
import org.springframework.stereotype.Service;

// Importamos la entidad Consulta para poder trabajar con objetos de tipo Consulta
import com.veterinaria.clinica_backend.entities.Consulta;

// Importamos el repositorio ConsultaRepository para acceder a la base de datos
import com.veterinaria.clinica_backend.repositories.ConsultaRepository;

// Con esta anotación le indicamos a Spring que esta clase es un servicio
@Service
public class ConsultaService {

    // Con Autowired hacemos que Spring cree e inyecte automáticamente el repositorio
    @Autowired

    // Declaramos una variable de tipo ConsultaRepository para usar sus métodos de base de datos
    private ConsultaRepository consultaRepository;

    // Este método sirve para obtener todas las consultas almacenadas en la base de datos
    public List<Consulta> listarTodo() { 
        
        // findAll() obtiene todos los registros de la tabla Consulta y los retorna en forma de lista
        return consultaRepository.findAll(); 
    }

    // Este método sirve para guardar una nueva consulta en la base de datos
    public Consulta guardar(Consulta consulta) { 
        
        // save() guarda el objeto consulta en la base de datos y devuelve el objeto guardado
        return consultaRepository.save(consulta); 
    }
}