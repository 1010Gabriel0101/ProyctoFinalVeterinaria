package com.veterinaria.clinica_backend.repositories;
import com.veterinaria.clinica_backend.entities.CatVacuna;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
// Este se queda igual, solo sirve para listar las vacunas
public interface CatVacunaRepository extends JpaRepository<CatVacuna, Integer> { }