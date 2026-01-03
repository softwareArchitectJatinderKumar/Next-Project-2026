'use server'
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function getSupervisorDetailsForScholarDashboard() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.AcademicCalendar",
    method:"Post",
    body:{},
    isFormData:false,
    isQueryString:false
};
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  try {
    //   const response = await axios.post(
    //       `http://localhost:5048/api/common/callapiuniversal`,
    //       requestBody,
    //       {
    //           headers: {
    //               Authorization: `Bearer ${session.user.token}`,
    //               "Content-Type": "application/json",
    //           },
    //           httpsAgent: agent,
    //       }
    //   );
      return {
          message: "Supervisor Details Fetched fetched successfully",
          status: "success",
          ApiData: [{isDutyLeave:true,SupervisorName:"Dr. John Doe",SupervisorEmail:"lZa7o@example.com",SupervisorContact:"123-456-7890",CoSupervisorName:"Dr. Jane Smith",CoSupervisorEmail:"tKv4o@example.com",CoSupervisorContact:"987-654-3210"}],
          //response.data,
      };
  } catch (error) {
      let errorMessage = "An unknown error occurred";
      if (error instanceof Error) errorMessage = error.message;
      else if (axios.isAxiosError(error)) {
          errorMessage = error.response?.data?.message || error.message || "API request failed";
      }
      return { message: errorMessage, status: "error" 
} 
  }
}
export async function getActivityDetailsForScholarDashboard() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.AcademicCalendar",
    method:"Post",
    body:{},
    isFormData:false,
    isQueryString:false
};

  if (!session?.user?.token) {
      throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  try {
    //   const response = await axios.post(
    //       `http://localhost:5048/api/common/callapiuniversal`,
    //       requestBody,
    //       {
    //           headers: {
    //               Authorization: `Bearer ${session.user.token}`,
    //               "Content-Type": "application/json",
    //           },
    //           httpsAgent: agent,
    //       }
    //   );
      return {
          message: "Data fetched successfully",
          status: "success",
              ApiData:[
      {
        ActivityTitle: "SAS COMPILED RESULT",
        ActivityStatus: "Recommended",
        ActivityTopic: "Optimized deep learning approach for leukemia detection in microscopic level blood images.",
        ActivityObjectives:["Optimized deep learning approach for leukemia detection in microscopic level blood images."],
        ActivityFile: "https://files.lpu.in/umsweb/PhdResultDocument/12413828_Sota%20Complied%20Result_6591cceb_2025-07-21.pdf",
        ActivityCompletionStatus: 3 
      },
      {
        ActivityTitle: "SOTA-ATR",
        ActivityStatus: "Upcoming",
        ActivityTopic: "",
        ActivityObjectives:[],
        ActivityFile: "",
        ActivityCompletionStatus: 2
      },
      {
        ActivityTitle: "ETP 1",
        ActivityStatus: "",
        ActivityTopic: "",
        ActivityObjectives:[],
        ActivityFile: "",
        ActivityCompletionStatus: 1
      },
      {
        ActivityTitle: "ETP 2",
        ActivityStatus: "",
        ActivityTopic: "",
        ActivityObjectives:[],
        ActivityFile: "",
        ActivityCompletionStatus: 1
      },
      {
        ActivityTitle: "ETP 3",
        ActivityStatus: "",
        ActivityTopic: "",
        ActivityObjectives:[],
        ActivityFile: "",
        ActivityCompletionStatus: 1
      },
      {
        ActivityTitle: "ETP 4 / PRE-SUBMISSION",
        ActivityStatus: "",
        ActivityTopic: "",
        ActivityObjectives:[],
        ActivityFile: "",
        ActivityCompletionStatus: 1
      },
      {
        ActivityTitle: "ETP 5 / PRE-SUBMISSION",
        ActivityStatus: "",
        ActivityTopic: "",
        ActivityObjectives:[],
        ActivityFile: "",
        ActivityCompletionStatus: 1
      },
      {
        ActivityTitle: "ETP 6 / PRE-SUBMISSION",
        ActivityStatus: "",
        ActivityTopic: "",
        ActivityObjectives:[],
        ActivityFile: "",
        ActivityCompletionStatus: 1
      },
      {
        ActivityTitle: "ETP 7 / PRE-SUBMISSION",
        ActivityStatus: "",
        ActivityTopic: "",
        ActivityObjectives:[],
        ActivityFile: "",
        ActivityCompletionStatus: 1
      },
      {
        ActivityTitle: "PRE-SUBMISSION",
        ActivityStatus: "",
        ActivityTopic: "",
        ActivityObjectives:[],
        ActivityFile: "",
        ActivityCompletionStatus: 1
      },
    ]
          //response.data,
      };
  } catch (error) {
      let errorMessage = "An unknown error occurred";
      if (error instanceof Error) errorMessage = error.message;
      else if (axios.isAxiosError(error)) {
          errorMessage = error.response?.data?.message || error.message || "API request failed";
      }
      return { message: errorMessage, status: "error" 
}
  }
}
export async function getGuidelines() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.AcademicCalendar",
    method:"Post",
    body:{},
    isFormData:false,
    isQueryString:false
};

  if (!session?.user?.token) {
      throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  try {
    //   const response = await axios.post(
    //       `http://localhost:5048/api/common/callapiuniversal`,
    //       requestBody,
    //       {
    //           headers: {
    //               Authorization: `Bearer ${session.user.token}`,
    //               "Content-Type": "application/json",
    //           },
    //           httpsAgent: agent,
    //       }
    //   );
      return {
          message: "Data fetched successfully",
          status: "success",
              ApiData:[{GuidelineTitle:"State of the Art Seminar (SAS) Evaluation",GuidelineFile:"https://ums.lpu.in/lpuums/Static%20Information/SASguidelines.pdf"},
                {GuidelineTitle:"State of the Art Seminar (SAS)- Action Taken Report Evaluation",GuidelineFile:"https://ums.lpu.in/lpuums/Static%20Information/SASActionTakenEvaluation.pdf"},
                {GuidelineTitle:"End Term Presentation (ETP) Evaluation",GuidelineFile:"https://ums.lpu.in/lpuums/Static%20Information/ETPguidelines.pdf"},
                {GuidelineTitle:"End Term Report (ETR) Evaluation",GuidelineFile:"https://ums.lpu.in/lpuums/Static%20Information/ETRguidelines.pdf"},
                {GuidelineTitle:"Annual Seminar Evaluation",GuidelineFile:"https://ums.lpu.in/lpuums/Static%20Information/AnnualGuidelines.pdf"},
                {GuidelineTitle:"Pre-submission Evaluation",GuidelineFile:"https://ums.lpu.in/lpuums/Static%20Information/PreSubmissionEvaluation.pdf"},
                {GuidelineTitle:"Pre-submission Action taken Report Evaluation",GuidelineFile:"https://ums.lpu.in/lpuums/Static%20Information/PreSubmissionActionTakenEvaluation.pdf"},
                {GuidelineTitle:"Ph.D. Thesis Evaluation",GuidelineFile:"http://ums.lpu.in/lpuums/Static%20Information/PhDThesisEvaluation.pdf"},
                {GuidelineTitle:"Ph.D. Viva-Voce",GuidelineFile:"https://ums.lpu.in/lpuums/Static%20Information/PhDVivaVoce.pdf"},]
          //response.data,
      };
  } catch (error) {
      let errorMessage = "An unknown error occurred";
      if (error instanceof Error) errorMessage = error.message;
      else if (axios.isAxiosError(error)) {
          errorMessage = error.response?.data?.message || error.message || "API request failed";
      }
      return { message: errorMessage, status: "error" 
}
  }
}
export async function getCourseWorkActivityDetailsForScholarDashboard() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.AcademicCalendar",
    method:"Post",
    body:{},
    isFormData:false,
    isQueryString:false
};

  if (!session?.user?.token) {
      throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  try {
    //   const response = await axios.post(
    //       `http://localhost:5048/api/common/callapiuniversal`,
    //       requestBody,
    //       {
    //           headers: {
    //               Authorization: `Bearer ${session.user.token}`,
    //               "Content-Type": "application/json",
    //           },
    //           httpsAgent: agent,
    //       }
    //   );
      return {
          message: "Data fetched successfully",
          status: "success",
              ApiData:[{Name:"Course Work",
                Status:"cleared",
                CompletionStatus:3,
                Details:"GEN745 :: ACADEMIC WRITING AND PRESENTATION SKILLS-A,GEN746 :: RESEARCH SEMINAR-A,GEN740 :: RESEARCH AND PUBLICATION ETHICS-A+,GEN741 :: RESEARCH METHODOLOGY-A+"}]
          //response.data,
      };
  } catch (error) {
      let errorMessage = "An unknown error occurred";
      if (error instanceof Error) errorMessage = error.message;
      else if (axios.isAxiosError(error)) {
          errorMessage = error.response?.data?.message || error.message || "API request failed";
      }
      return { message: errorMessage, status: "error" 
}
  }
}
export async function getGraphActivities() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.AcademicCalendar",
    method:"Post",
    body:{},
    isFormData:false,
    isQueryString:false
};

  if (!session?.user?.token) {
      throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  try {
    //   const response = await axios.post(
    //       `http://localhost:5048/api/common/callapiuniversal`,
    //       requestBody,
    //       {
    //           headers: {
    //               Authorization: `Bearer ${session.user.token}`,
    //               "Content-Type": "application/json",
    //           },
    //           httpsAgent: agent,
    //       }
    //   );
      return {
          message: "Data fetched successfully",
          status: "success",
              ApiData:[{ActivityName:["Admission Date","Course Work","SAS","ETP 1","ETP 2","ETP 3","ETP 4 / Pre-Submission","ETP 5 / Pre-Submission","ETP 6 / Pre-Submission","ETP 7 / Pre-Submission","Pre-Submission"],
              IdealTime:["2024-06-24","2025-06-24","2026-06-24","2026-12-24","2027-06-24","2027-12-24","2028-06-24","2028-12-24","2029-06-24","2029-12-24","2030-06-24"],
              ActualTime:["2024-06-24","2024-12-24","2025-06-24"]}]
          //response.data,
      };
  } catch (error) {
      let errorMessage = "An unknown error occurred";
      if (error instanceof Error) errorMessage = error.message;
      else if (axios.isAxiosError(error)) {
          errorMessage = error.response?.data?.message || error.message || "API request failed";
      }
      return { message: errorMessage, status: "error" 
}
  }
}