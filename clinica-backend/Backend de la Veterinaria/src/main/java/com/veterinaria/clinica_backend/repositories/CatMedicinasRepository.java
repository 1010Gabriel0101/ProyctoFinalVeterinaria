package com.veterinaria.clinica_backend.repositories;
import com.veterinaria.clinica_backend.entities.CatMedicinas;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
 // Este se queda igual, solo sirve para listar todos las medicinas
public interface CatMedicinasRepository extends JpaRepository<CatMedicinas, Integer> { }