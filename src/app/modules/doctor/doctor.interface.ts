export interface IUpdateDoctorPayload {
    name? : string;
    profilePhoto? : string;
    contactNumber? : string;
    address? : string;
    registrationNumber? : string;
    experience? : number;
    gender? : string;
    appointmentFee? : number;
    currentWorkingPlace? : string;
    designation? : string;
    specialties? : Array<number>;
}