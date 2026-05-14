import { Router } from "express";
import * as courseController from "../controllers/courseController";

const router = Router();

// Get all courses
router.get("/", courseController.getAllCourses);

// Get single course
router.get("/:courseId", courseController.getCourseById);

// Create course (admin/lecturer)
router.post("/", courseController.createCourse);

// Update course
router.put("/:courseId", courseController.updateCourse);

// Delete course
router.delete("/:courseId", courseController.deleteCourse);

// Enroll in course
router.post("/:courseId/enroll", courseController.enrollInCourse);

// Get student's courses
router.get("/student/:studentId", courseController.getStudentCourses);

// Upload material
router.post("/:courseId/materials", courseController.uploadMaterial);

export default router;
