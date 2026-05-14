// Define el paquete donde se encuentra este repositorio dentro del proyecto
package com.veterinaria.clinica_backend.repositories;

// Importa la entidad CatMunicipio para poder trabajar con ella desde el repositorio
import com.veterinaria.clinica_backend.entities.CatMunicipio;

// Importa JpaRepository para utilizar métodos CRUD ya implementados por Spring Data JPA
import org.springframework.data.jpa.repository.JpaRepository;

// Importa la anotación @Query para crear consultas personalizadas usando JPQL
import org.springframework.data.jpa.repository.Query;

// Importa la anotación @Param para enlazar parámetros del método con la consulta
import org.springframework.data.repository.query.Param;

// Importa la anotación @Repository para indicar que esta interfaz es un repositorio
import org.springframework.stereotype.Repository;

// Importa la interfaz List para manejar listas de resultados
import java.util.List;

// Marca esta interfaz como un repositorio administrado por Spring
@Repository

// Declaramos la interfaz CatMunicipioRepository
public interface CatMunicipioRepository extends JpaRepository<CatMunicipio, Integer> {

    // Usamos @Query para evitar que Spring se confunda con los guiones bajos de tus variables

    // Define una consulta JPQL para obtener municipios filtrados por el id del estado
    @Query("SELECT m FROM CatMunicipio m WHERE m.estado.id_estado = :idEstado")

    // Método que devuelve una lista de municipios según el estado seleccionado
    List<CatMunicipio> findByEstadoId(

        // Relaciona el parámetro del método con el parámetro usado dentro de la consulta JPQL
        @Param("idEstado") Integer idEstado
    );

}