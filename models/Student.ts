import mongoose, { Schema, Document, Model } from "mongoose";

export interface IStudent extends Document {
    user: mongoose.Types.ObjectId;
    name: string;
    rollNumber: string;
    class: mongoose.Types.ObjectId;
    gender: "male" | "female" | "other";
    dob?: Date;
    guardianName?: string;
    contact?: string;
    address?: string;
    createdAt: Date;
    updatedAt: Date;
}

const StudentSchema: Schema<IStudent> = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },
        name: {
            type: String,
            required: true,
        },
        rollNumber: {
            type: String,
            required: true,
            unique: true,
        },
        class: {
            type: Schema.Types.ObjectId,
            ref: "Class",
            required: true,
        },
        gender: {
            type: String,
            enum: ["male", "female", "other"],
            required: true,
        },
        dob: Date,
        guardianName: String,
        contact: String,
        address: String,
    },
    { timestamps: true }
);

const Student: Model<IStudent> =
    mongoose.models.Student || mongoose.model<IStudent>("Student", StudentSchema);

export default Student;
