import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITeacher extends Document {
    user: mongoose.Types.ObjectId;
    name: string;
    subject: string;
    qualification?: string;
    contact?: string;
    createdAt: Date;
    updatedAt: Date;
}

const TeacherSchema: Schema<ITeacher> = new Schema(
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
        subject: {
            type: String,
            required: true,
        },
        qualification: String,
        contact: String,
    },
    { timestamps: true }
);

const Teacher: Model<ITeacher> =
    mongoose.models.Teacher || mongoose.model<ITeacher>("Teacher", TeacherSchema);

export default Teacher;
