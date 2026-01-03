// import React, { useState } from "react";
// import {
//   Box,
//   Chip,
//   Grid,
//   List,
//   ListItem,
//   ListItemText,
//   Typography,
// } from "@mui/material";



//  const ojtMonthsData = [
//   {
//     id: 1,
//     name: "January",
//     category: "Approved",
//     time: "2 hours ago",
//     message: "N/A",
//     year: 2025,
//   },
//   {
//     id: 2,
//     name: "February",
//     category: "Disapproved",
//     time: "1 day ago",
//     message:
//       "Literature from 45 BC, making lorem kffwjew kjwijwiuwiuti wit iuwibw ",
//     year: 2025,
//   },
//   {
//     id: 3,
//     name: "March",
//     category: "Pending",
//     time: "1 day ago",
//     message: "Latin professor at Hampden-Sy...",
//     year: 2025,
//   },
//   {
//     id: 4,
//     name: "April",
//     category: "Exemption",
//     time: "1 day ago",
//     message: "the cites of the word in classical.",
//     year: 2025,
//   },
//   {
//     id: 5,
//     name: "May",
//     category: "Approved",
//     time: "3 days ago",
//     message: "Documents verified successfully.",
//     year: 2025,
//   },
//   {
//     id: 6,
//     name: "June",
//     category: "Pending",
//     time: "5 days ago",
//     message: "Awaiting further review.",
//     year: 2025,
//   },

// ];


// interface  OJTFileUploadProps {
 

// }

// const OJTHistory: React.FC<OJTFileUploadProps> = () => {
//   const [showMonthHistory, setShowMonthHistory] = useState<boolean>(false);
//   const [filterStatus, setFilterStatus] = useState<string>("");
//   const [selectMonth, setSelectMonth] = useState<string>("January");

//     const getCategoryColor = (category: string) => {
//     switch (category) {
//       case "Approved":
//         return "success";
//       case "Disapproved":
//         return "error";
//       case "Pending":
//         return "primary";
//       case "Exemption":
//         return "default";
//       default:
//         return "default";
//     }
//   };


//   const filteringStatus = ojtMonthsData.filter((email) =>
//     filterStatus
//       ? email.category.toLowerCase() === filterStatus.toLowerCase()
//       : true
//   );

//   return (
//     <>
//    <Box
//                 sx={{
//                   display: "flex",
  
//                   gap: 2,
//                   flexDirection: showMonthHistory ? "column" : "row",
//                   alignItems: showMonthHistory ? "flex-start" : "center",
//                 }}
//               >
//                 {/* Left Section */}
//                 <Box sx={{ width: showMonthHistory ? "100%" : "80%" }}></Box>
//                 {showMonthHistory && (
//                   <Box
//                     sx={{
//                       width: "100%",
  
  
//                     }}
//                   >
//                     <Typography
//                       variant="h6"
//                       fontWeight="bold"
//                       sx={{
//                         mb: 2,
//                         textAlign: "center",
//                         color: (theme) =>
//                           theme.palette.mode === "dark" ? "#fff" : "#000",
//                       }}
//                     >
//                       Ojt Documents History
//                     </Typography>
//                     <Box
//                       sx={{
//                         display: { xs: "none", sm: "flex" },
//                         gap: 1,
//                         mb: 2,
//                         justifyContent: "center",
//                       }}
//                     >
//                       {["Approved", "Disapproved", "Pending", "Exemption",].map(
//                         (filter) => (
//                           <Chip
//                             onClick={() =>
//                               filter === "X"
//                                 ? setFilterStatus("")
//                                 : setFilterStatus(filter)
//                             }
//                             key={filter}
//                             label={filter}
//                             color={
//                               getCategoryColor(filter) as
//                               | "default"
//                               | "success"
//                               | "error"
//                               | "primary"
//                               | "secondary"
//                               | "info"
//                               | "warning"
//                             }
//                             sx={{
//                               cursor: "pointer",
//                               fontWeight: "bold",
//                               color: (theme) =>
//                                 theme.palette.mode === "dark" ? "white" : "#",
//                             }}
//                           />
//                         )
//                       )}
//                     </Box>
  
//                     <List>
//                       {filteringStatus.map((email) => (
//                         <ListItem
//                           key={email.id}
//                           sx={{ borderBottom: "1px solid #ddd" }}
//                           onClick={() => {
//                             setSelectMonth(email.name);
//                             setShowMonthHistory(false);
//                           }}
//                         >
//                           <ListItemText
//                             sx={{ cursor: "pointer" }}
//                             primary={
//                               <Box
//                                 display="flex"
//                                 alignItems="center"
//                                 justifyContent="space-between"
//                               >
//                                 <Typography fontWeight="bold">
//                                   {email.name} {email.year}
//                                 </Typography>
//                                 <Chip
//                                   label={email.category}
//                                   color={getCategoryColor(email.category)}
//                                   size="small"
//                                 />
//                               </Box>
//                             }
//                             secondary={
//                               <Typography variant="body2" color="textSecondary">
//                                 <br />
//                                 <b>Remarks:</b> {email.message}
//                               </Typography>
//                             }
//                           />
//                         </ListItem>
//                       ))}
//                     </List>
//                   </Box>
//                 )}
//               </Box>
//     </>
  
//   );
// };

// export default OJTHistory;



import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Chip,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { OJTMonthHistory } from "@/app/actions/OJTDashboard/OJTDocumentMonthHistory";

interface  OJTFileUploadProps {
  request:any
 

}

// const ojtMonthsData = [
//   {
//     id: 1,
//     name: "January",
//     category: "Approved",
//     time: "2 hours ago",
//     message: "N/A",
//     year: 2025,
//   },
//   {
//     id: 2,
//     name: "February",
//     category: "Disapproved",
//     time: "1 day ago",
//     message: "Literature from 45 BC, making lorem...",
//     year: 2025,
//   },
//   {
//     id: 3,
//     name: "March",
//     category: "Pending",
//     time: "1 day ago",
//     message: "Latin professor at Hampden-Sydney...",
//     year: 2025,
//   },
//   {
//     id: 4,
//     name: "April",
//     category: "Exemption",
//     time: "1 day ago",
//     message: "The cites of the word in classical.",
//     year: 2025,
//   },
//   {
//     id: 5,
//     name: "May",
//     category: "Approved",
//     time: "3 days ago",
//     message: "Documents verified successfully.",
//     year: 2025,
//   },
//   {
//     id: 6,
//     name: "June",
//     category: "Pending",
//     time: "5 days ago",
//     message: "Awaiting further review.",
//     year: 2025,
//   },
// ];



const OJTHistory: React.FC<OJTFileUploadProps>  = ({  request, }) => {
  const [showMonthHistory, setShowMonthHistory] = useState<boolean>(true); // set default to true for testing
  const [filterStatus, setFilterStatus] = useState<string>("");

     const [loading, setLoading] = useState<boolean>(true);
     const isDataFetched = useRef(false);
     const [error, setError] = useState<string | null>(null);
     const { data: session } = useSession();
     const [months, setmonths] = useState<any[]>([]);
   
   
   
   
     useEffect(() => {
       const fetchPlacementData = async () => {
         if ( !request || isDataFetched.current) return;
   
         try {
           setLoading(true);
           setError(null);
   
           const reqId = {
   
             Id: request,
   
           };
          //  console.log("Request ID:", reqId);
   
           if (!session?.user?.token) {
             throw new Error("Session or token is missing");
           }
   
           const splitValue = session.user.token.split("NEXT2121ANG");
           const credentialsJson = JSON.stringify(reqId);
           const { Data } = encryptData(credentialsJson, splitValue[1]);
   
   
           const response = await OJTMonthHistory(Data);
          //  console.log("API Response:", response);
   
           if (response.status === "success") {
             const apiData = response.ApiData;
             const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
             const parsedData = JSON.parse(decryptedData);
            //  console.log("month history:", parsedData);
   
             setmonths(parsedData);
           } else {
             setError(response.message);
           }
         } catch (err) {
           setError(err instanceof Error ? err.message : "Unknown error occurred");
         } finally {
           setLoading(false);
           isDataFetched.current = true;
         }
       };
   
       fetchPlacementData();
     }, [request, session]);
  

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Approved":
        return "success";
      case "Disapproved":
        return "error";
      case "Pending":
        return "primary";
      case "Exemption":
        return "default";
      default:
        return "default";
    }
  };

  const filteredData = months.filter((item) =>
    filterStatus
      ? item.ApprovalAction.toLowerCase() === filterStatus.toLowerCase()
      : true
  );

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        flexDirection: showMonthHistory ? "column" : "row",
        alignItems: showMonthHistory ? "flex-start" : "center",
      }}
    >
      <Box sx={{ width: showMonthHistory ? "100%" : "80%" }} />

      {showMonthHistory && (
        <Box sx={{ width: "100%" }}>
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{
              mb: 2,
              textAlign: "center",
              color: (theme) =>
                theme.palette.mode === "dark" ? "#fff" : "#000",
            }}
          >
            OJT Documents History
          </Typography>

          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
              gap: 1,
              mb: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {["Approved", "Disapproved", "Pending", "Exemption"].map(
              (status) => (
                <Chip
                  key={status}
                  label={status}
                  onClick={() => setFilterStatus(status)}
                  color={
                    getCategoryColor(status) as
                      | "default"
                      | "success"
                      | "error"
                      | "primary"
                  }
                  variant={
                    filterStatus === status ? "filled" : "outlined"
                  }
                  sx={{
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                />
              )
            )}
            <Chip
              label="Clear"
              onClick={() => setFilterStatus("")}
              variant="outlined"
              sx={{ cursor: "pointer", fontWeight: "bold" }}
            />
          </Box>

          <List>
            {filteredData.map((item) => (
              <ListItem
                key={item.id}
                sx={{ borderBottom: "1px solid #ddd" }}
              >
                <ListItemText
                  primary={
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Typography fontWeight="bold">
                        {item.DocMonth} {item.SalarySlipYear}
                      </Typography>
                      <Chip
                        label={item.ApprovalAction}
                        color={
                          getCategoryColor(item.ApprovalAction) as
                            | "default"
                            | "success"
                            | "error"
                            | "primary"
                        }
                        size="small"
                      />
                    </Box>
                  }
                  secondary={
                    <Typography variant="body2" color="text.secondary">
                  <strong>Remarks:</strong> {item.Remarks?.trim() ? item.Remarks : "N/A"}

                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Box>
      )}
    </Box>
  );
};

export default OJTHistory;
