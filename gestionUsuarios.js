// PATRON CREACIONAL: SINGLETON: Proposito: Garantizar que solo exista UNA instancia del gestor de usuarios
// en toda la aplicacion. Esto asegura que todos accedan a la misma base de 
// datos de usuarios en memoria.

class GestorUsuarios {
    constructor() {
        if (GestorUsuarios.instancia) {
            return GestorUsuarios.instancia;
        }
        this.usuarios = [];
        this.contadorId = 1;
        GestorUsuarios.instancia = this;
    }

    static obtenerInstancia() {
        if (!GestorUsuarios.instancia) {
            GestorUsuarios.instancia = new GestorUsuarios();
        }
        return GestorUsuarios.instancia;
    }

    agregarUsuario(usuario) {
        usuario.id = this.contadorId++;
        this.usuarios.push(usuario);
        return usuario;
    }

    obtenerUsuarios() {
        return this.usuarios;
    }

    buscarPorId(id) {
        return this.usuarios.find(u => u.id === id);
    }

    eliminarUsuario(id) {
        const indice = this.usuarios.findIndex(u => u.id === id);
        if (indice !== -1) {
            this.usuarios.splice(indice, 1);
            return true;
        }
        return false;
    }
}

// PATRON ESTRUCTURAL: DECORATOR: Proposito: Agregar funcionalidades adicionales a los usuarios de forma
// dinamica sin modificar la clase base. Permite extender permisos y roles
// de manera flexible.

class Usuario {
    constructor(nombre, email) {
        this.nombre = nombre;
        this.email = email;
        this.id = null;
    }

    obtenerInfo() {
        return `Usuario: ${this.nombre}, Email: ${this.email}`;
    }

    obtenerPermisos() {
        return ['lectura'];
    }
}

class EnvolventeRol {
    constructor(usuario) {
        this.usuario = usuario;
    }

    obtenerInfo() {
        return this.usuario.obtenerInfo();
    }

    obtenerPermisos() {
        return this.usuario.obtenerPermisos();
    }
}

class RolAdministrador extends EnvolventeRol {
    obtenerInfo() {
        return `${this.usuario.obtenerInfo()} [ADMINISTRADOR]`;
    }

    obtenerPermisos() {
        return [...this.usuario.obtenerPermisos(), 'escritura', 'eliminacion', 'administracion'];
    }
}

class RolEditor extends EnvolventeRol {
    obtenerInfo() {
        return `${this.usuario.obtenerInfo()} [EDITOR]`;
    }

    obtenerPermisos() {
        return [...this.usuario.obtenerPermisos(), 'escritura', 'edicion'];
    }
}


// PATRON DE COMPORTAMIENTO: OBSERVER: Notificar automaticamente a todos los observadores cuando ocurre
// un evento en el sistema (agregar, eliminar usuarios). Permite un sistema
// de notificaciones desacoplado.

class SistemaNotificaciones {
    constructor() {
        this.observadores = [];
    }

    suscribir(observador) {
        this.observadores.push(observador);
    }

    desuscribir(observador) {
        const indice = this.observadores.indexOf(observador);
        if (indice > -1) {
            this.observadores.splice(indice, 1);
        }
    }

    notificar(evento, datos) {
        this.observadores.forEach(observador => {
            observador.actualizar(evento, datos);
        });
    }
}

class ObservadorConsola {
    actualizar(evento, datos) {
        const fecha = new Date().toLocaleString();
        console.log(`[${fecha}] EVENTO: ${evento}`);
        console.log(`Detalles: ${JSON.stringify(datos, null, 2)}`);
    }
}

class ObservadorContador {
    constructor() {
        this.contadorEventos = 0;
    }

    actualizar(evento, datos) {
        this.contadorEventos++;
        console.log(`Total de eventos registrados: ${this.contadorEventos}`);
    }
}

// MAIN

class AplicacionGestionUsuarios {
    constructor() {
        this.gestor = GestorUsuarios.obtenerInstancia();
        this.notificaciones = new SistemaNotificaciones();

        // Suscribir observadores
        this.notificaciones.suscribir(new ObservadorConsola());
        this.notificaciones.suscribir(new ObservadorContador());
    }

    crearUsuario(nombre, email, tipo = 'usuario') {
        let usuario = new Usuario(nombre, email);

        // Aplicar decorator segun el tipo
        if (tipo === 'administrador') {
            usuario = new RolAdministrador(usuario);
        } else if (tipo === 'editor') {
            usuario = new RolEditor(usuario);
        }

        const usuarioCreado = this.gestor.agregarUsuario(usuario);

        // Notificar a observadores
        this.notificaciones.notificar('USUARIO_CREADO', {
            id: usuarioCreado.id,
            nombre: nombre,
            email: email,
            tipo: tipo
        });

        return usuarioCreado;
    }

    listarUsuarios() {
        console.log('\n LISTA DE USUARIOS ');
        const usuarios = this.gestor.obtenerUsuarios();

        if (usuarios.length === 0) {
            console.log('No hay usuarios registrados.');
        } else {
            usuarios.forEach(u => {
                console.log(`ID: ${u.id} - ${u.obtenerInfo()}`);
                console.log(`Permisos: ${u.obtenerPermisos().join(', ')}`);
            });
        }
    }

    eliminarUsuario(id) {
        const usuario = this.gestor.buscarPorId(id);
        if (usuario) {
            const eliminado = this.gestor.eliminarUsuario(id);
            if (eliminado) {
                this.notificaciones.notificar('USUARIO_ELIMINADO', {
                    id: id,
                    nombre: usuario.nombre
                });
                console.log(`Usuario con ID ${id} eliminado exitosamente.`);
            }
        } else {
            console.log(`Usuario con ID ${id} no encontrado.`);
        }
    }

    mostrarMenu() {
        console.log('\n ');
        console.log('   SISTEMA DE GESTION DE USUARIOS');
        console.log('\n ');
        console.log('1. Crear usuario');
        console.log('2. Crear editor');
        console.log('3. Crear administrador');
        console.log('4. Listar todos los usuarios');
        console.log('5. Eliminar usuario');
        console.log('6. Salir');
        console.log('\n');
    }

    ejecutar() {
        const readline = require('readline');
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const mostrarMenuYProcesar = () => {
            this.mostrarMenu();
            rl.question('Seleccione una opcion: ', (opcion) => {
                console.log('');

                switch (opcion.trim()) {
                    case '1':
                    case '2':
                    case '3':
                        rl.question('Ingrese nombre: ', (nombre) => {
                            rl.question('Ingrese email: ', (email) => {
                                let tipo = 'usuario';
                                if (opcion === '2') tipo = 'editor';
                                if (opcion === '3') tipo = 'administrador';

                                this.crearUsuario(nombre, email, tipo);
                                console.log('\nUsuario creado exitosamente!\n');
                                mostrarMenuYProcesar();
                            });
                        });
                        break;

                    case '4':
                        this.listarUsuarios();
                        mostrarMenuYProcesar();
                        break;

                    case '5':
                        rl.question('Ingrese ID del usuario a eliminar: ', (id) => {
                            this.eliminarUsuario(parseInt(id));
                            mostrarMenuYProcesar();
                        });
                        break;

                    case '6':
                        console.log('Gracias por usar el sistema. Hasta pronto!');
                        rl.close();
                        break;

                    default:
                        console.log('Opcion invalida. Intente nuevamente.');
                        mostrarMenuYProcesar();
                }
            });
        };

        console.log('\n');
        console.log('  SISTEMA DE GESTION');
        console.log('\n');
        mostrarMenuYProcesar();
    }
}


if (typeof require !== 'undefined' && require.main === module) {
    const app = new AplicacionGestionUsuarios();
    app.ejecutar();
}

// Exportar para pruebas si es necesario
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        GestorUsuarios,
        Usuario,
        RolAdministrador,
        RolEditor,
        SistemaNotificaciones,
        AplicacionGestionUsuarios
    };
}