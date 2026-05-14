package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Cat_Medicinas")
@Data
public class CatMedicinas {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_medicina;

    @Column(nullable = false, length = 100)
    private String principio_activo;

    @Column(length = 50)
    private String presentacion;

    @Column(length = 250)
    private String marca;
}