import {ISubject} from "../interfaces/Subject.ts";
import { IObserver } from "../interfaces/Observer";

export class Equipo implements ISubject {
    // Array de observadores que serán notificados
    private observadores: IObserver[] = [];
    
    constructor(
        public nombre: string,
        public tipo: string,
        private _estado: string
    ) {}

    // Getter para acceder al estado actual
    get estado(): string {
        return this._estado;
    }

    // Método para agregar un observador
    agregarObservador(o: IObserver): void {
        this.observadores.push(o);
        console.log(`El observador ha sido agregado a ${this.nombre}.`);
    }

    // Método para eliminar un observador
    eliminarObservador(o: IObserver): void {
        const index = this.observadores.indexOf(o);
        if (index > -1) {
            this.observadores.splice(index, 1);
            console.log(`El observador ha sido eliminado de ${this.nombre}.`);
        }
    }

    // Método para notificar a todos los observadores
    notificarObservadores(): void {
        for (const observador of this.observadores) {
            observador.actualizar(this);
        }
    }

    // Método que cambia el estado y dispara la notificación
    cambiarEstado(nuevoEstado: string): void {
        if (this._estado !== nuevoEstado) {
            console.log(`El estado de ${this.nombre} ha cambiado de '${this._estado}' a '${nuevoEstado}'.`);
            this._estado = nuevoEstado;
            // Notificamos a los observadores cuando el estado cambia
            this.notificarObservadores();
        }
    }
}
