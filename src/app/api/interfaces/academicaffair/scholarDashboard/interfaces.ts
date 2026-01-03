'use server'
export interface SupervisorDetailsForScholarDashboard{
    isDutyLeave:boolean;
    SupervisorName: string;
    SupervisorEmail: string;
    SupervisorContact: string;
    CoSupervisorName?:string;
    CoSupervisorEmail?:string;
    CoSupervisorContact?:string;
}
export interface ActivityDetails{
    ActivityTitle:string;
    ActivityStatus:string;
    ActivityTopic:string;
    ActivityObjectives:string[];
    ActivityFile?:string;
    ActivityCompletionStatus:number;
}
export interface Guideline{
    GuidelineTitle:string;
    GuidelineFile:string;
}
export interface CourseWorkDetails{
    Name:string;
    Status:string;
    CompletionStatus:number;
    Details:string;
}
export interface GraphForActivities{
    ActivityName:string[];
    IdealTime:string[];
    ActualTime:string[];
}