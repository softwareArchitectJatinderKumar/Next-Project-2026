export interface MoocCourse {
    mappingId: number;
    courseCode: string;
    courseName: string;
    grade: string | null;
    studentTerm: string | null;
    term: number | null;
    nameofMOOCsCertification: string | null;
    type: string | null;
    offeredByOrganisation: string | null;
    webUrl: string | null;
    percentageofSyllabusMapped: number | null;
    isProctored: string | null;
    academicBenefit: string | null;
    taskDescription: string | null;
    remarks: string | null;
}

// update 
export interface CertificateCourseRequest {
    RegNo: string;
    RegisterFor: string;
    NameOfCourse: string;
    AgencyName: string;
    AgencyNation: string;
    StartDate: string;
    EndDate: string;
    ExamPattern: string;
    IsProctored: "Yes" | "No" | "";
    Url: string;
    Benefits: string;
    SelectedMappingId: string;
    StudentTerm: string;
    CourseCode: string;
    IsSyllabusMapped: string
}

export interface SelectedRowMoocCourse {
    Regno: string;
    academicBenefits?: string | null;
    courseCode: string;
    courseName: string;
    grade?: string | null;
    isProctored?: string | null;
    mappingId: number;
    nameofMOOCsCertification?: string | null;
    offeredByOrganisation?: string | null;
    percentageOfSyllabusMapped?: number | null;
    remarks?: string | null;
    studentTerm?: number | null;
    type?: string | null;
    webUrl?: string | null;

}


export interface AcademicData {
    academicBenefit: string;
    courseCode: string;
    courseName: string;
    grade: string | null;
    isProctored: string;
    mappingId: number;
    nameofMOOCsCertification: string;
    offeredByOrganisation: string;
    percentageofSyllabusMapped: number;
    remarks: string | null;
    studentTerm: string | null;
    taskDescription: string;
    term: number | null;
    type: string;
    webUrl: string;
}

export interface GetCurrentCoursesWrapper {
    moocCourse: AcademicData[];
}

export interface MoocDate {
    startDate: string;
    endDate: string;
}

export interface GetMoocMappedCourseResponse {
    coursesMapped: number
    term: string
}

export interface CertificateUploadRequest {
    Id: string | number | null;
    CompletionDate: string;
    CertSNo: string;
    CertRegNo: string;
}

export interface viewData {
    currentSession: string;
    endDate: string;
    equivalentCourseCode: string;
    certificate: string | null;
    id: number;
    nameOfCourse: string;
    regNo: string;
    registerFor: string;
    session: string;
    startDate: string;
    finalCertificate: string
}

export interface studentViewMooc {
    id: number;
    regNo: string;
    registerFor: string;
    nameOfCourse: string;
    agencyName: string;
    agencyType: string;
    agencyNation: string;
    startDate: string;
    endDate: string;
    courseDuration: string;
    courseFee: string;
    isShareable: string;
    examPattern: string;
    isProctored: string;
    equivalentCourseCode: string;
    isSyllabusMapped: string;
    syllabusFile: string | null;
    isCompleted: boolean | null;
    url: string;
    timeStamp: string;
    benefits: string;
    certRegNo: string;
    certSNo: string;
    completionDate: string;
    certFile: string;
    courseName: string;
    verifyRemarks: string | null;
    verify: string;
}

export interface certificate {
    certificate: string | null;
}