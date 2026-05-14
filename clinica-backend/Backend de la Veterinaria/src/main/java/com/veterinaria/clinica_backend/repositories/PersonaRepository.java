package com.veterinaria.clinica_backend.repositories;

import com.veterinaria.clinica_backend.entities.Persona;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
// Este se queda igual, solo sirve para listar a las personas
public interface PersonaRepository extends JpaRepository<Persona, Integer> {}