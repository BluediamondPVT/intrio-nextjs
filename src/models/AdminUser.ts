import { model, models, Schema, type InferSchemaType } from "mongoose";

const AdminUserSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin"], default: "admin" },
  },
  {
    timestamps: true,
  }
);

export type AdminUserDocument = InferSchemaType<typeof AdminUserSchema>;

export const AdminUserModel =
  models.AdminUser || model("AdminUser", AdminUserSchema);
