"use client";

import {
  Box,
  Avatar,
  Typography,
  Chip,
  Dialog,
  useTheme,
  CircularProgress,
  Card,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import BusinessIcon from "@mui/icons-material/Business";
import { useEffect, useRef, useState } from "react";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { OJTCompanyDetailsView } from "@/app/actions/OJTDashboard/OJTCompanyDetailsView";
import TimelineWrapper from "../OJTtracking";
import JobDescriptionDetails from "../OJTJobdescription";
import Uploaddata from "../OJTUploaddocument";
import DriveDetails from "../Driveddetails";

interface CompanyDetailsProps {
  isOpen: boolean;
  closeModal: (data?: boolean) => void;
  request: any;
  regNo: any;
  // comNam:any;
  // data:any;


}

// const getStatusColor = (OJTStatus?: string) => {
//   const safeStatus =
//     typeof OJTStatus === "string" ? OJTStatus.toLowerCase() : "";
//   switch (safeStatus) {
//     case "approved":
//       return "success";
//     case "cancelled":
//       return "error";
//     case "deleted":
//       return "warning";
//     case "pending":
//       return "info";
//     default:
//       return "default";
//   }
// };

const ViewCompanyDetails: React.FC<CompanyDetailsProps> = ({
  isOpen,
  closeModal,
  request,
  regNo,
  // comNam
  // data
  
}) => {
  const theme = useTheme();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [companydetail, setCompanyDetail] = useState<any[]>([]);
  const isDataFetched = useRef(false);
  const { data: session } = useSession();
  // const [currentIndex, setCurrentIndex] = useState(0);







  const handleClose = () => {
    closeModal(false);
  };

  useEffect(() => {
    const fetchPlacementData = async () => {

      // if (!isOpen || !request || isDataFetched.current) return;

      try {
        setLoading(true);
        setError(null);

        const reqId = {
          RegNo: regNo.toString(),
          Id: request,
        };
        console.log("request id",reqId)


        if (!session?.user?.token) {
          throw new Error("Session or token is missing");
        }

        const splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(reqId);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
     

        const response = await OJTCompanyDetailsView(Data);
      
        if (response.status === "success") {
          const apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          console.log("api data",parsedData)

          setCompanyDetail(parsedData);
        
        } else {
          setError(response.message);
        }
      } 
      catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
        isDataFetched.current = true;
      }
    };

    fetchPlacementData();
  }, [isOpen, request, regNo, session]);


    const getStatusColor = (OJTStatus?: string) => {

  const safeStatus =
    typeof OJTStatus === "string" ? OJTStatus.toLowerCase() : "";
  switch (safeStatus) {
    case "approved":
      return "success";
    case "cancelled":
      return "error";
    // case "Deleted":
    //   return "warning";
    //    case "Disapprove":
    //   return "warning";
    // case "pending":
    //   return "info";
    // default:
    //   return "default";
  }
};

  


  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      scroll="paper"
      fullWidth
      maxWidth="lg"
      PaperProps={{
        sx: {
          width: { xs: "90%", md: "60%" },
          height: { md: "100%" },
        },
      }}
    >
      <Scrollbar sx={{ height: { xs: "300px", md: "900px" } }}>
        {/* Close Button */}
        <Box
          onClick={handleClose}
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            float: "right",
            marginRight: "10px",
            padding: "2px",
            color: "black",
            backgroundColor: "lightgrey",
            borderRadius: "50%",
            m: 2,
          }}
        >
          <CloseIcon sx={{ width: "15px", height: "15px" }} />
        </Box>

        <Box display="flex" justifyContent="space-between" alignItems="center" m={2}>
          <Typography variant="h6">Company Details</Typography>
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" m={4}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography color="error" m={2}>
            {error}
          </Typography>
        ) : companydetail.length === 0 ? (
          <Card>
            <Typography m={2}>No data available.</Typography>
          </Card>
        ) : (
          <>
            {companydetail.map((item, index) => (
              <Box key={index} mb={4} p={2} border="1px solid #eee" borderRadius="10px">
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="h6">Status:</Typography>
                  <Chip
                    label={item?.OJTStatus || "N/A"}
                    color={getStatusColor(item?.OJTStatus)}
                    size="small"
                  />
                </Box>

                <Box display="flex" alignItems="center" mt={2}>
                  <Avatar sx={{ bgcolor: "orange", mr: 2, width: 50, height: 50 }}>
                    <BusinessIcon sx={{ width: 35, height: 35 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle1">
                      <b>Company Name:</b> {item.CompanyName|| "N/A"}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ width: "100%", mt: 1 }}>
                  <DriveDetails
                    
                    details={item}
                  />
                </Box>

                <Box>
                  <TimelineWrapper details={item} />
                </Box>

                <Box>
                  <JobDescriptionDetails details={item} />
                </Box>

                <Box>
                  <Uploaddata details={item} />
                </Box>
              </Box>
            ))}
          </>
        )}
      </Scrollbar>
    </Dialog>
  );
};


export default ViewCompanyDetails;
