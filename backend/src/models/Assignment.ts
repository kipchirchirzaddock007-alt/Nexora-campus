import mongoose, { Schema, Document } from "mongoose";

export interface IAssignment extends Document {
  title: string;
  description: string;
  courseId: string;
  assignmentType: "individual" | "group";
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
  submissions: Array<{
    studentId: string;
    submittedAt: Date;
    fileUrl: string;
    grade?: number;
    feedback?: string;
    status: "submitted" | "pending" | "graded";
  }>;
  points: number;
  rubric?: string;
  attachments: Array<{
    id: string;
    filename: string;
    url: string;
  }>;
}

const assignmentSchema = new Schema<IAssignment>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    courseId: {
      type: String,
      required: true,
    },
    assignmentType: {
      type: String,
      enum: ["individual", "group"],
      default: "individual",
    },
    dueDate: {
      type: Date,
      required: true,
    },
    submissions: [
      {
        studentId: String,
        submittedAt: Date,
        fileUrl: String,
        grade: Number,
        feedback: String,
        status: {
          type: String,
          enum: ["submitted", "pending", "graded"],
          default: "pending",
        },
      },
    ],
    points: {
      type: Number,
      default: 100,
    },
    rubric: String,
    attachments: [
      {
        id: String,
        filename: String,
        url: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IAssignment>("Assignment", assignmentSchema);
