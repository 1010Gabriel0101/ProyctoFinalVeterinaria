// Definimos el paquete donde se encuentra esta clase dentro del proyecto
package com.veterinaria.clinica_backend.services;

// Importamos la clase List para poder trabajar con listas de objetos
import java.util.List;

// Importamos la anotación Autowired para realizar la inyección automática de dependencias
import org.springframework.beans.factory.annotation.Autowired;

// Importamos la anotación Service para indicar que esta clase funcionará como un servicio
import org.springframework.stereotype.Service;

// Importamos la entidad CatVacuna para trabajar con el catálogo de vacunas
import com.veterinaria.clinica_backend.entities.CatVacuna;

// Importamos la entidad VacunaAplicada para trabajar con vacunas aplicadas a mascotas
import com.veterinaria.clinica_backend.entities.VacunaAplicada;

// Importamos el repositorio CatVacunaRepository para acceder a los datos del catálogo de vacunas
import com.veterinaria.clinica_backend.repositories.CatVacunaRepository;

// Importamos el repositorio VacunaAplicadaRepository para acceder a los datos de vacunas aplicadas
import com.veterinaria.clinica_backend.repositories.VacunaAplicadaRepository;

// Con esta anotación indicamos que Spring administrará esta clase como un servicio
@Service
public class VacunacionService {

    // Con Autowired hacemos que Spring inyecte automáticamente el repositorio de catálogo de vacunas
    @Autowired 
    
    // Declaramos una variable de tipo CatVacunaRepository para trabajar con el catálogo de vacunas
    private CatVacunaRepository catRepo;

    // Con Autowired hacemos que Spring inyecte automáticamente el repositorio de vacunas aplicadas
    @Autowired 
    
    // Declaramos una variable de tipo VacunaAplicadaRepository para trabajar con vacunas aplicadas
    private VacunaAplicadaRepository aplicadaRepo;

    // Este método sirve para obtener todas las vacunas registradas en el catálogo
    public List<CatVacuna> listarCatalogo() { 
        
        // findAll() recupera todos los registros de la tabla CatVacuna
        return catRepo.findAll(); 
    }

    // Este método sirve para obtener el historial completo de vacunas aplicadas
    public List<VacunaAplicada> listarHistorial() { 
        
        // findAll() recupera todos los registros de la tabla VacunaAplicada
        return aplicadaRepo.findAll(); 
    }

    // Este método sirve para guardar una nueva aplicación de vacuna en la base de datos
    public VacunaAplicada guardarAplicacion(VacunaAplicada v) { 
        
        // save() almacena el objeto v en la base de datos y devuelve el registro guardado
        return aplicadaRepo.save(v); 
    }
}