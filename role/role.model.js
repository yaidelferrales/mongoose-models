import mongoose from "mongoose";
import { RoleSchema } from "./role.schema.js";

export const Role = mongoose.model("Role", RoleSchema);