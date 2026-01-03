'use server'
export interface Student{
    name:string;
    regno:string;
}
export interface Specialization{
  Specialization:string;
}
export interface Supervisor{
  name:string;
  uid:number;
  department:string;
  specialization:string;
  groupCount:number;
}
export interface SupervisorDetails{
    UId:number;
    Name:string;
    ParentDomain:string;
    AreaOfSpecializationInterest:string[];
    Projects:string[];
}
export interface CourseForResearchPublication{
  cMaID:string;
  course:string;
}
export interface ResearchPublicationInterface{
  id: number;
  cmaId:string;
  courseCode: string;
  logRequestId: number;
  groupCode: string;
  titleOfPublication: string;
  journalName: string;
  volume: string;
  publicationYear: string;
  pageFrom: number;
  pageTo: number;
  indexingAgency: string;
  impactFactor: string;
  issnno: string;
  onlineLinkDOI: string;
  fileName: string;
  sjjr: string;
  affiliation: boolean;
  recommendation: string;
  supervisorRemarks: string;
  isFinalSubmitted: boolean;
}
export interface CourseForPatent{
  cMaID:number;
  course:string;
  courseCode:string;
}
export interface PatentInterface{
  cmaId:number;
  id: number;
  courseCode: string;
  session: number;
  groupCode: string;
  titleOfCopyright: string;
  dateOfFiling: string;
  diaryNumber: number;
  fileName: string;
  recommendation: string;
  guideRemarks: string;
  isFinalSubmit: boolean;
}
export interface CourseForBookChapter{
  cMaID:number;
  course:string;
  courseCode:string;
}
export interface BookChapterInterface{
  id: number;
  courseCode: string;
  titleOfBookChapter: string;
  session: number;
  entryDate: string;
  fileName: string;
  guideRecommendation: string;
  guideRemarks: string;
  isFinalSubmit: boolean;
}