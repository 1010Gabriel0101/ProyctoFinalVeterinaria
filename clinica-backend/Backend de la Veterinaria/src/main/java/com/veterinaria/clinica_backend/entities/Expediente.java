package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "Expediente")
@Data
public class Expediente {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_expediente;

    @Column(nullable = false)
    private LocalDate fecha_apertura;

    @Column(columnDefinition = "TEXT")
    private String alergias_conocidas;

    private Boolean activo;

    @OneToOne
    @JoinColumn(name = "id_mascota", nullable = false, unique = true)
    private Mascota mascota;
}