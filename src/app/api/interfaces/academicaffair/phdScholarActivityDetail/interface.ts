export interface PhdScholarActivityDetailsInterface {
  upcomingActivityDetail: UpcomingActivityDetail[];
  studentDetail: StudentDetail[];
  supervisorAndCoSupervisorDetails: SupervisorDetail[];
  upcomingActivityDropDown: ActivityDropDown[];
  regStartEndDate: RegDate[];
  customFields: CustomFeildsInterface[];
  checksForUploadedFileOrRegistrationOpen: FileCheck[];
  lastDateForRegistration: LastDate[];
  schoolName : SchoolNameInteface[];
  schoolDomain:SchoolDomainInteface[];
}



 export interface SchoolNameInteface{
  customField1 : string;
 }
  export interface SchoolDomainInteface{
    id:string;
    customField2 : string;
 }
 
  export interface CustomFeildsInterface{
     id:string;
     customField1 : string;
    customField2 : string;
  } 


export interface UpcomingActivityDetail {
  activity: string;
  activityResult: string;
  date: string | null;
}

export interface StudentDetail {
  regNo: string;
  name: string;
  pName: string;
  batch: string;
  contact: string;
  studentEmail: string;
  status: string;
  snap: string; 
  school: string;
  address: string | null;
}

export interface SupervisorDetail {
  category: string;
  name: string;
  email: string;
  contactNo: string;
  empId: string;
  isExternal: boolean | null;
  uni: string;
  supPic: string;
}

export interface ActivityDropDown {
  activity: string;
}


export interface RegDate {
  id: string;
  isOpen: boolean;
  startDate: string;
  endDate: string;
}

export interface FileCheck {
  isOpen: boolean;
  startDate: string;
  endDate: string;
  val: string;
  id: string;
  uploaded: boolean;
  fileUploaded: boolean;
}

export interface LastDate {
  value: string;
}


export interface SeminarDetailsInterface{
   id: string,
   proposedTopic: string,
   advisorMobile: string,
   advisorName: string,
   advisorEmail:string,
   entryType: string,
   candidateEmail: string,
   candidateMobile: string,
   fileUrl: string,
   isVerified: string,
   verificationRemarks: string,
   coAdvisorEmail: string,
   coAdvisorMobile: string,
   coAdvisorName: string,
   domain: string
}

export interface SaveResearchSotaInterface {
  ProposedTopic: string;
  Objective: string;
  AdvisorName: string;
  AdvisorMobile: string;
  AdvisorEmail: string;
  CoAdvisorName: string;
  CoAdvisorMobile: string;
  CoAdvisorEmail: string;
  EntryBy:string;
  EntryType: string;
  CandidateMobile: string;
  CandidateEmail: string;
  Domain: string;
  PublicationsDRDLogId?: string;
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
  registrationdate?:string | null;
}



































export interface EligibleInterface{
  attendance:string;
  course:boolean;
  duration:boolean;
  fee:boolean;
  feeVisible:boolean;
  isExempted:boolean;
  studentStatus:boolean;
  visiblityCheck:boolean;
}


export interface EligibleInterface1{
  label:string;
  eligibleButton : boolean;
}

export interface etpreportinterface{
  select : boolean;
  requestId : string;
  titleOfPaper: string;
  researchType:string;
  journalName:string;
  date:string;
  finalStatus:string;
  fileName:string;
  entryDate:string;
  listOfUids: string;
  type:string;
}


export interface sasforminterface{
  topic:string;
  objectives:string;
}