'use server'
export interface Discipline{
    discipline:string;id:number;
}
export interface PhDDisciplinePreferenceEntryDetail{
    discipline:string;
    email:string;
    isActive:boolean;
    phoneNo:string;
    testTaken:string;
}
export interface EndDate{
    status:string;
    endDate:string;
}