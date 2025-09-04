export class InventarioViejo {
    private items: any[] = [];

    public agregarItem(item: any): void {
        this.items.push(item);
    }

    public obtenerItems(): any[] {
        return this.items;
    }
}