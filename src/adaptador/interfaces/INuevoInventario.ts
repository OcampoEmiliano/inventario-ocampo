export interface INuevoInventario {
    agregarEquipo(nombre: string, tipo: string, estado: string): void;
    listarEquipos(): any[];
}


