'use server'
export interface AlumniStatus {
    studentStatus:number
}
export interface AlumniFeedbackData{
    srNo:number,
    poNumber:string,
    heading:string,
    pOutcome:string,
    outcomeId:number,
    officialCode:string,
    batchYear:number,
    StronglyDisagree:boolean,
    Disagree:boolean,
    ModeratelyAgree:boolean,
    Agree:boolean,
    StronglyAgree:boolean,
}
export interface AlumniResponse{
    response:string;
    ponumber:string;
    heading:string;
    poutcome:string;
}