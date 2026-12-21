import z from "zod";
import { Gender } from "../../../generated/prisma/enums";

export const updateDoctorZodSchema = z.object({
    name: z.string("Name is required").min(5, "Name must be at least 5 characters").max(50, "Name must be at most 50 characters").optional(),
    address: z.string("Address is required").min(10, "Address must be at least 10 characters").max(100, "Address must be at most 100 characters").optional(),
    contactNumber: z.string("Contact number is required").min(11, "Contact number must be at least 11 characters").max(14, "Contact number must be at most 14 characters").optional(),
    registrationNumber: z.string("Registration number is required").optional(),
    experience: z.int("Experience must be an integer").nonnegative("Experience must be a non-negative integer").optional(),
    gender: z.enum([Gender.MALE, Gender.FEMALE], "Gender must be either MALE or FEMALE").optional(),
    appointmentFee: z.number("Appointment fee must be a number").nonnegative("Appointment fee must be a non-negative number").optional(),
    qualifications: z.string("Qualifications are required").min(2, "Qualifications must be at least 2 characters").max(50, "Qualifications must be at most 50 characters").optional(),
    currentWorkingPlace: z.string("Current working place is required").min(2, "Current working place must be at least 2 characters").max(50, "Current working place must be at most 50 characters").optional(),
    designation: z.string("Designation is required").min(2, "Designation must be at least 2 characters").max(50, "Designation must be at most 50 characters").optional(),
    specialties: z.array(z.uuid(), "Specialties must be an array of UUIDs").min(1, "At least one specialty is required").optional(),
}).partial() 