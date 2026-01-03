import CustomCheckbox from "@/app/components/forms/theme-elements/CustomCheckbox";
import {
  Stack,
  Typography,
  FormControlLabel,
  Container,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Autocomplete,
  TextField,
  IconButton,
  useMediaQuery,
  Paper,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useEffect, useRef, useState } from "react";
import { fetchReasonData } from "@/app/actions/placementCourseDeregistration/fetchReasonData";
import { useRouter } from "next/navigation";
import { fetchStatusAndTpcInfo } from "@/app/actions/placementCourseDeregistration/fetchStatusAndTpcInfo";
import { saveNotIntrested } from "@/app/actions/placementCourseDeregistration/saveNotIntrested";
import theme from "@/utils/theme";
import { debug } from "console";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { parse } from "path";

type SnackbarData = { message: string; show: boolean };
type ReasonData = { reasonId: string; reason: string };
type PathwayData = { pathwayId: string; pathwayName: string };
type TcpApprovalStauts = {
  status: string;
  remarks: string;
  tcpUid: string;
  tcpName: string;
  tcpRoomNumber: string;
};

const DropdownContent = ({
  setIsDeregistered,
  setInstructionRead,
  setSnackBar,
  studentName,
}: {
  setIsDeregistered: (isDone: boolean) => void;
  setInstructionRead: (isDone: boolean) => void;
  setSnackBar: (data: SnackbarData) => void;
  studentName: string;
}) => {
  const router = useRouter();
  const [reasonData, setReasonData] = useState<ReasonData[] | undefined>();
  const [pathwayData, setPathwayData] = useState<PathwayData[] | undefined>();
  const [selectedReason, setSelectedReason] = useState<ReasonData | null>(null);
  const [selectedPathway, setSelectedPathway] = useState<PathwayData | null>(
    null
  );
  const [declarationOne, setDeclarationOne] = useState(false);
  const [declarationTwo, setDeclarationTwo] = useState(false);
  const [statusInfo, setStatusInfo] = useState<TcpApprovalStauts | null>(null);
  const isSmallScreen = useMediaQuery(theme.breakpoints.between("xs", "sm"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const { data: session } = useSession();
  const isDataFetched = useRef(false);

  useEffect(() => {
    const fetchingStatusAndTpcInfoData = async () => {
      if (isDataFetched.current) return;

      try {
        const response = await fetchStatusAndTpcInfo();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        if (response.status === "success") {
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setStatusInfo(parsedData[0]);
        } else if (response.status === "error") {
          setSnackBar({
            message: "Oops!! Failed to fetch the TCP information list.",
            show: true,
          });
        }
      } catch (err) {
        setSnackBar({
          message:
            "Oops!! Failed to fetch the TCP information list and exception occured.",
          show: true,
        });
      } finally {
        isDataFetched.current = true;
      }
    };
    fetchingStatusAndTpcInfoData();

    const fetchingReasonAndPathwayData = async () => {
      if (isDataFetched.current) return;
      try {
        const response = await fetchReasonData();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        if (response.status === "success") {
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          let reasons: ReasonData[] = [];

          let pathways: PathwayData[] = [];
          parsedData.forEach(
            (element: { type: string; reasonId: string; reason: string }) => {
              if (element.type == "Reason") {
                reasons.push({
                  reasonId: element.reasonId,
                  reason: element.reason,
                });
              }
              if (element.type == "Pathway") {
                pathways.push({
                  pathwayId: element.reasonId,
                  pathwayName: element.reason,
                });
              }
            }
          );
          setPathwayData(pathways.sort());
          setReasonData(reasons.sort());
        } else if (response.status === "error") {
          setSnackBar({
            message: "Oops!! Failed to fetch the Pathway and reason list ",
            show: true,
          });
        }
      } catch (err) {
        setSnackBar({
          message:
            "Oops!! Failed to fetch the Pathway and reason list and exception occured.",
          show: true,
        });
      }finally {
        isDataFetched.current = true;
      }
    };
    fetchingReasonAndPathwayData();
  }, []);

  async function handleSubmit() {
    if (!selectedReason) {
      setSnackBar({
        message: "Please select the reason first.",
        show: true,
      });
      return;
    }
    if (!selectedPathway) {
      setSnackBar({
        message: "Please select the pathway first.",
        show: true,
      });
      return;
    }
    if (!declarationOne || !declarationTwo) {
      setSnackBar({
        message: "Please check both the declarations first.",
        show: true,
      });
      return;
    }

    try {
      const response = await saveNotIntrested({
        reason: selectedReason.reasonId,
        pathway: selectedPathway.pathwayId,
      });
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      if (response.status === "success") {
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);

        if (parsedData[0].response == "Success") {
          setSnackBar({
            message:
              "Success! Your request for De-Registration from placement activities has been submitted successfully to your TPC.",
            show: true,
          });
          setIsDeregistered(true);
        } else {
          setSnackBar({
            message: "Oops!! Failed to save the request, Try again.",
            show: true,
          });
        }
      } else if (response.status === "error") {
        setSnackBar({
          message: "Oops!! Failed to save the request, Try again.",
          show: true,
        });
      }
    } catch (err) {
      setSnackBar({
        message:
          "Oops!! Failed to save the request, Try again. and exception occured.",
        show: true,
      });
    }
  }

  return (
    <Card sx={{ padding: 0 }} elevation={9} variant={"outlined"}>
      <CardHeader
        title={
          <Stack direction={"row"} sx={{ display: "flex" }}>
            <Typography variant="h5">Option selection</Typography>
            <IconButton
              sx={{ marginLeft: "auto" }}
              onClick={() => setInstructionRead(false)}
            >
              <ArrowBackIcon color="primary" />
            </IconButton>
          </Stack>
        }
      />
      <Divider />
      <CardContent>
        <Stack>
          <Stack gap={2}>
            {" "}
            <Typography textAlign="justify">
              In case you do not wish to participate in the placement related
              activities, then you need to{" "}
              <b>
                {" "}
                submit the request to your concerned Training and Placement
                Coordinator (TPC)
              </b>{" "}
              through this interface.
            </Typography>
            <Typography textAlign="justify">
              <b>Note:</b> After approval of your de-registration request, you
              shall{" "}
              <b>
                {" "}
                not be eligible for participation in any placement-related
                activities in future.
              </b>
            </Typography>
            <Typography variant="h6" textAlign="justify">
              Training and Placement Coordinator (TPC) Details:
            </Typography>
            <Grid container spacing={1} paddingX={2}>
              <Grid
                size={{
                  xs: 12,
                  md: 6,
                  lg: 4,
                }}
              >
                <Stack direction="row" gap={1}>
                  <Typography color="primary">TPC UID :</Typography>
                  <Typography>{statusInfo && statusInfo.tcpUid}</Typography>
                </Stack>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  md: 6,
                  lg: 4,
                }}
              >
                <Stack direction="row" gap={1}>
                  <Typography color="primary">TPC Name :</Typography>
                  <Typography>{statusInfo && statusInfo.tcpName}</Typography>
                </Stack>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  md: 6,
                  lg: 4,
                }}
              >
                <Stack direction="row" gap={1}>
                  <Typography color="primary">TPC Room Number :</Typography>
                  <Typography>
                    {statusInfo && statusInfo.tcpRoomNumber}
                  </Typography>
                </Stack>
              </Grid>
            </Grid>
            <Grid container spacing={2}>
              <Grid
                size={{
                  xs: 12,
                  md: 6,
                }}
                spacing={4}
              >
                <Stack gap={1}>
                  <Autocomplete
                    disablePortal
                    options={reasonData!}
                    getOptionLabel={(option) => option.reason}
                    isOptionEqualToValue={(option, value) =>
                      option.reasonId === value.reasonId
                    }
                    value={selectedReason}
                    onChange={(event, newValue) => setSelectedReason(newValue)}
                    sx={{ width: "100%" }}
                    renderInput={(params) => (
                      <TextField {...params} label="Reason" />
                    )}
                    slots={{
                      paper: Paper,
                    }}
                    slotProps={{
                      paper: {
                        elevation: 6,
                      },
                    }}
                  />
                </Stack>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  md: 6,
                }}
              >
                {" "}
                <Stack gap={1}>
                  <Autocomplete
                    disablePortal
                    options={pathwayData!}
                    getOptionLabel={(option) => option.pathwayName}
                    isOptionEqualToValue={(option, value) =>
                      option.pathwayId === value.pathwayId
                    }
                    value={selectedPathway}
                    onChange={(event, newValue) => setSelectedPathway(newValue)}
                    sx={{ width: "100%" }}
                    renderInput={(params) => (
                      <TextField {...params} label="Pathway" />
                    )}
                    slots={{
                      paper: Paper,
                    }}
                    slotProps={{
                      paper: {
                        elevation: 6,
                      },
                    }}
                  />
                </Stack>
              </Grid>
            </Grid>
            <Stack gap={2}>
              <FormControlLabel
                sx={{
                  display: "flex",
                  alignItems: isSmallScreen ? "start" : "center",
                }}
                control={
                  <CustomCheckbox
                    checked={declarationOne}
                    onChange={(e) => setDeclarationOne(e.target.checked)}
                    name="declaration-de-registration"
                    color="primary"
                  />
                }
                label={
                  <Typography textAlign="justify">
                    I <b>{studentName ? studentName : "(STUDENT NAME)"}</b>,
                    wish to de-register from placement elective courses and
                    other related activities.
                  </Typography>
                }
              />
              <FormControlLabel
                sx={{
                  display: "flex",
                  alignItems: isSmallScreen ? "start" : "center",
                }}
                control={
                  <CustomCheckbox
                    checked={declarationTwo}
                    onChange={(e) => setDeclarationTwo(e.target.checked)}
                    name="declaration-participation"
                    color="primary"
                  />
                }
                label={
                  <Typography textAlign="justify">
                    I understand that I shall not be allowed to participate in
                    any placement-related activity in the future.
                  </Typography>
                }
              />
              <Container
                sx={{
                  width: "100%",
                  display: "flex",
                  placeContent: "center",
                  marginY: 2,
                }}
              >
                <Button
                  variant="outlined"
                  color="primary"
                  sx={{
                    borderRadius: "8px",
                  }}
                  onClick={() => handleSubmit()}
                >
                  Submit
                </Button>
              </Container>
            </Stack>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};
export default DropdownContent;
