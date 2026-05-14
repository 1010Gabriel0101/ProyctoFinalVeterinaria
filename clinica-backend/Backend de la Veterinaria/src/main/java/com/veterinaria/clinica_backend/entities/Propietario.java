package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Propietario")
@Data
public class Propietario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_propietario;

    @OneToOne
    @JoinColumn(name = "id_persona", nullable = false)
    private Persona persona;
}