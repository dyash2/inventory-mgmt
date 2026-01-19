import { Product } from '../models/ProductModel.js';
import { PurchaseOrder } from '../models/TransactionModels.js';

// GRN (Goods Received Note)
export const processGRN = async (req, res) => {
  const { poId, receivedQty, rejectedQty } = req.body;
  
  try {
    const po = await PurchaseOrder.findById(poId);
    if (!po) return res.status(404).json({ message: "PO Not Found" });

    const goodStock = receivedQty - rejectedQty;

    // Update Product Stock
    await Product.findByIdAndUpdate(po.item, {
      $inc: { stockQuantity: goodStock, rejectedStock: rejectedQty }
    });

    po.receivedQty = receivedQty;
    po.rejectedQty = rejectedQty;
    po.status = 'Received';
    await po.save();

    res.status(200).json({ message: "Stock Updated via GRN", goodStock, rejectedQty });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};