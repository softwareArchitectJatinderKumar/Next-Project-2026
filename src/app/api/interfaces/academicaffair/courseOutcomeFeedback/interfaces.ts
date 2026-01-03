export interface CourseOutcomeFeedbackData {
    id:string;
    courseCode:string;
    courseOutcome:string;
    courseOutcomeDetail:string;
    termId:string;
    stronglyDisagree:boolean;
    disagree:boolean;
    moderatelyAgree:boolean;
    agree:boolean;
    stronglyAgree:boolean;
}
export interface CourseForCourseOutcomeFeedback{
    courseCode:string;
    course:string;
    term:string;
}
export interface CourseOutcomes{
    id:string;
    courseCode:string;
    courseOutcome:string;
    courseOutcomeDetail:string;
    termId:string;
}
export interface CourseOutcomeSavedFeedback{
    courseOutcome:string;
    courseOutcomeDetail:string;
    responseRating:number;
    responseRemarks:string;
}
export interface SurveyStatus{
    registeredCount:number;
    feedbackCount:number;
    feedback:string;
}