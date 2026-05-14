// Define el paquete donde se encuentra este repositorio dentro del proyecto
package com.veterinaria.clinica_backend.repositories;

// Importa la entidad CatColonia para poder trabajar con ella desde el repositorio
import com.veterinaria.clinica_backend.entities.CatColonia;

// Importa JpaRepository para utilizar operaciones CRUD ya incluidas por Spring Data JPA
import org.springframework.data.jpa.repository.JpaRepository;

// Importa la anotación @Query para crear consultas personalizadas en JPQL
import org.springframework.data.jpa.repository.Query;

// Importa la anotación @Param para enviar parámetros a la consulta personalizada
import org.springframework.data.repository.query.Param;

// Importa la anotación @Repository para indicar que esta interfaz es un repositorio de acceso a datos
import org.springframework.stereotype.Repository;

// Importa la clase List para poder manejar listas de resultados
import java.util.List;

// Marca esta interfaz como un repositorio administrado por Spring
@Repository

// Declaramos la interfaz CatColoniaRepository
public interface CatColoniaRepository extends JpaRepository<CatColonia, Integer> {

    // Comentario original del código indicando que se usa una consulta manual
    // Usamos @Query manual para saltarnos las reglas de nombrado de Spring que están dando guerra

    // Define una consulta JPQL personalizada para obtener colonias según el id del municipio
    @Query("SELECT c FROM CatColonia c WHERE c.municipio.id_municipio = :idMunicipio")

    // Método que devuelve una lista de colonias filtradas por el id del municipio
    List<CatColonia> findByMunicipioId(

        // Vincula el parámetro idMunicipio del método con el parámetro usado dentro de la consulta JPQL
        @Param("idMunicipio") Integer idMunicipio
    );

}