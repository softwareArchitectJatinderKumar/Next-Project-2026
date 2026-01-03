export interface PhdScholarActivityDetailsInterface {
  studentProfile?:string; 
  name: string;
  VID: number;
  programName: string;
  contactNo: number;
  address: string;
  status: string;
  batchYear: number;
  email: string;
  supervisor: SupervisorDetailsInterface;             
  coSupervisor?: CoSupervisorDetailsInterface;       
}

export interface SupervisorDetailsInterface {
  supervisorProfile?:string; 
  supervisorName: string;
  university: string;
  supervisorMobile: number;
  supervisorEmail: string;
}

export interface CoSupervisorDetailsInterface {
  coSupervisorProfile?:string; 
  coSupervisorName: string;
  coSupervisorUniversity: string;
  coSupervisorMobile: number;
  coSupervisorEmail: string;
}

export  interface UpcomingActivityInterface{
  UpcomingActivity:string;
  registrationdate?:string;
}

export interface EligibleInterface{
  eligblename:string;
  eligibleButton : boolean;
}
