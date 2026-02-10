import mongoose, { Schema, Document, Model } from "mongoose";

export interface IClass extends Document {
    name: string; // e.g., "Class 10"
    section: string; // e.g., "A"
    classTeacher?: mongoose.Types.ObjectId; // Reference to Teacher
    subjects: string[];
    createdAt: Date;
    updatedAt: Date;
}

const ClassSchema: Schema<IClass> = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        section: {
            type: String,
            required: true,
            trim: true,
            uppercase: true,
        },
        classTeacher: {
            type: Schema.Types.ObjectId,
            ref: "Teacher",
        },
        subjects: {
            type: [String],
            default: [],
        },
    },
    { timestamps: true }
);

// Compound index to ensure Class 10 Section A is unique
ClassSchema.index({ name: 1, section: 1 }, { unique: true });

const Class: Model<IClass> =
    mongoose.models.Class || mongoose.model<IClass>("Class", ClassSchema);

export default Class;
