package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Med_recetado")
@Data
public class MedRecetado {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_receta;

    @ManyToOne
    @JoinColumn(name = "id_consulta", nullable = false)
    private Consulta consulta;

    @ManyToOne
    @JoinColumn(name = "id_medicina", nullable = false)
    private CatMedicinas medicina;

    @Column(nullable = false, length = 50)
    private String dosis; 

    @Column(length = 50)
    private String frecuencia; 

    private Integer duracion_dias; 
}