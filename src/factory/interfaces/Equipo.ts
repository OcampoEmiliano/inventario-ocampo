// 1. Define una interfaz común para todos los equipos (Product)
export interface IEquipo {
    nombre: string;
    ram: string;
    procesador: string;
    detalles(): string;
}