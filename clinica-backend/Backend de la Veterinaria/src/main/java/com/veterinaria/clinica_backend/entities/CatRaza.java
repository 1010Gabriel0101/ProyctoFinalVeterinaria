package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Cat_Raza")
@Data
public class CatRaza {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_raza;

    @Column(nullable = false, length = 50)
    private String nombre_raza;

    @ManyToOne
    @JoinColumn(name = "id_especie", nullable = false)
    private CatEspecie especie;
}