// Define el paquete donde se encuentra este repositorio dentro del proyecto
package com.veterinaria.clinica_backend.repositories;

// Importa la entidad CatEspecialidad para poder trabajar con ella desde el repositorio
import com.veterinaria.clinica_backend.entities.CatEspecialidad;

// Importa JpaRepository para utilizar métodos CRUD proporcionados por Spring Data JPA
import org.springframework.data.jpa.repository.JpaRepository;

// Importa la anotación @Repository para indicar que esta interfaz es un repositorio de acceso a datos
import org.springframework.stereotype.Repository;

// Marca esta interfaz como un repositorio administrado por Spring
@Repository

// Declaramos la interfaz CatEspecialidadRepository
public interface CatEspecialidadRepository extends JpaRepository<CatEspecialidad, Integer> {

}