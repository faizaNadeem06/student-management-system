import { Router } from "express";
import { body, param } from "express-validator";
import {
  createStudent,
  deleteStudent,
  getStudentById,
  getStudents,
  updateStudent,
} from "../controllers/student.controller.js";
import { authenticate } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

const studentBody = [
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("email").isEmail().withMessage("Valid email is required."),
  body("age")
    .isInt({ min: 1, max: 149 })
    .withMessage("Age must be an integer between 1 and 149."),
];

const idParam = [
  param("id").isInt({ min: 1 }).withMessage("Valid student id is required."),
];

router.use(authenticate);

router.post("/", studentBody, validate, createStudent);
router.get("/", getStudents);
router.get("/:id", idParam, validate, getStudentById);
router.put("/:id", idParam, studentBody, validate, updateStudent);
router.delete("/:id", idParam, validate, deleteStudent);

export default router;
