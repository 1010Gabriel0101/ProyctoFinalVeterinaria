package com.veterinaria.clinica_backend.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.veterinaria.clinica_backend.entities.Usuario;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {
    // Método para buscar al usuario cuando intente loguearse
    Optional<Usuario> findByNombreUsuario(String NombreUsuario);
}