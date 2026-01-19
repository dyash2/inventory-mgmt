import { Product } from '../models/ProductModel.js';

export const packItems = async (req, res) => {
    const { looseProductId, packagedProductId, quantityToPack, packagingMaterialId } = req.body;

    try {
        const looseProduct = await Product.findById(looseProductId);
        const packagedProduct = await Product.findById(packagedProductId);

        // Total loose items needed = 10 Cartons * 50 Ratio = 500 Brooms
        const totalItemsNeeded = quantityToPack * packagedProduct.packagingRatio;

        // 1. Check if we have enough loose stock
        if (looseProduct.stockQuantity < totalItemsNeeded) {
            return res.status(400).json({ message: "Not enough loose items to pack!" });
        }

        // 2. Perform the Swap
        // Decrease loose stock
        await Product.findByIdAndUpdate(looseProductId, {
            $inc: { stockQuantity: -totalItemsNeeded }
        });

        // Decrease packaging materials (1 box per carton)
        if (packagingMaterialId) {
            await Product.findByIdAndUpdate(packagingMaterialId, {
                $inc: { stockQuantity: -quantityToPack }
            });
        }

        // Increase packaged stock
        await Product.findByIdAndUpdate(packagedProductId, {
            $inc: { stockQuantity: quantityToPack }
        });

        res.status(200).json({
            message: `Successfully packed ${quantityToPack} units of ${packagedProduct.name}`
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};