import mongoose from "mongoose";
import { TeamSchema } from "./team.schema.js";

export const Team = mongoose.model("Team", TeamSchema);