import { Schema, Types } from "mongoose";

const ProjectMemberSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true },
    role: { type: String, ref: "Role", required: true }
  },
  { _id: false }
);

export const ProjectSchema = new Schema(
  {
    name: { type: String, required: true },
    teamId: { type: Types.ObjectId, ref: "Team", required: true },
    members: [ProjectMemberSchema],
  },
  { timestamps: true }
);

ProjectSchema.index({ teamId: 1 });
ProjectSchema.index({ "members.userId": 1 });