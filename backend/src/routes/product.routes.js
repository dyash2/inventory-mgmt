import express from 'express';
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from '../controllers/product.controller.js';
import { processGRN } from '../controllers/procurement.controller.js';
import { completeProduction } from '../controllers/production.controller.js';

const router = express.Router();

router.post('/', createProduct);
router.get('/', getProducts);
router.get('/:id', getProductById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

router.post('/procurement/grn',processGRN);
router.post('/production/complete', completeProduction);


export default router;
