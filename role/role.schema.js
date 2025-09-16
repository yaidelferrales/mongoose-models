import { Schema } from "mongoose";

export const RoleSchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    scope: { 
      type: String, 
      enum: ["global", "team", "project"], 
      required: true 
    },
    permissions: [{ type: String, required: true }]
  },
  { timestamps: true }
);