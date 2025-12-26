import mongoose, { models, Schema } from "mongoose";

const ComplaintSchema = new Schema(
    {
        category: { type: String, required: true },
        location: { type: String, required: true },
        description: { type: String, required: true },
        status: {
            type: String,
            enum: ["pending", "in_progress", "resolved"],
            default: "pending",
        },
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    },
    {
        timestamps: true,
    }
);
export default models.Complaint || mongoose.model("Complaint", ComplaintSchema);
