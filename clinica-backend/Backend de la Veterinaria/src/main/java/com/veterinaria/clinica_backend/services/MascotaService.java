// Definimos el paquete donde se encuentra esta clase dentro del proyecto
package com.veterinaria.clinica_backend.services;

// Importamos la clase List para poder trabajar con listas de objetos
import java.util.List;

// Importamos la anotación Autowired para que Spring inyecte dependencias automáticamente
import org.springframework.beans.factory.annotation.Autowired;

// Importamos la anotación Service para indicar que esta clase será un servicio de Spring
import org.springframework.stereotype.Service;

// Importamos la entidad Mascota para trabajar con objetos de tipo Mascota
import com.veterinaria.clinica_backend.entities.Mascota;

// Importamos el repositorio MascotaRepository para realizar operaciones en la base de datos
import com.veterinaria.clinica_backend.repositories.MascotaRepository;

// Con esta anotación indicamos que esta clase funcionará como un servicio administrado por Spring
@Service
public class MascotaService {

    // Con Autowired hacemos que Spring inyecte automáticamente el repositorio
    @Autowired

    // Declaramos una variable de tipo MascotaRepository para acceder a la base de datos
    private MascotaRepository mascotaRepository;

    // Este método sirve para obtener todas las mascotas registradas en la base de datos
    public List<Mascota> listarTodo() { 
        
        // findAll() recupera todos los registros de la tabla Mascota
        return mascotaRepository.findAll(); 
    }

    // Este método sirve para guardar una mascota en la base de datos
    public Mascota guardar(Mascota mascota) { 
        
        // save() almacena el objeto mascota y devuelve el registro guardado
        return mascotaRepository.save(mascota); 
    }
}