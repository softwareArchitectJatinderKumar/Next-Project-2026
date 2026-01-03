import { EligibleInterface } from './../../../../api/interfaces/academicaffair/academicRegistraionOfUpcomingActivity/interface';
import { PhdScholarActivityDetailsInterface, UpcomingActivityInterface } from "@/app/api/interfaces/academicaffair/academicRegistraionOfUpcomingActivity/interface";

export  const PhdScholarActivityDetailsdata:PhdScholarActivityDetailsInterface[]=[
    {   
        studentProfile: "https://picsum.photos/150?random=23",
        name: "Amandeep Singh",
        VID: 12413828,
        programName: "Phd in Computer Science",
        contactNo: 987654321,
        address: "Punjab, India",
        status: "Active",
        batchYear: 2025,
        email: "abhi@33650gamil.com",
        supervisor: {
            supervisorProfile: "https://picsum.photos/150?random=24",
            supervisorName: "DR Rajesh",
            university: "Lovely Professional University",
            supervisorMobile:9876543210,
            supervisorEmail: "rajesh33@gmail.com",
        }
    }
]

export const UpcomingActivityData:UpcomingActivityInterface[]=[
    {
        UpcomingActivity:"SOTA-ATR",
        registrationdate :"15-10-25"
    }
]
export const EligibleData:EligibleInterface[]=[
    {
        eligblename: 'Course Work Status',
        eligibleButton: true,
    },
    {
        eligblename: 'Duration Since Admission',
        eligibleButton: true,
    },
    {
        eligblename: 'Fees Status',
        eligibleButton: false,
    },
    {
        eligblename: 'Student Status',
        eligibleButton: false,
    },
    
]

