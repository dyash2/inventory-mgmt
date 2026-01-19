export const dispatchOrder = async (req, res) => {
    const { productId, quantityDispatched, customerName } = req.body;

    try {
        const product = await Product.findById(productId);

        if (product.stockQuantity < quantityDispatched) {
            return res.status(400).json({ message: "Insufficient stock for dispatch" });
        }

        // Deduct final stock
        await Product.findByIdAndUpdate(productId, {
            $inc: { stockQuantity: -quantityDispatched }
        });

        // Here you would typically create an 'Invoice' or 'Challan' record
        res.status(200).json({ message: "Dispatch successful. Inventory updated." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};