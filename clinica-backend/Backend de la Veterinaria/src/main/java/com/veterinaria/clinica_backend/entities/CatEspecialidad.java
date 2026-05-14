package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Cat_Especialidad")
@Data
public class CatEspecialidad {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_especialidad;

    @Column(nullable = false, length = 100)
    private String nombre_especialidad;
}