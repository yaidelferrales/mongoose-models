import mongoose from "mongoose";
import { ProjectSchema } from "./project.schema.js";

export const Project = mongoose.model("Project", ProjectSchema);