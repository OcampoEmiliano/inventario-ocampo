import { Inventario } from "./singleton/models/Inventario";

const inventario1 = Inventario.obtenerInstancia();

const inventario2 = Inventario.obtenerInstancia();

console.log(inventario1 === inventario2);

inventario1.agregarEquipo("Notebook HP", "Portátil", "disponible");
inventario1.agregarEquipo("Monitor Dell", "Periférico", "en reparación");

console.log(inventario1.listarEquipos());

/* Salida:
[
  { nombre: "Notebook HP", tipo: "Portátil", estado: "disponible" },
  { nombre: "Monitor Dell", tipo: "Periférico", estado: "en reparación" }
]
*/

console.log(inventario2.listarEquipos());

/* Salida:
[
  { nombre: "Notebook HP", tipo: "Portátil", estado: "disponible" },
  { nombre: "Monitor Dell", tipo: "Periférico", estado: "en reparación" }
]
*/
import { EquipoFactory } from "./factory/models/EquipoFactory";

const factory = new EquipoFactory();

// La fábrica crea los objetos sin que el cliente necesite saber los detalles de su instanciación
const miNotebook = factory.crearEquipo("Notebook", "Dell XPS", "16GB", "i7");
const miDesktop = factory.crearEquipo("Desktop", "HP Pavilion", "32GB", "Ryzen 5");

console.log(miNotebook.detalles());
// Salida: Tipo: Notebook, Nombre: Dell XPS, RAM: 16GB, Procesador: i7

console.log(miDesktop.detalles());
// Salida: Tipo: Desktop, Nombre: HP Pavilion, RAM: 32GB, Procesador: Ryzen 5

import { Equipo } from "./observer/models/Equipo";
import { Soporte } from "./observer/models/Soporte";

const soporte = new Soporte();
const equipo = new Equipo("Notebook HP", "Portátil", "disponible");

equipo.agregarObservador(soporte);

equipo.cambiarEstado("en reparación");
// Salida en consola:
// El observador ha sido agregado a Notebook HP.
// El estado de Notebook HP ha cambiado de 'disponible' a 'en reparación'.
// Soporte notificado: El equipo "Notebook HP" ha cambiado su estado a 'en reparación'.

equipo.cambiarEstado("disponible");
// Salida en consola:
// El estado de Notebook HP ha cambiado de 'en reparación' a 'disponible'.
// Soporte notificado: El equipo "Notebook HP" ha cambiado su estado a 'disponible'.

equipo.cambiarEstado("disponible");
// No se muestra nada en la consola

import { InventarioViejo } from "./adaptador/models/InventarioViejo";
import { AdaptadorInventario } from "./adaptador/models/AdaptadorInventario";

const inventarioViejo = new InventarioViejo();

const adaptador = new AdaptadorInventario(inventarioViejo);

adaptador.agregarEquipo("Servidor Dell", "Servidor", "disponible");

console.log(adaptador.listarEquipos());
/* Salida:
[ { nombre: 'Servidor Dell', tipo: 'Servidor', estado: 'disponible' } ]
*/