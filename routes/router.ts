import { Router, Request, Response } from 'express';
import Server from '../classes/server';

const router = Router();

// Ruta para notificar nueva comanda/orden
router.post('/comandas', (req: Request, res: Response) => {
    const data = req.body;
    const server = Server.instance;
    
    console.log('Nueva comanda recibida:', data);
    
    // Emitir a todos los clientes conectados
    server.io.emit('comanda', data);
    
    res.json({ 
        success: true, 
        message: 'Comanda emitida correctamente' 
    });
});

// Ruta para actualizar gráficas en tiempo real
router.post('/graficas', (req: Request, res: Response) => {
    const data = req.body;
    const server = Server.instance;
    
    console.log('Actualización de gráficas:', data);
    
    server.io.emit('grafica', data);
    
    res.json({ 
        success: true, 
        message: 'Gráfica actualizada' 
    });
});

// Ruta para notificaciones de usuarios
router.post('/usuarios', (req: Request, res: Response) => {
    const data = req.body;
    const server = Server.instance;
    
    console.log('Actualización de usuario:', data);
    
    server.io.emit('usuario', data);
    
    res.json({ 
        success: true, 
        message: 'Usuario actualizado' 
    });
});

// Ruta para actualización de status de orden
router.post('/status-orden', (req: Request, res: Response) => {
    const data = req.body;
    const server = Server.instance;
    
    console.log('Cambio de status:', data);
    
    server.io.emit('status-orden', data);
    
    res.json({ 
        success: true, 
        message: 'Status actualizado' 
    });
});

export default router;