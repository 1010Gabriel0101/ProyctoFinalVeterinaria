// Definimos el paquete donde se encuentra esta clase dentro del proyecto
package com.veterinaria.clinica_backend.services;

// Importamos la clase List para poder manejar listas de objetos
import java.util.List;

// Importamos la anotación Autowired para realizar la inyección automática de dependencias
import org.springframework.beans.factory.annotation.Autowired;

// Importamos la anotación Service para indicar que esta clase funcionará como un servicio
import org.springframework.stereotype.Service;

// Importamos la entidad CatColonia para trabajar con objetos de tipo colonia
import com.veterinaria.clinica_backend.entities.CatColonia;

// Importamos la entidad CatEstado para trabajar con objetos de tipo estado
import com.veterinaria.clinica_backend.entities.CatEstado;

// Importamos la entidad CatMunicipio para trabajar con objetos de tipo municipio
import com.veterinaria.clinica_backend.entities.CatMunicipio;

// Importamos el repositorio CatColoniaRepository para acceder a los datos de colonias
import com.veterinaria.clinica_backend.repositories.CatColoniaRepository;

// Importamos el repositorio CatEstadoRepository para acceder a los datos de estados
import com.veterinaria.clinica_backend.repositories.CatEstadoRepository;

// Importamos el repositorio CatMunicipioRepository para acceder a los datos de municipios
import com.veterinaria.clinica_backend.repositories.CatMunicipioRepository;

// Con esta anotación indicamos que Spring administrará esta clase como un servicio
@Service
public class UbicacionService {

    // Con Autowired hacemos que Spring inyecte automáticamente el repositorio de estados
    @Autowired 
    
    // Declaramos una variable de tipo CatEstadoRepository para trabajar con estados
    private CatEstadoRepository estadoRepo;

    // Con Autowired hacemos que Spring inyecte automáticamente el repositorio de municipios
    @Autowired 
    
    // Declaramos una variable de tipo CatMunicipioRepository para trabajar con municipios
    private CatMunicipioRepository municipioRepo;

    // Con Autowired hacemos que Spring inyecte automáticamente el repositorio de colonias
    @Autowired 
    
    // Declaramos una variable de tipo CatColoniaRepository para trabajar con colonias
    private CatColoniaRepository coloniaRepo;

    // Este método sirve para obtener todos los estados registrados en la base de datos
    public List<CatEstado> listarEstados() { 
        
        // findAll() recupera todos los registros de la tabla de estados
        return estadoRepo.findAll(); 
    }

    // Este método sirve para obtener todos los municipios registrados en la base de datos
    public List<CatMunicipio> listarMunicipios() { 
        
        // findAll() recupera todos los registros de la tabla de municipios
        return municipioRepo.findAll(); 
    }

    // Este método sirve para obtener todas las colonias registradas en la base de datos
    public List<CatColonia> listarColonias() { 
        
        // findAll() recupera todos los registros de la tabla de colonias
        return coloniaRepo.findAll(); 
    }
}