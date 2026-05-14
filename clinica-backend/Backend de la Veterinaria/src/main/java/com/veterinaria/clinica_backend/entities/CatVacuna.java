package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Cat_Vacuna")
@Data
public class CatVacuna {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_vacuna;

    @Column(nullable = false, length = 100)
    private String nombre_vacuna;

    @Column(nullable = false, length = 150)
    private String laboratorio;
}