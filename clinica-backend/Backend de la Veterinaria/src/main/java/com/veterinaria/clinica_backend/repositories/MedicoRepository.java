package com.veterinaria.clinica_backend.repositories;
import com.veterinaria.clinica_backend.entities.Medico;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
// Este se queda igual, solo sirve para listar a los medicos registados
public interface MedicoRepository extends JpaRepository<Medico, Integer> { }