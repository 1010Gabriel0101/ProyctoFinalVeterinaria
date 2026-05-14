package com.veterinaria.clinica_backend.repositories;
import com.veterinaria.clinica_backend.entities.Mascota;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
// Este se queda igual, solo sirve para listar a las moascotas 
public interface MascotaRepository extends JpaRepository<Mascota, Integer> { }