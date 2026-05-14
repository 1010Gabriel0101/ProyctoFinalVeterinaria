package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "Vacuna_Aplicada")
@Data
public class VacunaAplicada {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_vacuna_aplicada;

    @ManyToOne
    @JoinColumn(name = "id_expediente", nullable = false)
    private Expediente expediente;

    @ManyToOne
    @JoinColumn(name = "id_vacuna", nullable = false)
    private CatVacuna vacuna;

    @ManyToOne
    @JoinColumn(name = "id_medico", nullable = false)
    private Medico medico;

    @Column(nullable = false)
    private LocalDate fecha_aplicacion;

    private LocalDate fecha_proxima_dosis;
}