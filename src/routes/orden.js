import express from 'express';

import authMiddleware from '../middleware/auth.js'; 
import { obtenerDetalleOrden , checkout , listarOrdenes } from '../controllers/orden.js';


const router = express.Router();

router.get('/', authMiddleware, listarOrdenes);

router.get('/:id', authMiddleware, obtenerDetalleOrden);

router.post('/checkout', authMiddleware, checkout)

export default router;