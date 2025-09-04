import { IEquipo } from "../interfaces/Equipo";

export class Notebook implements IEquipo {
    constructor(
        public nombre: string,
        public ram: string,
        public procesador: string
    ) {}

    detalles(): string {
        return `Tipo: Notebook, Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}`;
    }
}