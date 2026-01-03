export interface StudentTGPASummary {
  Category: string;
  TGPASem1: number | null;
  TGPASem2: number | null;
  TGPASem3: number | null;
  TGPASem4: number | null;
  TGPASem5: number | null;
  TGPASem6: number | null;
  TGPASem7: number | null;
  TGPASem8: number | null;
  TGPASem9: number | null;
  TGPASem10: number | null;
  TGPASem11: number | null;
  TGPASem12: number | null;
  TGPASem13: number | null;
  TGPASem14: number | null;
}

export interface StudentGradeCount {
  GradeNum: number;
  Grade: string;
  RecordCount: number;
}

export interface StudentComponentWiseMarks {
  Attendance: any;
  TermId: string;
  CA: any;
  MidTermTheory: any;
  EndTermTheory: any;
  EndTermPractical: any;
}

export interface StudentGrades {
  RegisterationNumber: string;
  TermId: string;
  Semester: number;
  Cgpa: number;
  Tgpa: number;
  Sgpa: number;
  TermPercentage: number;
  IsCgpaProgram: boolean;
  RFType: string;
  TermTag: string;
  Courses: CourseWiseGrades[];
}

export interface CourseWiseGrades {
  Srno: number;
  CourseCode: string;
  Course: string;
  Credit: number;
  Grade: string;
  MarksMax: any;
  MarksObtd: any;
  Status: any;
  DsrnO: number;
  EG: string;
  SGPA: number;
  NetPercentage: any;
  IsCgpaProgram: boolean;
  RFType: string;
  GradeType: string;
}

export interface StudentDefaulterStatus {
  RegdNo: string;
  Description: string;
  OfficeAddress: string;
}
