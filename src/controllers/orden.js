import OrdenService from '../services/orden.js'; 


export const obtenerDetalleOrden = async (req, res) => {
   
    const idOrden = req.params.id; 
    
    
    const idUsuario = req.usuario.id; 

    if (!idUsuario) {
        return res.status(401).json({ message: 'Usuario no autenticado.' });
    }

    if (!idUsuario) {
        return res.status(401).json({ message: 'Usuario no autenticado.' });
    }

    try {
       
        const detalleCompleto = await OrdenService.obtenerDetalleOrden(idOrden, idUsuario);
// ...

        if (!detalleCompleto) {
            return res.status(404).json({ message: 'Orden no encontrada o no pertenece a este usuario.' });
        }

        res.status(200).json(detalleCompleto);
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener el detalle de la orden' });
    }
};

export const checkout = async (req, res) => {
    try {
        
        const idUsuario = req.usuario.id; 

       
        const items = await ItemCarrito.findAll({
            where: { idUsuario: idUsuario } 
        })
    if (!items.length)
      return res.status(400).json({ error: 'Carrito vacío' })

    const total = items.reduce((t, i) => t + (i.cantidad * i.precioUnit), 0)

    const orden = await ordenRepo.create({ idUsuario, total })

    for (const item of items) {
      await itemOrdenRepo.create({
        idOrden: orden.id,
        idProducto: item.idProducto,
        cantidad: item.cantidad,
        precioUnit: item.precioUnit
      })
      await item.destroy()
    }

    res.json({ mensaje: 'Orden creada', orden })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error en checkout' })
  }
}


export const listarOrdenes = async (req, res) => {
    
    const idUsuario = req.usuario.id; 

    try {
        
        const ordenes = await ordenRepo.findAll({
            where: { idUsuario: idUsuario } 
        });
        return res.status(200).json(ordenes ?? []);
    } catch (error) {
        console.error('Error al listar ordenes:', error);
        return res.status(500).json({ message: 'Error al listar ordenes' });
    }
}