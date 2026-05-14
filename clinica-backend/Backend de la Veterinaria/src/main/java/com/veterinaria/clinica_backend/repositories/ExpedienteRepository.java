// Define el paquete donde se encuentra este repositorio dentro del proyecto
package com.veterinaria.clinica_backend.repositories;

// Importa la entidad Expediente para poder trabajar con sus registros
import com.veterinaria.clinica_backend.entities.Expediente;

// Importa JpaRepository para heredar métodos CRUD proporcionados por Spring Data JPA
import org.springframework.data.jpa.repository.JpaRepository;

// Importa la anotación @Query para crear consultas personalizadas en JPQL
import org.springframework.data.jpa.repository.Query;

// Importa la anotación @Param para asociar parámetros del método con la consulta
import org.springframework.data.repository.query.Param;

// Importa la anotación @Repository para indicar que esta interfaz es un repositorio
import org.springframework.stereotype.Repository;

// Importa Optional para manejar posibles resultados nulos de manera segura
import java.util.Optional;

// Marca esta interfaz como un repositorio administrado por Spring
@Repository

// Declaramos la interfaz ExpedienteRepository
public interface ExpedienteRepository extends JpaRepository<Expediente, Integer> {

    // Define una consulta JPQL para buscar un expediente usando el id de la mascota
    @Query("SELECT e FROM Expediente e WHERE e.mascota.id_mascota = :idMascota")

    // Método que devuelve un Optional con el expediente encontrado según el id de la mascota
    Optional<Expediente> buscarPorIdDeMascota(

        // Relaciona el parámetro del método con el parámetro utilizado dentro de la consulta
        @Param("idMascota") Integer idMascota
    );

}