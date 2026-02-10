import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISubjectMark {
    subject: string;
    marks: number;
    total: number;
}

export interface IResult extends Document {
    student: mongoose.Types.ObjectId;
    class: mongoose.Types.ObjectId;
    examType: string; // "Midterm", "Final"
    subjects: ISubjectMark[];
    totalMarks: number;
    percentage: number;
    date: Date;
    createdAt: Date;
    updatedAt: Date;
}

const ResultSchema: Schema<IResult> = new Schema(
    {
        student: {
            type: Schema.Types.ObjectId,
            ref: "Student",
            required: true,
        },
        class: {
            type: Schema.Types.ObjectId,
            ref: "Class",
            required: true,
        },
        examType: {
            type: String,
            required: true,
        },
        subjects: [
            {
                subject: { type: String, required: true },
                marks: { type: Number, required: true },
                total: { type: Number, required: true },
            },
        ],
        totalMarks: Number,
        percentage: Number,
        date: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true }
);

const Result: Model<IResult> =
    mongoose.models.Result || mongoose.model<IResult>("Result", ResultSchema);

export default Result;
