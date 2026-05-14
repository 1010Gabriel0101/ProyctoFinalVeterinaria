package com.veterinaria.clinica_backend.repositories;
import com.veterinaria.clinica_backend.entities.Recordatorio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
// Este se queda igual, solo sirve para listar los recordatorios
public interface RecordatorioRepository extends JpaRepository<Recordatorio, Integer> { }