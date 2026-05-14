import { Router } from "express";
import * as assignmentController from "../controllers/assignmentController";

const router = Router();

// Get all assignments
router.get("/", assignmentController.getAllAssignments);

// Get assignments for a course
router.get("/course/:courseId", assignmentController.getCourseAssignments);

// Get single assignment
router.get("/:assignmentId", assignmentController.getAssignmentById);

// Create assignment
router.post("/", assignmentController.createAssignment);

// Update assignment
router.put("/:assignmentId", assignmentController.updateAssignment);

// Delete assignment
router.delete("/:assignmentId", assignmentController.deleteAssignment);

// Submit assignment
router.post("/:assignmentId/submit", assignmentController.submitAssignment);

// Grade submission
router.post("/:assignmentId/grade", assignmentController.gradeSubmission);

// Get student submissions
router.get("/student/:studentId", assignmentController.getStudentSubmissions);

export default router;
