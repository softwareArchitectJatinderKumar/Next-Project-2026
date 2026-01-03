"use server"
export interface StatusForProgramExitSurvey{
    isEligible: number,
    surveyID: number
}
export interface POS{
    outcomeId:number;
    outcome:string;
    pCode:string;
    batchYear:number;
    displayOrder:number;
}
export interface ProgramOutcome {
    srNo:number,
    outcomeId:number;
    outcome:string;
    pCode:string;
    batchYear:number;
    fullyAttained:boolean;
    somewhatAttained:boolean;
    cantSay:boolean;
    lowAttainment:boolean;
    noAttainment:boolean;
}