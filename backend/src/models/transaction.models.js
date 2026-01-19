import mongoose from 'mongoose';

// Phase A: Procurement
const purchaseOrderSchema = new mongoose.Schema({
    item: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    orderedQty: Number,
    receivedQty: Number,
    rejectedQty: Number,
    status: { type: String, enum: ['Pending', 'Received'], default: 'Pending' }
}, { timestamps: true });

// Phase B: Production
const productionOrderSchema = new mongoose.Schema({
    finishedProduct: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantityToProduce: Number,
    status: { type: String, enum: ['Planned', 'WIP', 'Completed'], default: 'Planned' },
    wastageRecorded: [{
        materialId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        qtyScrapped: Number
    }]
}, { timestamps: true });

export const PurchaseOrder = mongoose.model('PurchaseOrder', purchaseOrderSchema);
export const ProductionOrder = mongoose.model('ProductionOrder', productionOrderSchema);