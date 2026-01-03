import { ReactNode } from "react";

export interface StudentMarksDetails {
  TermId: string;
  CourseCode: string;
  CourseName: string;
  IsImproved: string;
  Assessment: Assessment[];
}

export interface Assessment {
  ExamTiming: string;
  ExamDate: string;
  ExamType: string;
  ExamTypeDesc: string;
  MaxMarks: string;
  MarksObt: string;
  wMaxMarks: string;
  WMarksObt: string;
  ExamAttendance: string;
  RoomNo: string;
}

export interface StudentTermId {
  relatedTerms(relatedTerms: any): unknown;
  relatedRPLTerms(relatedRPLTerms: any): unknown;
  Sem: ReactNode;
  TermId: string;
}

export interface StudentSubjectiveMarks {
  TermId: number;
  CourseCode: string;
  Description: string;
  ExamDate: string;
  Session: string;
  Qno: number;
  MarksMax: number;
  MarksObtained: string;
  MarksObtainedAfterScrutiny: any;
}
