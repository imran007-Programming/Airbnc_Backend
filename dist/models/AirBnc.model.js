"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const propertySchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    images: { type: [String], default: [] },
    location: { type: String, required: true },
    address: { type: String },
    type: {
        type: String,
        enum: ["apartment", "house", "villa", "hotel", "room", "condo"],
        required: true,
    },
    price: { type: Number, required: true },
    bedrooms: { type: Number, default: 1 },
    bathrooms: { type: Number, default: 1 },
    guests: { type: Number, default: 1 },
    amenities: { type: [String], default: [] },
    availableFrom: { type: Date, required: true },
    availableTo: { type: Date, required: true },
}, { timestamps: true });
const Property = (0, mongoose_1.model)("Property", propertySchema);
exports.default = Property;
