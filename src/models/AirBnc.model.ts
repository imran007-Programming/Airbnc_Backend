import { Schema, model, Document } from "mongoose";
import { IProperty } from "../types/PropertyInterface";



const propertySchema = new Schema<IProperty>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    images: { type: [String], default: [] },
    location: { type: String, required: true },
    address: { type: String },
    type: {
      type: String,
      enum: ["apartment", "house", "villa", "hotel", "room","condo"],
      required: true,
    },
    price: { type: Number, required: true },
    bedrooms: { type: Number, default: 1 },
    bathrooms: { type: Number, default: 1 },
    guests: { type: Number, default: 1 },
    amenities: { type: [String], default: [] },
    availableFrom: { type: Date, required: true },
    availableTo: { type: Date, required: true },
  },
  { timestamps: true }
);

const Property = model<IProperty>("Property", propertySchema);

export default Property;
