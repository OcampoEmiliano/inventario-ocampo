import { IObserver } from "../interfaces/Observer";
import { Equipo } from "./Equipo";

export class Soporte implements IObserver {
    // Este método es llamado por el Sujeto para notificar
    actualizar(equipo: Equipo): void {
        console.log(`Soporte notificado: El equipo "${equipo.nombre}" ha cambiado su estado a '${equipo.estado}'.`);
    }
}