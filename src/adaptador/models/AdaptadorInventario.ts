import { INuevoInventario } from "../interfaces/INuevoInventario";
import { InventarioViejo } from "./InventarioViejo";

export class AdaptadorInventario implements INuevoInventario {
    private inventarioViejo: InventarioViejo;

    constructor(inventarioViejo: InventarioViejo) {
       
        this.inventarioViejo = inventarioViejo;
    }

    public agregarEquipo(nombre: string, tipo: string, estado: string): void {
        
        const itemViejo = {
            nombre,
            tipo,
            estado
        };
        this.inventarioViejo.agregarItem(itemViejo);
    }

    public listarEquipos(): any[] {
        return this.inventarioViejo.obtenerItems();
    }
}