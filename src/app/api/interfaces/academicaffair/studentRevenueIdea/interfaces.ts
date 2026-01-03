'use server'
export interface CategoryInterface{
    ideaType: string | number | readonly string[] | undefined;
    categoryMode: string;
}
export  interface  FacultyInterface{
  employeeCode ?: string;
  mentorDetails: string;
}
export interface StudentInterface {
  VID: number;
  name: string;
}
export interface TeamMember {
  team: string  ; 
  memberWorking: string;
  studentName: string;
}
export interface Member {
  regNo: string ; 
  description: string;
  name: string;
   
}
export interface StudentRevenueIdeaInterface {
  id:number | null;
  contact: number;
  email: string;
  socialMediaId: string;
  natureOfIdea: string;
  mode: string;
  process1: string;
  action?: string;
  mentorDetails:string;
  employeeCode?: string;
  externalAgency?: string;
  expectedRevenueMilestones?: string ;
  teamMembers?: Member[]; 
  teamData?:TeamMember[];
  ideaDetails: string;
}
export interface SaveRevenuInterface {
   Id?: number | null; 
  Contact: string | null;
  Email: string | null;
  Nature: string | null;
  Mode: string | null;
  XmlData: string | null;
  Idea: string | null;
  ExpectedRevenue: string | null;
  Timeline?: string | null;
  MentorDetails: string | null;
  ExternalAgency: string | null;
  Process: number | null;
  TeamMember: number | null;
  InstaId: string | null;
  Source?: string | null;
}

export interface UpdateRevenuInterface {
  Contact: string | null;
  Email: string | null;
  Nature: string | null;
  Mode: string | null;
  XmlData: string | null;
  Idea: string | null;
  ExpectedRevenue: string |   null; 
  Timeline?: string | null;
  MentorDetails: string | null;
  ExternalAgency: string | null;
  Process: number | null;
  TeamMember: number | null;
  InstaId: string | null;
  Source?: string | null;
}
export interface RecomandationStatusInterface{
  id:number;
  natureOfIdea: string;
  mode: string;
  process: string;
  action?: string;
  uid?: string;
  faculty?: FacultyInterface[];
  externalAgency?: string;
  expectedRevenueMilestones?: string;
  teamMembers?: TeamMember[]; 
  ideaDetails: string;
  hosApproval:string;
  hosRemarks?:string;
  attachment:string;
  mentorDetails:string;
  cpdApproval:string;
  cpdRemarks?:null;
}



