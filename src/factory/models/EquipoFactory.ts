import { IEquipo } from "../interfaces/Equipo";
import { Servidor } from "./Servidor";
import { Notebook } from "./Notebook";
import { Desktop } from "./Desktop";

export class EquipoFactory {
    public crearEquipo(tipo: string, nombre: string, ram: string, procesador: string): IEquipo {
        switch (tipo) {
            case "Notebook":
                return new Notebook(nombre, ram, procesador);
            case "Desktop":
                return new Desktop(nombre, ram, procesador);
            case "Servidor":
                return new Servidor(nombre, ram, procesador);
            default:
                throw new Error(`Tipo de equipo no válido: ${tipo}`);
        }
    }
}