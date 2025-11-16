# Sistema de Gestión de Usuarios aplicado en Patrones de Diseño
# Materia : Arquitectura de software II-2025

## Descripción del Proyecto

Sistema de gestión de usuarios implementado en JavaScript que demuestra el uso de tres patrones de diseño fundamentales: Singleton (Creacional), Decorator (Estructural) y Observer (Comportamiento).

## Caso de Uso

Gestión de usuarios con tres roles diferentes (Usuario, Editor y Administrador), sistema de notificaciones automáticas y control centralizado de la base de datos de usuarios.

## Lenguaje de Programación

JavaScript (Node.js)

## Patrones de Diseño Implementados

### 1. PATRON CREACIONAL: SINGLETON

**Clase:** `GestorUsuarios`

**Propósito:** Garantizar que solo exista una única instancia del gestor de usuarios en toda la aplicación.

**Justificación:** En un sistema de gestión de usuarios, es fundamental que todos los componentes accedan a la misma fuente de datos. El patrón Singleton asegura que no existan múltiples instancias del gestor que puedan causar inconsistencias en los datos.

**Implementación:**
- La clase mantiene una referencia estática a su única instancia
- El constructor verifica si ya existe una instancia y la retorna
- Método estático `obtenerInstancia()` para acceso global controlado
- Garantiza que todos los componentes trabajen con la misma lista de usuarios

### 2. PATRON ESTRUCTURAL: DECORATOR

**Clases:** `Usuario`, `EnvolventeRol`, `RolAdministrador`, `RolEditor`

**Propósito:** Agregar funcionalidades y permisos adicionales a los usuarios de forma dinámica sin modificar la clase base.

**Justificación:** Permite extender las capacidades de un usuario (permisos, roles) sin crear múltiples subclases rígidas. Es flexible y sigue el principio Open/Closed de SOLID.

**Implementación:**
- Clase base `Usuario` con funcionalidad básica (solo lectura)
- `EnvolventeRol` como clase envolvente base que delega las llamadas
- `RolAdministrador` agrega permisos completos (escritura, eliminación, administración)
- `RolEditor` agrega permisos intermedios (escritura, edición)
- Los decoradores envuelven al usuario base y extienden sus capacidades

### 3. PATRON DE COMPORTAMIENTO: OBSERVER

**Clases:** `SistemaNotificaciones`, `ObservadorConsola`, `ObservadorContador`

**Propósito:** Notificar automáticamente a múltiples observadores cuando ocurren eventos en el sistema (crear o eliminar usuarios).

**Justificación:** Permite un sistema de notificaciones desacoplado donde diferentes componentes pueden reaccionar a eventos sin conocerse entre sí. Facilita la auditoría y el seguimiento de acciones.

**Implementación:**
- `SistemaNotificaciones` mantiene lista de observadores suscritos
- Métodos para suscribir y desuscribir observadores dinámicamente
- Notificación automática a todos los observadores cuando ocurre un evento
- `ObservadorConsola` registra eventos con fecha y hora
- `ObservadorContador` lleva estadísticas de eventos del sistema

## Requisitos

- Node.js instalado (versión 12 o superior)

## Instalación

1. Clonar el repositorio
2. No se requieren dependencias adicionales (usa módulos nativos de Node.js)

## Ejecución

```bash
node gestion-usuarios.js
```

## Funcionalidades

1. **Crear usuario básico**: Solo permisos de lectura
2. **Crear editor**: Permisos de lectura, escritura y edición
3. **Crear administrador**: Todos los permisos (lectura, escritura, eliminación, administración)
4. **Listar usuarios**: Muestra todos los usuarios con sus roles y permisos
5. **Eliminar usuario**: Elimina un usuario por su ID
6. **Sistema de notificaciones**: Registra automáticamente cada acción realizada

## Roles y Permisos

| Rol | Permisos |
|-----|----------|
| Usuario | lectura |
| Editor | lectura, escritura, edicion |
| Administrador | lectura, escritura, eliminacion, administracion |

## Estructura del Código

```
gestion-usuarios.js
├── GestorUsuarios (Singleton - Creacional)
├── Usuario (Clase base)
├── EnvolventeRol (Decorator base - Estructural)
│   ├── RolAdministrador
│   └── RolEditor
├── SistemaNotificaciones (Observer - Comportamiento)
│   ├── ObservadorConsola
│   └── ObservadorContador
└── AplicacionGestionUsuarios (Controlador principal)
```

## Ejemplo de Uso

```
Opción 1: Crear usuario básico
  - Nombre: Juan
  - Email: juan@mail.com
  - Resultado: Usuario con solo permisos de lectura

Opción 2: Crear editor
  - Nombre: Maria
  - Email: maria@mail.com
  - Resultado: Usuario con permisos de lectura, escritura y edición

Opción 3: Crear administrador
  - Nombre: Carlos
  - Email: carlos@mail.com
  - Resultado: Usuario con todos los permisos

Opción 4: Listar usuarios
  - Muestra todos los usuarios con sus roles y permisos

Opción 5: Eliminar usuario
  - Solicita ID y elimina el usuario correspondiente

El sistema notifica automáticamente cada acción realizada
```

## Ventajas de la Implementación

- **Singleton:** Garantiza consistencia de datos en toda la aplicación
- **Decorator:** Flexibilidad para asignar y extender roles sin modificar código base
- **Observer:** Sistema de auditoría y seguimiento automático de eventos
- Código simple, limpio y mantenible
- Sin dependencias externas
- Ejecución completamente por consola
- Cumple con principios SOLID

## Principios de Diseño Aplicados

- **Single Responsibility:** Cada clase tiene una única responsabilidad
- **Open/Closed:** Abierto para extensión (nuevos roles), cerrado para modificación
- **Dependency Inversion:** Las clases dependen de abstracciones, no de implementaciones concretas

## Autor

Michael Asencio Quintana

