package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Cat_Especie")
@Data
public class CatEspecie {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_especie;

    @Column(nullable = false, length = 50)
    private String nombre_especie;
}