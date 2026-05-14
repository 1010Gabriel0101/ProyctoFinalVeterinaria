package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "Mascota")
@Data
public class Mascota {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_mascota;

    @Column(nullable = false, length = 50)
    private String nombre;

    @Column(name = "fecha_nac")
    private LocalDate fecha_nac;

    @Column(length = 1)
    private String sexo;

    @Column(length = 30)
    private String color;

    @Column(name = "foto_mascota", length = 250)
    private String foto_mascota;

    @ManyToOne
    @JoinColumn(name = "id_especie", nullable = false)
    private CatEspecie especie;

    @ManyToOne
    @JoinColumn(name = "id_raza", nullable = false)
    private CatRaza raza;

    @ManyToOne
    @JoinColumn(name = "id_propietario", nullable = false)
    private Propietario propietario;
}