import mongoose, { Schema, Document } from "mongoose";

export interface ICourse extends Document {
  code: string;
  title: string;
  description: string;
  lecturer: string;
  lecturerEmail: string;
  department: string;
  credits: number;
  semester: string;
  year: number;
  enrolledStudents: string[]; // Array of user IDs
  materials: Array<{
    id: string;
    title: string;
    type: "pdf" | "video" | "document" | "link";
    url: string;
    uploadedAt: Date;
  }>;
  announcements: string[]; // Array of announcement IDs
  assignments: string[]; // Array of assignment IDs
  maxStudents: number;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const courseSchema = new Schema<ICourse>(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    lecturer: {
      type: String,
      required: true,
      trim: true,
    },
    lecturerEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    department: {
      type: String,
      required: true,
    },
    credits: {
      type: Number,
      required: true,
      default: 3,
    },
    semester: {
      type: String,
      enum: ["Fall", "Spring", "Summer"],
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    enrolledStudents: [
      {
        type: String,
      },
    ],
    materials: [
      {
        id: String,
        title: String,
        type: {
          type: String,
          enum: ["pdf", "video", "document", "link"],
        },
        url: String,
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    announcements: [String],
    assignments: [String],
    maxStudents: {
      type: Number,
      default: 100,
    },
    imageUrl: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ICourse>("Course", courseSchema);
