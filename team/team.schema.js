import { Schema, Types } from "mongoose";

const TeamMemberSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true },
    role: { type: String, ref: "Role", required: true }
  },
  { _id: false }
);

export const TeamSchema = new Schema(
  {
    name: { type: String, required: true },
    parentTeamId: { type: Types.ObjectId, ref: "Team", default: null },
    fullPath: { type: String, required: true },
    pathIds: [{ type: Types.ObjectId, ref: "Team" }],
    members: [TeamMemberSchema],
  },
  { timestamps: true }
);

TeamSchema.index({ pathIds: 1 });
TeamSchema.index({ "members.userId": 1 });