import { IObserver } from "./Observer";

export interface ISubject {
    agregarObservador(o: IObserver): void;
    eliminarObservador(o: IObserver): void;
    notificarObservadores(): void;
}