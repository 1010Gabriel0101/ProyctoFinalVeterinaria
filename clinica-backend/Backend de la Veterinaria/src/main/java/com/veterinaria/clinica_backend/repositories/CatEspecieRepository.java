package com.veterinaria.clinica_backend.repositories;
import com.veterinaria.clinica_backend.entities.CatEspecie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
 // Este se queda igual, solo sirve para listar las especies
public interface CatEspecieRepository extends JpaRepository<CatEspecie, Integer> { }