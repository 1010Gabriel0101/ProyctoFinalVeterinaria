package com.veterinaria.clinica_backend.repositories;

import com.veterinaria.clinica_backend.entities.Direccion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
// Este se queda igual, solo sirve para listar todas las direcciones
public interface DireccionRepository extends JpaRepository<Direccion, Integer> {
}