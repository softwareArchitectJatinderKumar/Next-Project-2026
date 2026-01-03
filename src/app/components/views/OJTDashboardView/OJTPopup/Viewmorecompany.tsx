

// "use client";
// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Dialog,
//   Divider,
//   Grid,
//   Chip,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import Scrollbar from "@/app/components/custom-scroll/Scrollbar";

// import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
// import TextSnippetOutlinedIcon from "@mui/icons-material/TextSnippetOutlined";
// import RunningWithErrorsOutlinedIcon from "@mui/icons-material/RunningWithErrorsOutlined";
// import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";

// interface OJTGuidelineProps {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
//   companies: any[]; 
// }

// const iconStyle = {
//   p: 1,
//   borderRadius: "50%",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
//   width: 20,
//   height: 20,
// };

// const Viewmorecompany: React.FC<OJTGuidelineProps> = ({ isOpen, closeModal, companies }) => {
//   if (!isOpen) return null;
//   console.log("company",companies)
//  const [filterStatus, setFilterStatus] = useState<string>("");
//   const handleClose = () => {
//     closeModal(false);
//   };
//   const getCategoryColor = (category: string) => {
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

//   const filteredData = companies.filter((item) =>
//     filterStatus
//       ? item.ApprovalAction.toLowerCase() === filterStatus.toLowerCase()
//       : true
//   );

  
//   const getStatusColor = (OJTStatus: string | undefined) => {
//     switch (OJTStatus?.toLowerCase?.()) {
//       case "approved":
//         return { bgcolor: "success.light", color: "success.main" };
//       case "cancelled":
//         return { bgcolor: "error.light", color: "error.main" };
//       // case "pending":
//       //   return { bgcolor: "error.light", color: "error.main" };
//       default:
//         return { bgcolor: "info.light", color: "text.primary" };
//     }
//   };

//   return (
//     <Dialog
//       open={isOpen}
//       onClose={handleClose}
//       scroll="paper"
//       fullWidth
//       maxWidth="lg"
//       PaperProps={{
//         sx: {
//           width: { xs: "90%", md: "40%" },
//           height: { md: "85%", xs: "80%" },
//         },
//       }}
//     >
//       <Scrollbar sx={{ height: { xs: "400px", md: "700px" } }}>
//         <Box sx={{ display: "flex", justifyContent: "space-between" }}>
//           <Typography variant="h5" sx={{ m: "10px" }}>All company details</Typography>
//           <Box
//             onClick={handleClose}
//             sx={{
//               display: "inline-flex",
//               alignItems: "center",
//               justifyContent: "center",
//               cursor: "pointer",
//               marginTop: "-20px",
//               marginRight: "10px",
//               padding: "2px",
//               borderRadius: "50%",
//             }}
//           >
//             <CloseIcon sx={{ width: "15px", height: "15px" }} />
//           </Box>
//         </Box>
//         <Divider />

//           <Box
//                     sx={{
//                       display: { xs: "none", sm: "flex" },
//                       gap: 1,
//                       mb: 2,
//                       mt:5,
//                       justifyContent: "center",
//                       flexWrap: "wrap",
//                     }}
//                   >
//                     {[, "Disapproved", "Deleted", ].map(
//                       (status) => (
//                         <Chip
//                           key={status}
//                           label={status}
//                           onClick={() => setFilterStatus(status)}
//                           color={
//                             getCategoryColor(status) as
//                               | "default"
//                               | "success"
//                               | "error"
//                               | "primary"
//                           }
//                           variant={
//                             filterStatus === status ? "filled" : "outlined"
//                           }
//                           sx={{
//                             cursor: "pointer",
//                             fontWeight: "bold",
//                           }}
//                         />
//                       )
//                     )}
//                     <Chip
//                       label="Clear"
//                       onClick={() => setFilterStatus("")}
//                       variant="outlined"
//                       sx={{ cursor: "pointer", fontWeight: "bold" }}
//                     />
//                   </Box>
        

//         {filteredData.map((company, idx) => (
//           <Box key={idx} mt={2} mb={3} sx={{ borderBottom: "1px solid #ddd", pb: 2 }}>
//            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} p={4}>
//   <Typography variant="h6">
//     {company.CompanyName}
//   </Typography>

//   <Box
//     bgcolor={getStatusColor(company.OJTStatus).bgcolor}
//     color={getStatusColor(company.OJTStatus).color}
//     fontSize="12px"
//     p="0px 4px"
//     border="1px solid"
//     borderRadius={2}
//   >
//     {company.OJTStatus}
//   </Box>
// </Box>


//             {/* First Row */}
//             <Grid container spacing={1} mt={2} sx={{ ml: { xs: "15px" } }}>
//               <Grid xs={6} md={3} sx={{p:"5px"}}>
//                 <Box display="flex" flexDirection="column" gap={0.5}>
//                   <Box display="flex" alignItems="center" gap={1}>
//                     <Box sx={iconStyle}>
//                       <AssignmentOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
//                     </Box>
//                     <Typography variant="body1" fontWeight="bold">Request ID</Typography>
//                   </Box>
//                   <Typography variant="body2" sx={{ pl: 4 }}>
//                     {company?.RequestId || "N/A"}
//                   </Typography>
//                 </Box>
//               </Grid>

//               <Grid xs={6} md={3}>
//                 <Box display="flex" flexDirection="column" gap={0.5}>
//                   <Box display="flex" alignItems="center" gap={1}>
//                     <Box sx={iconStyle}>
//                       <AssignmentOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
//                     </Box>
//                     <Typography variant="body1" fontWeight="bold">Drive ID</Typography>
//                   </Box>
//                   <Typography variant="body2" sx={{ pl: 4 }}>
//                     {(company?.OfferType?.toLowerCase?.() || "") === "internship"
//                       ? "N/A"
//                       : company?.Driveid || 'N/A'}
//                   </Typography>
//                 </Box>
//               </Grid>

//               <Grid xs={6} md={3}>
//                 <Box display="flex" flexDirection="column" gap={0.5}>
//                   <Box display="flex" alignItems="center" gap={1}>
//                     <Box sx={iconStyle}>
//                       <AssignmentOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
//                     </Box>
//                     <Typography variant="body1" fontWeight="bold">Offer Source</Typography>
//                   </Box>
//                   <Typography variant="body2" sx={{ pl: 4 }}>
//                     {company?.OfferSource || "N/A"}
//                   </Typography>
//                 </Box>
//               </Grid>

//               <Grid xs={6} md={3}>
//                 <Box display="flex" flexDirection="column" gap={0.5}>
//                   <Box display="flex" alignItems="center" gap={1}>
//                     <Box sx={iconStyle}>
//                       <TextSnippetOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
//                     </Box>
//                     <Typography variant="body1" fontWeight="bold">Offer Type</Typography>
//                   </Box>
//                   <Typography variant="body2" sx={{ pl: 4 }}>
//                     {company?.OfferType || "N/A"}
//                   </Typography>
//                 </Box>
//               </Grid>
//             </Grid>

//             {/* Second Row */}
//             <Grid container spacing={1} sx={{ ml: { xs: "15px" }, mt: 2 }}>
//               <Grid xs={6} md={3}>
//                 <Box display="flex" flexDirection="column" gap={0.5}>
//                   <Box display="flex" alignItems="center" gap={1}>
//                     <Box sx={iconStyle}>
//                       <RunningWithErrorsOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
//                     </Box>
//                     <Typography variant="body1" fontWeight="bold">Duration</Typography>
//                   </Box>
//                   <Typography variant="body2" sx={{ pl: 4 }}>
//                     {company?.Duration || "N/A"}
//                   </Typography>
//                 </Box>
//               </Grid>

//               <Grid xs={6} md={3}>
//                 <Box display="flex" flexDirection="column" gap={0.5}>
//                   <Box display="flex" alignItems="center" gap={1}>
//                     <Box sx={iconStyle}>
//                       <AssignmentOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
//                     </Box>
//                     <Typography variant="body1" fontWeight="bold">Start Date</Typography>
//                   </Box>
//                   <Typography variant="body2" sx={{ pl: 4 }}>
//                     {company?.OJTStartDate?.split('T')[0] || "N/A"}
//                   </Typography>
//                 </Box>
//               </Grid>

//               <Grid xs={6} md={3}>
//                 <Box display="flex" flexDirection="column" gap={0.5}>
//                   <Box display="flex" alignItems="center" gap={1}>
//                     <Box sx={iconStyle}>
//                       <AssignmentOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
//                     </Box>
//                     <Typography variant="body1" fontWeight="bold">End Date</Typography>
//                   </Box>
//                   <Typography variant="body2" sx={{ pl: 4 }}>
//                     {company?.OJTEndDate?.split('T')[0] || "N/A"}
//                   </Typography>
//                 </Box>
//               </Grid>

//               <Grid xs={6} md={3}>
//                 <Box display="flex" flexDirection="column" gap={0.5}>
//                   <Box display="flex" alignItems="center" gap={1}>
//                     <Box sx={iconStyle}>
//                       <ReceiptOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
//                     </Box>
//                     <Typography variant="body1" fontWeight="bold">Action Required</Typography>
//                   </Box>
//                   <Typography variant="body2" sx={{ pl: 4 }}>
//                     {company?.ActionRequired || "N/A"}
//                   </Typography>
//                 </Box>
//               </Grid>
//             </Grid>
//           </Box>
//         ))}
//       </Scrollbar>
//     </Dialog>
//   );
// };

// export default Viewmorecompany;



"use client";
import React, { useState } from "react";
import {
  Box,
  Typography,
  Dialog,
  Divider,
  Grid,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";

import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import TextSnippetOutlinedIcon from "@mui/icons-material/TextSnippetOutlined";
import RunningWithErrorsOutlinedIcon from "@mui/icons-material/RunningWithErrorsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";

interface OJTGuidelineProps {
  isOpen: boolean;
  closeModal: (data?: boolean) => void;
  companies: any[];
}

const iconStyle = {
  p: 1,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 20,
  height: 20,
};

const Viewmorecompany: React.FC<OJTGuidelineProps> = ({ isOpen, closeModal, companies }) => {
  if (!isOpen) return null;

  const [filterStatus, setFilterStatus] = useState<string>("");

  const handleClose = () => {
    closeModal(false);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Approved":
        return "success";
      case "Disapproved":
      case "Deleted":
        return "error";
      case "Pending":
        return "primary";
      case "Exemption":
        return "default";
      default:
        return "default";
    }
  };

  // ✅ Filtering only by OJTStatus
  const filteredData = companies
    .filter(
      (item) =>
        item?.OJTStatus?.toLowerCase() === "disapproved" ||
        item?.OJTStatus?.toLowerCase() === "deleted"
    )
    .filter((item) =>
      filterStatus
        ? item.OJTStatus?.toLowerCase() === filterStatus.toLowerCase()
        : true
    );

  const getStatusColor = (OJTStatus: string | undefined) => {
    switch (OJTStatus?.toLowerCase?.()) {
      case "approved":
        return { bgcolor: "success.light", color: "success.main" };
      case "disapproved":
      case "deleted":
        return { bgcolor: "error.light", color: "error.main" };
      default:
        return { bgcolor: "info.light", color: "text.primary" };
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
          width: { xs: "90%", md: "75%" },
          height: { md: "95%", xs: "80%" },
        },
      }}
    >
      <Scrollbar sx={{ height: { xs: "400px", md: "700px" } }}>
       
           <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 3,
            py: 2,
          }}
        >
          <Typography variant="h5" fontWeight={700}>
           All company details
          </Typography>

          <Box
            onClick={handleClose}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              p: 0.8,
              borderRadius: "50%",
              transition: "background 0.2s",
              "&:hover": { backgroundColor: "action.hover" },
            }}
          >
            <CloseIcon sx={{ width: 28, height: 28 }} />
          </Box>
        </Box>
        <Divider />

        {/* Filter Chips */}
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            gap: 1,
            mb: 2,
            mt: 5,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {["Disapproved", "Deleted"].map((status) => (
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
              variant={filterStatus === status ? "filled" : "outlined"}
              sx={{
                cursor: "pointer",
                fontWeight: "bold",
              }}
            />
          ))}
          <Chip
            label="Clear"
            onClick={() => setFilterStatus("")}
            variant="outlined"
            sx={{ cursor: "pointer", fontWeight: "bold" }}
          />
        </Box>

        {/* Company List */}
        {filteredData.map((company, idx) => (
          <Box key={idx} mt={2} mb={3} sx={{ borderBottom: "1px solid #ddd", pb: 2 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} p={2}>
              <Typography variant="h6">
                {company.CompanyName}
              </Typography>
              <Box
                bgcolor={getStatusColor(company.OJTStatus).bgcolor}
                color={getStatusColor(company.OJTStatus).color}
                fontSize="12px"
                p="0px 4px"
                border="1px solid"
                borderRadius={2}
              >
                {company.OJTStatus}
              </Box>
            </Box>

            {/* First Row */}
            <Grid container spacing={1} mt={2}   justifyContent="space-evenly" p={1} pl={5}>
              <Grid size={{ xs: 6, sm: 6, md: 3 }} >
                <Box display="flex" flexDirection="column" gap={0.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={iconStyle}>
                      <AssignmentOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
                    </Box>
                    <Typography variant="body1" fontWeight="bold">Request ID</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ pl: 4 }}>
                    {company?.RequestId || "N/A"}
                  </Typography>
                </Box>
              </Grid>

              <Grid size={{ xs: 6, sm: 6, md: 3 }} >
                <Box display="flex" flexDirection="column" gap={0.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={iconStyle}>
                      <AssignmentOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
                    </Box>
                    <Typography variant="body1" fontWeight="bold">Drive ID</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ pl: 4 }}>
                    {(company?.OfferType?.toLowerCase?.() || "") === "internship"
                      ? "N/A"
                      : company?.Driveid || 'N/A'}
                  </Typography>
                </Box>
              </Grid>

              <Grid size={{ xs: 6, sm: 6, md: 3 }} >
                <Box display="flex" flexDirection="column" gap={0.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={iconStyle}>
                      <AssignmentOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
                    </Box>
                    <Typography variant="body1" fontWeight="bold">Offer Source</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ pl: 4 }}>
                    {company?.OfferSource || "N/A"}
                  </Typography>
                </Box>
              </Grid>

              <Grid size={{ xs: 6, sm: 6, md: 3 }} >
                <Box display="flex" flexDirection="column" gap={0.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={iconStyle}>
                      <TextSnippetOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
                    </Box>
                    <Typography variant="body1" fontWeight="bold">Offer Type</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ pl: 4 }}>
                    {company?.OfferType || "N/A"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>

            {/* Second Row */}
            <Grid container spacing={1} sx={{ mt: 2 }} justifyContent="space-evenly" p={1} pl={5}>
              <Grid size={{ xs: 6, sm: 6, md: 3 }} >
                <Box display="flex" flexDirection="column" gap={0.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={iconStyle}>
                      <RunningWithErrorsOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
                    </Box>
                    <Typography variant="body1" fontWeight="bold">Duration</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ pl: 4 }}>
                    {company?.Duration || "N/A"}
                  </Typography>
                </Box>
              </Grid>

              <Grid size={{ xs: 6, sm: 6, md: 3 }} >
                <Box display="flex" flexDirection="column" gap={0.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={iconStyle}>
                      <AssignmentOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
                    </Box>
                    <Typography variant="body1" fontWeight="bold">Start Date</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ pl: 4 }}>
                    {company?.OJTStartDate?.split('T')[0] || "N/A"}
                  </Typography>
                </Box>
              </Grid>

              <Grid size={{ xs: 6, sm: 6, md: 3 }} >
                <Box display="flex" flexDirection="column" gap={0.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={iconStyle}>
                      <AssignmentOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
                    </Box>
                    <Typography variant="body1" fontWeight="bold">End Date</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ pl: 4 }}>
                    {company?.OJTEndDate?.split('T')[0] || "N/A"}
                  </Typography>
                </Box>
              </Grid>

              <Grid size={{ xs: 6, sm: 6, md: 3 }} >
                <Box display="flex" flexDirection="column" gap={0.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={iconStyle}>
                      <ReceiptOutlinedIcon sx={{ color: "#0074BA", width: 26, mt: 2 }} />
                    </Box>
                    <Typography variant="body1" fontWeight="bold">Action Required</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ pl: 4 }}>
                    {company?.ActionRequired || "N/A"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        ))}
      </Scrollbar>
    </Dialog>
  );
};

export default Viewmorecompany;
