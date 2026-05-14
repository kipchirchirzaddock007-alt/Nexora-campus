import { Request, Response } from "express";
import Assignment from "../models/Assignment";

// Get all assignments
export const getAllAssignments = async (req: Request, res: Response) => {
  try {
    let assignments = await Assignment.find().sort({ dueDate: 1 });

    // If no assignments exist, seed sample data into the database
    if (assignments.length === 0) {
      const sampleAssignments = [
        {
          title: "Database Systems Report",
          description: "Create a comprehensive database design report",
          courseId: "CS201",
          dueDate: new Date(),
          status: "pending" as const,
          points: 100,
          submissions: [],
          attachments: [],
        },
        {
          title: "Group Project Brief",
          description: "Prepare project proposal",
          courseId: "CS301",
          dueDate: new Date(Date.now() + 86400000),
          status: "pending" as const,
          points: 80,
          submissions: [],
          attachments: [],
        },
      ];
      assignments = await Assignment.insertMany(sampleAssignments);
    }

    res.status(200).json(assignments);
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get assignments for a course
export const getCourseAssignments = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const assignments = await Assignment.find({ courseId }).sort({ dueDate: 1 });

    res.status(200).json({ success: true, assignments });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get single assignment
export const getAssignmentById = async (req: Request, res: Response) => {
  try {
    const { assignmentId } = req.params;
    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
      return res.status(404).json({ success: false, error: "Assignment not found" });
    }

    res.status(200).json({ success: true, assignment });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create assignment
export const createAssignment = async (req: Request, res: Response) => {
  try {
    const { title, description, courseId, dueDate, points, assignmentType } = req.body;

    if (!title || !description || !courseId || !dueDate) {
      return res
        .status(400)
        .json({ success: false, error: "Missing required fields" });
    }

    const newAssignment = new Assignment({
      title,
      description,
      courseId,
      dueDate: new Date(dueDate),
      points: points || 100,
      assignmentType: assignmentType || "individual",
      submissions: [],
      attachments: [],
    });

    await newAssignment.save();
    res.status(201).json({ success: true, assignment: newAssignment });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Submit assignment
export const submitAssignment = async (req: Request, res: Response) => {
  try {
    const { assignmentId } = req.params;
    const { studentId, fileUrl } = req.body;

    if (!studentId || !fileUrl) {
      return res
        .status(400)
        .json({ success: false, error: "Missing required fields" });
    }

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ success: false, error: "Assignment not found" });
    }

    const existingSubmission = assignment.submissions.find(
      (s) => s.studentId === studentId
    );

    if (existingSubmission) {
      existingSubmission.submittedAt = new Date();
      existingSubmission.fileUrl = fileUrl;
      existingSubmission.status = "submitted";
    } else {
      assignment.submissions.push({
        studentId,
        submittedAt: new Date(),
        fileUrl,
        status: "submitted",
      });
    }

    await assignment.save();
    res.status(200).json({ success: true, assignment });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Grade assignment
export const gradeSubmission = async (req: Request, res: Response) => {
  try {
    const { assignmentId } = req.params;
    const { studentId, grade, feedback } = req.body;

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ success: false, error: "Assignment not found" });
    }

    const submission = assignment.submissions.find(
      (s) => s.studentId === studentId
    );
    if (!submission) {
      return res.status(404).json({ success: false, error: "Submission not found" });
    }

    submission.grade = grade;
    submission.feedback = feedback;
    submission.status = "graded";

    await assignment.save();
    res.status(200).json({ success: true, submission });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get student's submissions
export const getStudentSubmissions = async (req: Request, res: Response) => {
  try {
    const { studentId } = req.params;

    const assignments = await Assignment.find({
      "submissions.studentId": studentId,
    });

    const submissions = assignments.map((assignment) => ({
      assignmentId: assignment._id,
      title: assignment.title,
      courseId: assignment.courseId,
      dueDate: assignment.dueDate,
      points: assignment.points,
      submission: assignment.submissions.find((s) => s.studentId === studentId),
    }));

    res.status(200).json({ success: true, submissions });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update assignment
export const updateAssignment = async (req: Request, res: Response) => {
  try {
    const { assignmentId } = req.params;
    const updates = req.body;

    const assignment = await Assignment.findByIdAndUpdate(assignmentId, updates, {
      new: true,
    });

    if (!assignment) {
      return res.status(404).json({ success: false, error: "Assignment not found" });
    }

    res.status(200).json({ success: true, assignment });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete assignment
export const deleteAssignment = async (req: Request, res: Response) => {
  try {
    const { assignmentId } = req.params;

    const assignment = await Assignment.findByIdAndDelete(assignmentId);
    if (!assignment) {
      return res.status(404).json({ success: false, error: "Assignment not found" });
    }

    res.status(200).json({ success: true, message: "Assignment deleted" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
