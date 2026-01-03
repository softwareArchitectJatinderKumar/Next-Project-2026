'use server'
export interface LastDateForSupervisorSelection{
  LastDate:string;
}
export interface Discipline{
  Discipline:string;
}
export interface Supervisor{
    UId:string;
    EmployeeName:string;
    Discipline:string;
    AreaOfSpecialization:string;
    Picture:string;
    Check:string;
    SlotDate:string;
}
export interface BookedSlot {
  Id:number;
  Uid: number;
  Supervisor: string;
  Discipline: string;
  SlotDate: string;
  SlotTime: string;
  Venue: string;
  Category: string;
  fileUpload: string;
  Check:string;
  Attachment: string | null;
}
export interface SupervisorQualification{
    Degree:string;
    CollegeName:string;
    UniversityName:string;
}
export interface SupervisorBioStatement{
    BioStatement:string;
    ScopusProfileUrl:string;
}
export interface SupervisorInfo{
    AreaOfSpecialization:string;
    SittingPlace:string;
}
export interface ResearchPaperDetails {
  PaperTitle: string;
  NameofJournal: string;
  Indexedin: string;
  Role: string;
  SjrFactor: string;
  ImpactFactor: string;
  VolumeNo: string;
  PageNo: string;
  Year: number;
}
export interface ConferenceDetails{
  Id:number;
  PaperTitle:string;
  ConferenceNameJournalName:string;
  Role:string;
  VolumneNo:string;
  PageNo:string;
  Year:number;
}
export interface BooksDetails{
  BookTitle:string;
  LevelOfPublication:string;
  PublisherName:string;
  Role:string;
  Year:string;
}
export interface ChapterDetails{
  BookTitle:string;
  NameofChapter:string;
  LevelofPublication:string;
  PublisherName:string;
  Role:string;
  Year:string;
}
export interface PatentDetails{
  PatentTitle:string;
  PatentApplicationNumber:string;
  PatentLevel:string;
  Year:number;
  NameOfInventors:string;
}
export interface CopyRightDetails{
  Title:string;
  ApplicationNo:string;
  Year:number;
}
export interface FundedProjectDetails{
  Title_of_Research_Project:string;
  Name_Of_Funding_Agency:string;
  ProjectAmount:string;
  No_of_Investors:number;
  Role:string;
  Year:number;
}
export interface BookSlotZoneDates{
  StartDate:string;
  EndDate:string;
}
export interface TimeSlotForSupervisorSelection{
  TimeSlot:string;
}
export interface MessageFromBookSlot{
  Message:string;
}