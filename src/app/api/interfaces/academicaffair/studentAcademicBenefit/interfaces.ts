"use server"
export interface PlacementTabEligibility{
  batchYear:string;
}
export interface CompetitiveExamType{
  id:number;
  examType:string;
  score:number;
}
export interface BenefitStatusForPlacement{
  courseCode: string;
  courseName: string;
  companyName: string;
  status: string;
  resultUpdate: string;
}
export interface BenefitStatusForCompetitive{
  courseCode: string;
  courseName: string;
  exam: string;
  status: string;
  resultUpdate: string;
}
export interface Company{
  id:number;
  companyName:string;
  internshipPlacement:boolean;
  companyCategory:string;
  salaryPackage:string;
  bestOption:boolean;
  }
// public int? Id { get; set; }
// public string? CompanyName { get; set; }
// public string? SalaryPackage {  get; set; }
// public string? RegistrationNumber { get; set; }
// public string? SelectionType { get; set; }
// public string? NoOfPathwayCourses { get; set; } 
// public string? NoOfCourses { get; set; }
// public string? GradeUpdation { get; set; }
// public string? Levels { get; set; }
// public string? Priority { get; set; }
// public string? CompanyCategory { get; set; }
// public bool? ActiveStatus { get; set; }
// public string? AdvisedSelection { get; set; }
export interface Course{
  courseCode:string;
  courseName:string;
  termId:number;
  grade:string;
  slotTitle:string;
}