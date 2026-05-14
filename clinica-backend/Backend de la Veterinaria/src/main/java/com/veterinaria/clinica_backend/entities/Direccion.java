package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Direccion")
@Data
public class Direccion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_direccion;

    @Column(nullable = false, length = 150)
    private String calle;

    @Column(nullable = false, length = 20)
    private String numero_ext;

    @Column(length = 20)
    private String numero_int;

    @ManyToOne
    @JoinColumn(name = "id_colonia", nullable = false)
    private CatColonia colonia;
}
