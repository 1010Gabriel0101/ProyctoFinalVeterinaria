// Declaramos el paquete donde se encuentra este controlador dentro del proyecto
package com.veterinaria.clinica_backend.controllers;

// Importamos la clase List para trabajar con listas de objetos
import java.util.List;

// Importamos Optional para manejar valores que pueden existir o no
import java.util.Optional;

// Importamos ResponseEntity para construir respuestas HTTP personalizadas
import org.springframework.http.ResponseEntity;

// Importamos las anotaciones necesarias para trabajar con controladores REST y peticiones HTTP
import org.springframework.web.bind.annotation.*;

// Importamos la entidad Usuario para trabajar con usuarios
import com.veterinaria.clinica_backend.entities.Usuario;

// Importamos el repositorio de usuarios para acceder a la base de datos
import com.veterinaria.clinica_backend.repositories.UsuarioRepository;

// Permitimos solicitudes únicamente desde http://localhost:5173
@CrossOrigin(origins = "http://localhost:5173")

// Indicamos que esta clase será un controlador REST
@RestController

// Definimos la ruta base para todas las peticiones relacionadas con usuarios
@RequestMapping("/api/usuarios")

// Declaramos la clase UsuarioController
public class UsuarioController {

    // Declaramos el repositorio de usuarios como final
    // final significa que la referencia no cambiará después de inicializarse
    private final UsuarioRepository repository;

    // Constructor del controlador
    // Aquí recibimos el repositorio y lo asignamos a la variable de la clase
    public UsuarioController(UsuarioRepository repository) {

        // Guardamos el repositorio recibido
        this.repository = repository;
    }

    // Indicamos que este método responderá a peticiones GET
    @GetMapping

    // Método que devuelve todos los usuarios registrados
    public List<Usuario> getAll() { 

        // findAll() obtiene todos los registros de usuarios
        return repository.findAll(); 
    }

    // Indicamos que este método responderá a peticiones POST
    @PostMapping

    // Método para guardar un nuevo usuario
    // @RequestBody convierte el JSON recibido en un objeto Usuario
    public Usuario save(@RequestBody Usuario usuario) { 

        // save() guarda el usuario en la base de datos
        return repository.save(usuario); 
    }

    // Indicamos que este método responderá a peticiones POST
    // La ruta será /api/usuarios/login
    @PostMapping("/login")

    // Método para realizar el inicio de sesión
    public ResponseEntity<?> login(@RequestBody Usuario loginRequest) {

        // Comentario indicando que se buscará el usuario por nombre
        // Buscamos por nombre de usuario

        // Buscamos un usuario usando el nombre de usuario recibido
        Optional<Usuario> userOpt = repository.findByNombreUsuario(loginRequest.getNombreUsuario());

        // Verificamos si el usuario existe
        if (userOpt.isPresent()) {

            // Obtenemos el usuario encontrado
            Usuario user = userOpt.get();
            
            // Comentario indicando dónde está el cambio realizado
            // EL CAMBIO ESTÁ AQUÍ: 

            // Comentario explicando que el getter correcto corresponde al atributo password_hash
            // Tu variable es password_hash, por lo tanto el getter es getPassword_hash()

            // Comparamos la contraseña almacenada con la recibida en la petición
            if (user.getPassword_hash().equals(loginRequest.getPassword_hash())) {

                // Si las contraseñas coinciden, retornamos una respuesta HTTP 200 con el usuario
                return ResponseEntity.ok(user);
            }
        }
        
        // Si el usuario no existe o la contraseña es incorrecta
        // retornamos una respuesta HTTP 401 de no autorizado
        return ResponseEntity.status(401).body("Usuario o contraseña incorrectos");
    }
}