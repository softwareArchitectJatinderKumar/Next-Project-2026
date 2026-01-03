"use server"
export interface SupervisorDetailsForDutyLeave{
    supervisorUID:string;
    supervisorName:string;
    coSupervisorUID:string;
    batchYear:string;
}
export interface AppliedDutyLeave{
    days:number;
    fromDate:string;
    toDate:string;
    reason:string;
    appliedDate:string;
    approvalStatus:string;
    objectives:string;
    attachment:string;
}
export interface ObjectivesForDutyLeave{
    id:string;
    selected:boolean;
    objectives:string;
}
export interface SanctionedDutyLeavesPVR{
    id:string;
    days:string;
    fromDate:string;
    toDate:string;
    entryDate:string;
    reason:string;
    enabledTillDate:string;
    isEnabled:string;
    check:string;
    dateCheck:string;
    attachment:string;
}