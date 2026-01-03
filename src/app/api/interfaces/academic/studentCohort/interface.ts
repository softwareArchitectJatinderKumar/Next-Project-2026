"use server"

export interface Companies {
    id: string;
    cohortId: string;
    type: string;
    website: string;
    name: string;
    salary: string;
  }

  export interface Cohort {
    id: string;
    cohort: string;
    companies: Companies[];
    cohortSkills: CohortSkill[];
  }
  export interface RoadmapCourses {
    internalC: internal[];
    externalC: external[];
  }
  export  interface internal {
    term: string;
    courseCode: string;
    name: string;
    requiredGrade: string;
    grade : string;
  }
  export interface external {
    cohortId: string;
    skillSourceId: string;
    cohortName: string;
    externalName: string;
    externalType: string;
    file : string;
    name: string;
    term: string;
    uRL: string;
  }

  export  interface SkillSource {
    type: string;
    cohortId: string;
    id: string;
    sourceName: string;
    term: string;
    url: string | null;
    startDate: string | null;
    endDate: string | null;
    grade: string;
    skillId: string;
  }
  export  interface CohortSkill {
    id: string;
    cohortId: string;
    skill: string;
    reqdProficiency: string;
    cohortSkillSources: SkillSource[];
  }
  export interface EquipmentLab {
    LabName: string; // or number, depending on your data
    LabNo: string;
    id: string;
  }

  export interface LabAllotmentStatus {
      regNo: string;
      Id: string;
    labpreference: string;
    studentPurpose: string;
    workDetail: string;
    StartDate: string;
    EndDate: string;
    TimeSlot: string;
    isHOLApproved: string;
    isHODApproved: string;
    isARCApproved: string;
    isSupervisorApproved: string;
    TimeStamp: string;
  }
  export interface Holiday {
    Id: string;
    type: string;
    isAllHoliday: string;
    holiday: string;
  }
  export interface TimeSlot {
    Id: string;
    timeSlotOptions: string;
  }
export interface  LabEquipments{
  Id: string;
  LabNo: string;
  Equipment : string;
  Description : string;
}
// ... existing code ...
export interface LabDetails{
  DivisionName: string;
  Name: string;
  LabPreference: string;
  StudentPurpose: string;
  WorkDetail: string;
  SchoolName: string;
  Section: string;
  ARCAction: string;
  ARCRemarks : string;
  HODAction : string;
  HODRemarks: string;
  HOLAction: string;
  HOLRemarks: string;
}

export interface Students {
  RegisterationNumber: string;
  Name: string;
}

export interface Equipments {
  Id: string;
  LabNo: string;
  Equipment: string;
  Description: string;
}

export interface ViewLabDetails {
  LabDetails: LabDetails[];
  Students: Students[];
  Equipments: Equipments[];
}

export interface CTSettings {
  StartDate: string;
  EndDate: string;
  Type: string;
  IsEligible: string;
  IsRecommend: string;
  Status: string;
}