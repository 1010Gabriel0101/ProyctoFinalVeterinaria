package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "Consulta")
@Data
public class Consulta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_consulta;

    @ManyToOne
    @JoinColumn(name = "id_expediente", nullable = false)
    private Expediente expediente;

    @ManyToOne
    @JoinColumn(name = "id_medico", nullable = false)
    private Medico medico;

    @Column(nullable = false)
    private LocalDate fecha_hora;

    @Column(length = 250)
    private String motivo;

    private Double peso_kg;

    private Double temperatura_c;

    @Column(columnDefinition = "TEXT")
    private String diagnostico;
}