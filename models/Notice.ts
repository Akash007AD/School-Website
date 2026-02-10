import mongoose, { Schema, Document, Model } from "mongoose";

export interface INotice extends Document {
    title: string;
    content: string;
    postedBy: mongoose.Types.ObjectId; // User (Admin/Teacher)
    audience: "all" | "teachers" | "students";
    date: Date;
    attachmentUrl?: string; // Cloudinary URL
    createdAt: Date;
    updatedAt: Date;
}

const NoticeSchema: Schema<INotice> = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        content: {
            type: String,
            required: true,
        },
        postedBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        audience: {
            type: String,
            enum: ["all", "teachers", "students"],
            default: "all",
        },
        date: {
            type: Date,
            default: Date.now,
        },
        attachmentUrl: String,
    },
    { timestamps: true }
);

const Notice: Model<INotice> =
    mongoose.models.Notice || mongoose.model<INotice>("Notice", NoticeSchema);

export default Notice;
