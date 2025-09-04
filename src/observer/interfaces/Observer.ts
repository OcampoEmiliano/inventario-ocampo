import { Equipo } from "../models/Equipo";
export interface IObserver {
    actualizar(equipo: Equipo): void;
}

