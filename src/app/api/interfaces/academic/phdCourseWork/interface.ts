export interface CourseWorkCheckDataInterface {
    id: string;
    registrationNumber: string | null;
    courseWorkOption: string;
    optionUpdatedOn: string;
    isRequestForwarded: string;
    isRequestRecommended: string;
    recommendedBy: string;
    recommendedOn: string;
    recommendedRemarks: string;
    isApproved: string;
    approvedBy: string;
    approvedOn: string;
    approvedRemarks: string;
    optionChangeFee: string;
    orderNo: string;
    transactionStatus: string;
    isSuccess: string;
    transactionId: string;
    isCWRegistered: string;
    isActive: string;
    session: string;
    isDocumentNeeded: string;
  };

  export interface  StudentUserInterface {
  studentName: string;
  studentEmail: string;
  studentMobile: string;
  selected: string;
};