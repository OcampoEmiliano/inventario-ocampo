
export interface Equipo {
    nombre: string;
    tipo: string;
    estado: "disponible" | "asignado a un alumno" | "en reparación" | "retirado"; // Uso de un tipo de unión para estados predefinidos.
}