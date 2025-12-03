
import OrdenRepository from '../repositories/ordenRepository.js'; 
import ItemOrdenRepository from '../repositories/itemOrdenRepository.js';
import ItemCarrito from '../models/itemCarrito.js';

const ordenRepo = new OrdenRepository();
const itemOrdenRepo = new ItemOrdenRepository();


const OrdenService = {
    
    
    obtenerDetalleOrden: async (id) => {
      
        const orden = await ordenRepo.findOne(id); 

        if (!orden) {
            return null; 
        }


        const items = await itemOrdenRepo.findAll({ 
            where: { idOrden: id } 
        });

  
        return {
            infoOrden: orden,
            productos: items
        };
    },

    checkout: async ({ idUsuario, items }) => { 
       
        const itemsCarrito = await ItemCarrito.findAll({ where: { idUsuario } });
        if (!itemsCarrito.length)
            throw new Error('Carrito vacío');

        const total = itemsCarrito.reduce((t, i) => t + (i.cantidad * i.precioUnit), 0)

        const orden = await ordenRepo.create({ idUsuario, total })

        for (const item of itemsCarrito) {
            await itemOrdenRepo.create({
                idOrden: orden.id,
                idProducto: item.idProducto,
                cantidad: item.cantidad,
                precioUnit: item.precioUnit
            })
            await item.destroy()
        }
        
        return { mensaje: 'Orden creada', orden }
    },


    listarOrdenes: async () => {
       
        const ordenes = await ordenRepo.findAll();
        return ordenes;
    }
};

export default OrdenService;