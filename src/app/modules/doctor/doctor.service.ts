import { prisma } from "../../lib/prisma"

const getAllDoctors = async () =>{
    const doctors = await prisma.doctor.findMany({
        include : {
            user : true,
            specialties: {
                include: {
                    specialty: true
                }
            }
        }
    })
    return doctors
}


const getDoctorById = async (id: string) =>{
    const doctor = await prisma.doctor.findUnique({
        where: {
            id: id
        }
    })
    return doctor
}

const deleteDoctorById = async (id: string)=>{

    const existingDoctor = await prisma.doctor.findUnique({
        where: {
            id: id
        }
    })

    if(!existingDoctor){
        throw new Error("Doctor not found")
    }

    const doctor = await prisma.doctor.delete({
        where: {
            id: id
        }
    })
    return doctor
}


export const DoctorService = {
    getAllDoctors,
    getDoctorById,
    deleteDoctorById
}