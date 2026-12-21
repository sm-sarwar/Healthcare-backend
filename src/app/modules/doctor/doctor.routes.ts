import { Router } from "express";
import { DoctorController } from "./doctor.controller";
import { validateRequest } from "../../middlerware/validateRequest";
import { updateDoctorZodSchema } from "./doctor.validation";

const router = Router()

router.get("/", DoctorController.getAllDoctors)
router.get("/:id", DoctorController.getDoctorById)
router.delete("/:id", DoctorController.deleteDoctorById)
router.put("/:id", validateRequest(updateDoctorZodSchema) ,DoctorController.updateDoctorById)

export const DoctorRoutes = router;