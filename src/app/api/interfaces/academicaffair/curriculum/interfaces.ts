"use server"
export interface Session{
    session:string;
}
export interface CourseOutcome{ courseOutcome:string;unitMapping:string;bloomLevelMapping:string; }
export interface AcademicTask {
    academicTask:string;
    objective:string;
    aTDetails:string;
    nature:string;
    weightage:number;
    mode:string;
    marks:number;
    allotmentSubmission:string;
    isCompulsory:boolean;
    coMapping:string;
}
export interface Course{ courseCode:string; courseName:string; termId:string;}
export interface CourseWeightage{
    component:string;
    weightage:number;
}
export interface BloomLevelDistribution{
    bloomLevel:string;
    percentage:number;
}
export interface CourseDetails{
    lecture:number;
    tutorial:number;
    practical:number;
    credits:number;
    examCategory:string;
    syllabus:boolean;
    lessonPlan:boolean;
    labManual:boolean;
    caCategory:string;
}
export interface Books{
    bookType:string;
    bookDetails:string;
}