import { prisma } from "../../lib/prisma"

// get all doctor 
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

// get doctor by id 
// const getDoctorById = async (id: string) =>{
//     const doctor = await prisma.doctor.findUnique({
//         where: {
//             id: id
//         }
//     })
//     return doctor
// }


const getDoctorById = async (id: string) => {

    const doctor = await prisma.doctor.findFirst({
        where: {
            id,
            isDeleted: false
        }
    })

    if (!doctor) {
        throw new Error("Doctor not found")
    }

    return doctor
}

// delete doctor
// const deleteDoctorById = async (id: string)=>{

//     const existingDoctor = await prisma.doctor.findUnique({
//         where: {
//             id: id
//         }
//     })

//     if(!existingDoctor){
//         throw new Error("Doctor not found")
//     }

//     const doctor = await prisma.doctor.delete({
//         where: {
//             id: id
//         }
//     })
//     return doctor
// }

const deleteDoctorById = async (id: string) => {

    const existingDoctor = await prisma.doctor.findFirst({
        where: {
            id,
            isDeleted: false
        }
    })

    if (!existingDoctor) {
        throw new Error("Doctor not found")
    }

    const doctor = await prisma.doctor.update({
        where: {
            id
        },
        data: {
            isDeleted: true,
            deletedAt: new Date()
        }
    })

    return doctor
}


// update doctor 
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const updateDoctorById = async (id: string, data: any)=>{
    const existingDoctor = await prisma.doctor.findUnique({
        where: {
            id : id 
        }
    })

    if(!existingDoctor){
        throw new Error("Doctor not found")
    }

    const doctor = await prisma.doctor.update({
        where: {
            id: id
        },
        data: data
    })
    return doctor
}




export const DoctorService = {
    getAllDoctors,
    getDoctorById,
    deleteDoctorById,
    updateDoctorById
}