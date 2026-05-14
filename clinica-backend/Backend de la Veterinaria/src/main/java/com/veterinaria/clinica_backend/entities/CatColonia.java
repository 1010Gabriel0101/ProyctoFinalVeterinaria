package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Cat_Colonia")
@Data
public class CatColonia {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_colonia;

    @Column(nullable = false, length = 100)
    private String nombre_colonia;

    @Column(nullable = false, length = 10)
    private String codigo_postal;

    @ManyToOne
    @JoinColumn(name = "id_municipio", nullable = false)
    private CatMunicipio municipio;
}