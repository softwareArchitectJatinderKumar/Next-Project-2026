


"use client";
import CloseIcon from "@mui/icons-material/Close";
import React, { useState, useEffect } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  CardMedia,
  CardContent,
  IconButton,
} from "@mui/material";
import { useSession } from "next-auth/react";
import { useTheme } from "@mui/material/styles";
import  Grid from "@mui/material/Grid";
import { getHappeningAction } from "@/app/actions/homeAction/Happening/getHappeningAction";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import Link from "next/link";
import BlankCard from "@/app/components/shared/BlankCard";
import { IconX } from "@tabler/icons-react";


interface PopupProps {
  open: boolean;
  handleClose: () => void;
  title: string;
}

const HappeningPopup: React.FC<PopupProps> = ({ open, handleClose, title }) => {
  const { data: session } = useSession();
  const theme = useTheme();
  const [loading, setLoading] = useState<boolean>(true);
  const [placedata, setPlacedata] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const borderColor = theme.palette.divider;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getHappeningAction();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const ApiData1 = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(ApiData1);
        setPlacedata(parsedData);
      } catch (err) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    if (open) fetchData();
  }, [open]);

  return (
    
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="scroll-dialog-title"
      aria-describedby="scroll-dialog-description"
      PaperProps={{ sx: { width: "100%", height: "90%" } }}
      maxWidth="lg"

    >
      <DialogTitle sx={{
        textAlign: "center", display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        {title}


        <IconButton
          aria-label="close"
          color="primary"
          size="small"
          sx={{ p: 0.5, ml: "auto" }}
          onClick={() => handleClose()}
        >
          <CloseIcon />
        </IconButton>

      </DialogTitle>
      <DialogContent dividers sx={{ padding: 3 }}>
        <Scrollbar sx={{ height: "100%" }}>
          <Grid container spacing={3}>
            {placedata.map((item, index) => (
              <Grid size={{ lg: 4, sm: 4, xs: 12, md: 4 }} 
               
                key={index}
                // xs={12} // 1 column on small screens
                // sm={4}  // 3 cards per row on small screens
                // lg={4}  // 3 cards per row on large screens
              >
                <Link

                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none", color: "black" }}
                >
                  <BlankCard sx={{

                    transition: "transform 0.2s",
                    "&:hover": { transform: "scale(1.03)" },
                    height: "100%",
                  }}>
                    <Typography component="div"  >
                     
                      <CardMedia
                        component="img"
                        height="180"
                        image={item.imageName}
                        alt={item.title}
                        sx={{ borderTopLeftRadius: 2, borderTopRightRadius: 2 }}
                      />
                    </Typography>
                   
                    <CardContent sx={{ p: 3, pt: 2 }}>
                      <Typography variant="h6" sx={{ fontSize: "13px" }}>{item.title}</Typography>
                    </CardContent>
                  </BlankCard>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Scrollbar>
      </DialogContent>
      <DialogActions sx={{ display: "flex", justifyContent: "space-between" }}>

        <Button color="primary" sx={{ backgroundColor: "primary.main", color: "white" }} onClick={() => window.open("https://happenings.lpu.in/", "_blank")} >
          View More
        </Button>

        <Button color="primary" onClick={handleClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>





  );
};

export default HappeningPopup;


