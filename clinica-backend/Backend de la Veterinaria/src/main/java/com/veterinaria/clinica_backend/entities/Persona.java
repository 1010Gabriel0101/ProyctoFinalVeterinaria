package com.veterinaria.clinica_backend.entities;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "Persona")
@Data // Esto de Lombok nos crea los Getters y Setters automáticamente
public class Persona {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_persona;

    @Column(nullable = false, length = 200)
    private String nombre;

    @Column(nullable = false, length = 100)
    private String apellidoP;

    @Column(length = 100)
    private String apellidoM;

    private LocalDate fecha_nac;

    @Column(nullable = false, length = 10)
    private String num_telefono;

    @Column(length = 100)
    private String correo;

    @Column(length = 20)
    private String sexo;

    
    @ManyToOne
    @JoinColumn(name = "id_direccion", nullable = false)
    private Direccion direccion;

}
