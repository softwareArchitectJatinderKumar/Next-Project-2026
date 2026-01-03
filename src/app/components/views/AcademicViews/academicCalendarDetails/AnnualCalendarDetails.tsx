"use client";
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  Icon,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import CardContainer from "../Templates/CardContainer";
import {
  AnnualInterFace,
} from "@/app/api/interfaces/academicaffair/academicCalendarDetails/interface";
import { IconX } from "@tabler/icons-react";
import Image from "next/image";
import { getCalenderPdfData } from "@/app/actions/academicActions/AcademicPDFfileCalendar";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";

const AnnualCalendarDetails = ({ Category }: { Category: string }) => {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
  const [pdfList, setPdflist] = useState<AnnualInterFace[]>([]);
  const getData = async () => {
    const response = await getCalenderPdfData();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    const filteredAnnualData = parsedData.filter(
      (item: AnnualInterFace) =>
        item.folderNameDisplay?.toLowerCase() === Category.toLowerCase()
    );
    setPdflist(filteredAnnualData);
  };
  useEffect(() => {
    if (session) getData();
  }, [session]);

  const handleOpen = (pdfPath: string) => {
    setSelectedPdf(pdfPath);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedPdf(null);
  };

  return (
    <>
      <br />
      <CardContainer>
        <Grid container spacing={2}>
          {pdfList.map((file, index) => (
            <Grid key={index} size={{ xs: 12, sm: 12, md: 6, lg: 4 }} sx={{ display: "flex" }} >
              <Card
                sx={{display: "flex",alignItems: { xs: "flex-start", sm: "center" },justifyContent: "space-between", flexDirection: { xs: "column", sm: "row" }, px: 2,
                  py: 1.5, ":hover": { boxShadow: 4 }, transition: "0.3s",height: "100%", }}>
                {/* Left Section */}
                <Stack direction="row" alignItems="center" spacing={1.5} sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ width: 32, height: 32, display: "flex", justifyContent: "center", alignItems: "center", }}>
                    <Image src="/images/backgrounds/PDF_file_icon.svg" alt="PDF" width={25} height={28}/>
                  </Box>
                  <Typography variant="body2" fontWeight="600" sx={{ display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 3,  overflow: "hidden", textOverflow: "ellipsis", }}>
                    {file.fileName.split("/").pop()}
                  </Typography>
                </Stack>
                <Button size="small" variant="contained" sx={{ borderRadius: 5, fontSize: "0.75rem", textTransform: "none", px: 2,alignSelf: { xs: "end", sm: "center" }, }}
                  onClick={() => handleOpen(file.fileUrl)}>
                  {" "} View
                </Button>
              </Card>
            </Grid>
          ))}
        </Grid>
      </CardContainer>
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xl">
        <DialogTitle sx={{ display: "flex",alignItems: "center", justifyContent: "space-between", bgcolor: "primary.main", color: "white", py: 1,  px: 2, }}>
          <Stack>
            <DialogTitle component="div">
              <Stack direction="row" alignItems="center" spacing={1}>
                <Image src="/images/backgrounds/PDF_file_icon.svg" alt="PDF" width={25} height={28}/>
                <Typography variant="h6" fontWeight={600}> PDF Preview{" "} </Typography>
              </Stack>
            </DialogTitle>
            {selectedPdf && (
              <Typography variant="body2" sx={{ ml: 1, display: { xs: "inline", sm: "inline", md: "none" }, fontSize: "0.85rem", fontWeight: 500, color: "white", wordBreak: "break-all", }}>
                ({selectedPdf.split("/").pop()})
              </Typography>
            )}
          </Stack>
          <IconButton onClick={handleClose}sx={{color: "white",transition: "transform 0.3s", ":hover": { transform: "rotate(180deg)" }, }}>
            <IconX size={25} stroke={5} />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 0 }}>
          {selectedPdf && ( <iframe src={selectedPdf} width="100%" height="600px" style={{ border: "none" }}/>)}
        </DialogContent>
      </Dialog>
    </>
  );
};
export default AnnualCalendarDetails;