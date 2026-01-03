'use server'
/*Common*/
export interface PrethesisCommonTemplateData{
    supervisor:string;
    supervisorName:string;
    yearEligibility:boolean;
    feeStatus:boolean;
    etpResultStatus:boolean;
}
export interface ActivitiesDone{
    undertakings:boolean;
    publicationsAndConferenceDetails:boolean;
    bookAndIprDetails:boolean;
    thesisAndPlagiarismReports:boolean;
    academicAchievements:boolean;
    isFinalSubmit:boolean;
}
export interface ApprovalStages{
    documentSubmitted:boolean;
    supervisor:boolean;
    hos:boolean;
    crdp:boolean;
    crdpHead:boolean;
}
/*Publication*/
export interface PublicationForPreThesis{
    logId:number;
    title:string;
    paperTitle:string;
    nameofJournal:string;
    sjrFactor:string;
    impactFactor:string;
    content:string;
    indexedin:string;
    role:string;
    publicationDate:string;
    year:string;
    issn:string;
    volumeNo:string;
    pageNo:string;
}
export interface SavedPublication {
    id: number;
    logId: number;
    type: string;
    isThesisWork: string;
    isThesisWork1:string;
    objectiveId:string;
    objectives: string;
    approvalStatus: string;
    approvalRemarks: string;
    paperTitle: string;
    nameofJournal: string;
    sjrFactor: string;
    impactFactor: string;
    content: string;
    indexedin: string;
    publicationDate: string;
    year: string;
    issn: string;
    role:string;
    volumeNo: string;
    pageNo: string;
}
export interface ResearchObjectivePublication{
    id:number;
    objectives:string;
}
/*Conference */
export interface ConferenceForPrethesis {
    id: number;
    conferenceName: string;
    conferenceType: string;
    indexing: string;
    participationType: string;
    indexing1: string;
    participationType1: string;
    titleOfResearch: string;
    conferenceDate: string;
    conferenceDate1: string;
    conferenceLocation: string;
    authors: string;
    isThesisOutcome: string;
    isLPUAffliation: string;
    isPresentationPosition: string;
    presentationPosition: string;
    fileName: string;
    indexingOther: string;
    participationOther: string;
    positionOther: string;
    entryDate: string;
    approvalStatus: string;
    approvalRemarks: string;
}
/*Book And IPR */
export interface BookChapterForPreThesis{
    id:number;
    bookStatus:string;
    dType:string;
    bookTitle:string;
    nameOfChapter:string;
    date:string;
    indexing:string;
    publisherName:string;
    isbn:string;
}
export interface IPRForPreThesis{
    id:number;
    iprType:string;
    iprStatus:string;
    content:string;
    title:string;
    applicationNo:string;
    patentEmpIds:string;
    year:string;
}
/*Academic Achievements*/
export interface AcademicAchievementForPrethesis{
    id:number;
    isTravelGrantRecieved:string;
    travelGrantType:string;
    otherRewards:string;
    supportingDocument:string;
    approvalRemarks:string;
}