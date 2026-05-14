// Define el paquete donde se encuentra este repositorio dentro del proyecto
package com.veterinaria.clinica_backend.repositories;

// Importa la entidad CatRaza para poder trabajar con registros de razas
import com.veterinaria.clinica_backend.entities.CatRaza;

// Importa JpaRepository para heredar métodos CRUD ya implementados por Spring Data JPA
import org.springframework.data.jpa.repository.JpaRepository;

// Importa la anotación @Query para crear consultas personalizadas usando JPQL
import org.springframework.data.jpa.repository.Query;

// Importa la anotación @Param para asociar parámetros del método con parámetros de la consulta
import org.springframework.data.repository.query.Param;

// Importa la anotación @Repository para indicar que esta interfaz es un repositorio
import org.springframework.stereotype.Repository;

// Importa List para manejar listas de resultados
import java.util.List;

// Marca esta interfaz como un repositorio administrado por Spring
@Repository

// Declaramos la interfaz CatRazaRepository
public interface CatRazaRepository extends JpaRepository<CatRaza, Integer> {

    // Define una consulta JPQL que obtiene las razas asociadas a una especie específica
    @Query("SELECT r FROM CatRaza r WHERE r.especie.id_especie = :idEspecie")

    // Método que devuelve una lista de razas filtradas por el id de la especie
    List<CatRaza> findByEspecieId(

        // Relaciona el parámetro idEspecie del método con el parámetro utilizado en la consulta JPQL
        @Param("idEspecie") Integer idEspecie
    );

}