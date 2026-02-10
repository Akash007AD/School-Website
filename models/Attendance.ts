import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAttendance extends Document {
    student: mongoose.Types.ObjectId;
    class: mongoose.Types.ObjectId;
    date: Date;
    status: "present" | "absent" | "late" | "excused";
    createdAt: Date;
    updatedAt: Date;
}

const AttendanceSchema: Schema<IAttendance> = new Schema(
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
        date: {
            type: Date,
            required: true,
        },
        status: {
            type: String,
            enum: ["present", "absent", "late", "excused"],
            required: true,
        },
    },
    { timestamps: true }
);

// Ensure one attendance record per student per day
AttendanceSchema.index({ student: 1, date: 1 }, { unique: true });

const Attendance: Model<IAttendance> =
    mongoose.models.Attendance ||
    mongoose.model<IAttendance>("Attendance", AttendanceSchema);

export default Attendance;
