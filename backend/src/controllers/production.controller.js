import { Product } from '../models/ProductModel.js';
import { ProductionOrder } from '../models/TransactionModels.js';

export const completeProduction = async (req, res) => {
    const { productionId, actualProducedQty, waste } = req.body;
    // waste: [{ materialId: '...', qtyScrapped: 5 }]

    try {
        const order = await ProductionOrder.findById(productionId).populate('finishedProduct');
        const product = await Product.findById(order.finishedProduct._id).populate('bom.materialId');

        // 1. Check if enough Raw Materials exist
        for (let item of product.bom) {
            const required = item.quantityNeeded * actualProducedQty;
            const material = await Product.findById(item.materialId);
            if (material.stockQuantity < required) {
                return res.status(400).json({ message: `Insufficient stock for ${material.name}` });
            }
        }

        // 2. The Magic: Deduct Raw Materials
        const deductionPromises = product.bom.map(item => {
            const totalDeduction = item.quantityNeeded * actualProducedQty;
            return Product.findByIdAndUpdate(item.materialId, {
                $inc: { stockQuantity: -totalDeduction }
            });
        });
        await Promise.all(deductionPromises);

        // 3. Increase Finished Good Stock
        await Product.findByIdAndUpdate(order.finishedProduct._id, {
            $inc: { stockQuantity: actualProducedQty }
        });

        // 4. Update Order Status
        order.status = 'Completed';
        order.wastageRecorded = waste;
        await order.save();

        res.status(200).json({ message: "Production Complete. Inventory Synced." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// controllers/productController.js
export const adjustStock = async (req, res) => {
    const { productId, adjustmentQty, reason } = req.body; // adjustmentQty can be negative (loss) or positive (found)
    try {
        await Product.findByIdAndUpdate(productId, { $inc: { stockQuantity: adjustmentQty } });
        res.status(200).json({ message: `Stock adjusted: ${reason}` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};