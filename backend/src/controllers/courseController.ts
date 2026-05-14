import { Request, Response } from "express";
import Course from "../models/Course";

// Get all courses
export const getAllCourses = async (req: Request, res: Response) => {
  try {
    let courses = await Course.find().select(
      "-materials -announcements -assignments"
    );

    // If no courses exist, seed sample data into the database
    if (courses.length === 0) {
      const sampleCourses = [
        {
          code: "CS201",
          title: "Database Systems",
          lecturer: "Dr. Ada Okafor",
          lecturerEmail: "ada.okafor@campus.edu",
          description: "Learn database design, SQL, and modern data management techniques.",
          department: "Computer Science",
          credits: 3,
          semester: "Fall",
          year: 2026,
          enrolledStudents: [],
          materials: [],
          assignments: [],
          announcements: [],
          maxStudents: 50,
        },
        {
          code: "CS301",
          title: "Artificial Intelligence & Machine Learning",
          lecturer: "Prof. James Chen",
          lecturerEmail: "james.chen@campus.edu",
          description: "Explore AI fundamentals, neural networks, and practical ML applications.",
          department: "Computer Engineering",
          credits: 3,
          semester: "Fall",
          year: 2026,
          enrolledStudents: [],
          materials: [],
          assignments: [],
          announcements: [],
          maxStudents: 45,
        },
        {
          code: "CS205",
          title: "Web Development",
          lecturer: "Ms. Sarah Johnson",
          lecturerEmail: "sarah.johnson@campus.edu",
          description: "Full-stack web development with React, Node.js, and modern frameworks.",
          department: "Information Technology",
          credits: 3,
          semester: "Fall",
          year: 2026,
          enrolledStudents: [],
          materials: [],
          assignments: [],
          announcements: [],
          maxStudents: 60,
        },
      ];
      courses = await Course.insertMany(sampleCourses);
    }

    res.status(200).json(courses);
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get single course with details
export const getCourseById = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ success: false, error: "Course not found" });
    }

    res.status(200).json({ success: true, course });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create course (admin/lecturer only)
export const createCourse = async (req: Request, res: Response) => {
  try {
    const { code, title, description, lecturer, lecturerEmail, department, credits, semester, year } = req.body;

    // Validation
    if (!code || !title || !description || !lecturer) {
      return res
        .status(400)
        .json({ success: false, error: "Missing required fields" });
    }

    const newCourse = new Course({
      code,
      title,
      description,
      lecturer,
      lecturerEmail,
      department,
      credits,
      semester,
      year,
      enrolledStudents: [],
      materials: [],
      announcements: [],
      assignments: [],
    });

    await newCourse.save();
    res.status(201).json({ success: true, course: newCourse });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Enroll student in course
export const enrollInCourse = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const { studentId } = req.body;

    if (!studentId) {
      return res
        .status(400)
        .json({ success: false, error: "Student ID required" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, error: "Course not found" });
    }

    if (course.enrolledStudents.includes(studentId)) {
      return res
        .status(400)
        .json({ success: false, error: "Already enrolled in this course" });
    }

    if (course.enrolledStudents.length >= course.maxStudents) {
      return res.status(400).json({ success: false, error: "Course is full" });
    }

    course.enrolledStudents.push(studentId);
    await course.save();

    res.status(200).json({ success: true, message: "Enrolled successfully", course });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get student's enrolled courses
export const getStudentCourses = async (req: Request, res: Response) => {
  try {
    const { studentId } = req.params;

    const courses = await Course.find({
      enrolledStudents: studentId,
    }).select("-materials -announcements -assignments");

    res.status(200).json({ success: true, courses });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Upload course material
export const uploadMaterial = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const { title, type, url } = req.body;

    if (!title || !type || !url) {
      return res
        .status(400)
        .json({ success: false, error: "Missing required fields" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, error: "Course not found" });
    }

    const material = {
      id: Date.now().toString(),
      title,
      type: type as "pdf" | "video" | "document" | "link",
      url,
      uploadedAt: new Date(),
    };

    course.materials.push(material);
    await course.save();

    res.status(201).json({ success: true, material });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update course
export const updateCourse = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const updates = req.body;

    const course = await Course.findByIdAndUpdate(courseId, updates, {
      new: true,
    });

    if (!course) {
      return res.status(404).json({ success: false, error: "Course not found" });
    }

    res.status(200).json({ success: true, course });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete course
export const deleteCourse = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findByIdAndDelete(courseId);
    if (!course) {
      return res.status(404).json({ success: false, error: "Course not found" });
    }

    res.status(200).json({ success: true, message: "Course deleted" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
