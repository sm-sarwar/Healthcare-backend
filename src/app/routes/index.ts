import { Router } from "express";
import { specialtyRoutes } from "../modules/specialty/specialty.routes";
import { AuthRoutes } from "../modules/auth/auth.routes";
import { UserRoutes } from "../modules/user/user.routes";
import { DoctorRoutes } from "../modules/doctor/doctor.routes";

const router = Router()

router.use("/specialties", specialtyRoutes)
router.use("/auth", AuthRoutes)
router.use("/users", UserRoutes)
router.use("/doctors", DoctorRoutes)

export const IndexRoutes = router;