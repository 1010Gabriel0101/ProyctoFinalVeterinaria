package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Medico")
@Data
public class Medico {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_medico;

    @OneToOne
    @JoinColumn(name = "id_persona", nullable = false)
    private Persona persona;

    @Column(unique = true, nullable = false, length = 8)
    private String cedula_profesional;

    @ManyToOne
    @JoinColumn(name = "id_especialidad", nullable = false)
    private CatEspecialidad especialidad;

    private Boolean activo;
}