package com.veterinaria.clinica_backend.repositories;

import com.veterinaria.clinica_backend.entities.CatEstado;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CatEstadoRepository extends JpaRepository<CatEstado, Integer> {
    // Este se queda igual, solo sirve para listar todos los estados
}