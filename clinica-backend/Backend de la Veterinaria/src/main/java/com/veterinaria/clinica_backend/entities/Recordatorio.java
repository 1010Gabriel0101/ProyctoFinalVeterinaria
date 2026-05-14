package com.veterinaria.clinica_backend.entities;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "Recordatorio")
@Data
public class Recordatorio {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_recordatorio;

    @ManyToOne
    @JoinColumn(name = "id_vacuna_aplicada", nullable = false)
    private VacunaAplicada vacunaAplicada;

    @Column(nullable = false)
    private LocalDate fecha_recordatorio;

    @Column(nullable = false)
    private Boolean enviado;

    @Column(nullable = false, length = 100)
    private String medio;
}