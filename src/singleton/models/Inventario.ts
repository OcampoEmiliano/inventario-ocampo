import { Equipo } from "../interfaces/Equipo"; 

export class Inventario {
    // La instancia estática que contendrá la única instancia de la clase.
    private static instancia: Inventario;
    
    private equipos: Equipo[] = [];

    // El constructor es privado para evitar que la clase sea instanciada directamente desde fuera.
    private constructor() {}

    // El método estático para obtener la única instancia de la clase.
    public static obtenerInstancia(): Inventario {
        if (!Inventario.instancia) {
            Inventario.instancia = new Inventario();
        }
        return Inventario.instancia;
    }

    // Método para agregar un nuevo equipo.
    public agregarEquipo(nombre: string, tipo: string, estado: "disponible" | "en reparación" | "retirado"): void {
        const equipo: Equipo = {
            nombre,
            tipo,
            estado
        };
        this.equipos.push(equipo);
    }

    // Método para devolver la lista completa de equipos.
    public listarEquipos(): Equipo[] {
        return this.equipos;
    }
}
