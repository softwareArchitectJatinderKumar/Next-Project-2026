export interface Division {
    id: number;
    name: string;
}
export interface Program {
    officialCode: string;
    programs_Term_Wise: string;
    programType: string;
}
export interface UniversityData {
    division: Division[];
    programs: Program[];
}

export interface StudentProfile {
    registerationNumber: number;
    student_Name: string;
    fName: string;
    studentMobile: string;
    studentEmail: string;
    fatherContactNo: string;
    program_Code: string;
    batchYear: string;
    programName: string | null;
    cgpa: number;
    countryName: string;
    status: string | null;
    processingFees: number;
    startDate: string;
    endDate: string;
}


export interface StudentStatus {
    alreadyApplied: boolean | null;
    daaStatus: string | null;
    dates: string | null;
    feestatusForSpecial: number | string | null;
    isBLWAdded: boolean | null;
    isPHD: string;
    isSpecialCase: number | string | null;
    isSuccessFinalFee: boolean | null;
}

export interface SaveprogramChangeRequest {
    NewProgramCode: string | null;
    SchoolCode: string | null;
    Reason: string | null;
    OtherReason: string | null;
    ReceiptNo: string | null;
    FluReceipt: string | null;
    FluConsent: string | null;
    FluUndertaking: string | null;
    InitialFee: string | null;
    NationId: string | null;
    IsSpecialCase: Number | string | null;
    SpecialCaseFeeStatus: Number | string | null;
}


export interface getCopDetails {
    id: number;
    currentProgramCode: string;
    newProgramCode: string;
    session: string;
    reasonForChangeOfProgram: string | null;
    otherReasons: string | null;
    isProgramTransfer: boolean | null;
    underTakingFilePath: string | null;
    receiptImagePath: string | null;
    receiptNo: string | null;
    initialFee: string;
    initialFeeOrderNo: string;
    finalFee: string;
    finalFeeOrderNo: string;
    finalReceiptImagePath: string | null;
    finalReceiptNo: string | null;
    isSuccess: boolean | null;
    isSuccessFinalFee: string | null;
}

export interface ChangeOfProgramApplication {
    applicationId: string;
    id: number;
    name: string;
    registerationNo: string;
    studentMobile: string;
    studentEmail: string;
    oldProgram?: string | null;
    newProgram?: string | null;
    batchYear: number;
    reasonForChangeOfProgram: string;
    daaVerification: boolean;
    daastatus: string;
    daaEntryDate?: Date;
    daaAuthrorityRemarks: string;
    feeLabel: string;
    finalFeeStatus: string;
    initialFeeAmount: number | null;
    finalFeeAmount: number | null;
    feeStatus: string;
    finalFeeLabel: string;
    finalFeePaymentStatus: string;
    isBLWAdded: boolean;
    cumulativeFees?: number | null;
}

export interface CourseData {
    id: number;
    masterId: number;
    registerationNo: string;
    courseType: string;
    courseCode: string;
    entryBy: string;
    timeStamp: string;
}
export interface Query {
    id: string | null;
    status: string | null;
    transactionNo: string | null;
    hashedValue: string | null;
    LocalStoragekey: string;
}

export interface FinalFeeReceiptParams {
    FinalFeeReceiptPath: string;
    FinalReceiptNo: string;
    Id: number | null | undefined;
}