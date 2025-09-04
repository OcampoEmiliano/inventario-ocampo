import { IEquipo } from "../interfaces/Equipo";

export class Servidor implements IEquipo {
    constructor(
        public nombre: string,
        public ram: string,
        public procesador: string
    ) {}

    detalles(): string {
        return `Tipo: Servidor, Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}`;
    }
}