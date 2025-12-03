import RepositoryBase from './RepositoryBase.js';
import Orden from '../models/orden.js'; 

class OrdenRepository extends RepositoryBase {
    constructor() { 
        super(Orden); 
    }

    async deleteOrder(orderId) {
        try {
            const deletedRows = await this.remove(orderId); 
            return deletedRows;
        } catch (error) {
            throw error; 
        }
    }
}

export default OrdenRepository;