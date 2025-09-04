import { IEquipo } from "../interfaces/Equipo";

export class Desktop implements IEquipo {
    constructor(
        public nombre: string,
        public ram: string,
        public procesador: string
    ) {}

    detalles(): string {
        return `Tipo: Desktop, Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}`;
    }
}


