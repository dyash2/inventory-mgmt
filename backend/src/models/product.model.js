import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ['Raw', 'Finished'], required: true },
    unit: { type: String, default: 'pcs' },
    stockQuantity: { type: Number, default: 0 },
    rejectedStock: { type: Number, default: 0 },
    bom: [
      {
        materialId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        quantityNeeded: Number
      }
    ],
    // Phase C : Packaging 
    packagingRatio: { type: Number, default: 1 }, // e.g., 50 (50 brooms per 1 carton)
    isPackaged: { type: Boolean, default: false } // To distinguish between loose and boxed goods
  },
  { timestamps: true }
);


export const Product = mongoose.model('Product', productSchema);
