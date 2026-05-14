package com.veterinaria.clinica_backend.repositories;
import com.veterinaria.clinica_backend.entities.MedRecetado;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
// Este se queda igual, solo sirve para listar los registros de medicinas recetadas
public interface MedRecetadoRepository extends JpaRepository<MedRecetado, Integer> { }