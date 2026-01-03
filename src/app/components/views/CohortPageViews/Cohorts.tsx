"use client";
import {
  Box,
  Container,
  Typography,
  Grid,
  useTheme,
  Paper,
  Card,
} from "@mui/material";
import { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";
import SkillSources from "./SelectedSkillSource";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import {
  getcohortnameAction,
  GetStudentDetails,
} from "@/app/actions/cohortAction/SelectCohortAction/getcohortnameAction";
import SelectedCompanies from "./SelectedCompanies";
import SaveStudentCohorts from "./SaveStudentCohorts";
import AppLoader from "./loader";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { getStudentDetailsAction } from "@/app/actions/examination/AccCell/getstudentdetailsAction";
const Cohort = ({ onDataFetched }: any) => {
  const [selectedCohortIds, setSelectedCohortIds] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [cohort, setCohorts] = useState<any[]>([]);
  const [Selectedcohort, setSelectedCohorts] = useState<any[]>([]);
  const [SelectedStudent, setSelectedStudent] = useState<any[]>([]);
  const [StuDetail, setStuDetail] = useState<any[]>([]);
  const { data: session } = useSession();
  const isDataFetched = useRef(false);
  const theme = useTheme();
  const [companiesData, setCompaniesData] = useState<any[]>([]);


  const fetchCohorts = async () => {
    if (!session?.user?.token) {
      throw new Error("Session or token missing");
    } else {
      try {
        setLoading(true);
        let splitValue = session.user.token.split("NEXT2121ANG");
        const formfields_1 = {
          routeKey: "cohort.GetStudentDetails",
          method: "Get",
          body: {},
          IsFormData: false,
          IsQueryString: false,
        };
        const formfields_2 = {
          routeKey: "cohort.GetCohorts",
          method: "Get",
          body: {},
          IsFormData: false,
          IsQueryString: false,
        };

        const credentialsJson_1 = JSON.stringify(formfields_1);
        const credentialsJson_2 = JSON.stringify(formfields_2);
        const { Data: Data_1 } = encryptData(credentialsJson_1, splitValue[1]);
        const { Data: Data_2 } = encryptData(credentialsJson_2, splitValue[1]);


        const [res2, res1] = await Promise.all([
          GetStudentDetails(Data_1),
          getcohortnameAction(Data_2),
        ]);

    

        if (res2.status === "success") {
          const decrypted = decryptDataforResponse(res2.ApiData, splitValue[1]);
          const parsedData = JSON.parse(decrypted);
          setStuDetail(parsedData);
        } else setError(res2.message);



        if (res1.status === "success") {
          let apiData = res1.ApiData;
          const decrypted = decryptDataforResponse(apiData, splitValue[1]);
          const parsed = JSON.parse(decrypted);
          setCohorts(parsed);
        } else setError(res1.message);


      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
      }
    };
  }
  useEffect(() => {
    if (StuDetail) {
      const preselectedIds = StuDetail.map((cohort) => cohort.cohortIds);
      setSelectedCohortIds(preselectedIds);
      setSelectedCohorts(StuDetail);
      if (session?.user.token) {
        fetchCohorts()
      }
    }
  }, [session?.user?.token]);

  const handleCohortClick = (cohortId: string) => {
    setSelectedCohortIds(
      (prev) =>
        prev.includes(cohortId)
          ? prev.filter((id) => id !== cohortId)
          : [...prev, cohortId]
    );
  };



  const handleCompaniesDataChange = (data: any[]) => {
    setCompaniesData(data);
  };


  return (
    <>
      <Box
        sx={{
          backgroundColor:
            theme.palette.mode == "light" ? "white" : "background.default",
        }}
      >
        {/* <Grid size={{ xs: 12, sm: 6 }} container spacing={2} justifyContent='left'>
          <Typography
            variant="h4"
            sx={{
              mt: 2,
              pl: 2,
              color: "primary.main",
            }}
          >
            Cohort Information
          </Typography>
        </Grid> */}

        <Grid size={{ xs: 12, sm: 6 }} sx={{
          mb: 2, py: 1
        }} >
          {loading ? (
            <AppLoader />
          ) : StuDetail && StuDetail.length > 0 ? (
            StuDetail.map((item, index) => (
              <Grid container flexDirection='column' spacing={2} size={{ xs: 12 }} mb={3} key={index}>
                <Grid>
                  <Typography
                    variant="h4"
                    sx={{
                      pl: 2,
                      fontWeight: 700,
                      wordBreak: "break-word",
                      whiteSpace: "normal",
                      color: "primary.main",
                    }}
                  >
                    <strong> Pathways:</strong> {item.selectedPathways || "N/A"}
                  </Typography>
                </Grid>

                <Grid>
                  <Typography
                    variant="h6"
                    sx={{
                      color: "text.secondary",
                      pl: 2,
                    }}

                  >
                    <strong> Cohorts:</strong> {item.selectedCohorts || "N/A"}
                  </Typography></Grid>

                <Grid>
                  {
                    item.message && (
                      <Typography
                        variant="h6"
                        sx={{
                          color: "success.main",
                          pl: 2
                        }}
                      >
                        {item.message}
                      </Typography>
                    )
                  }
                </Grid>
              </Grid>
            ))
          ) : (
            <Typography
              textAlign="center"
              sx={{ padding: "10px", color: "text.secondary" }}
            >
              No data available
            </Typography>
          )}
        </Grid>
      </Box >

      {cohort && cohort.length > 0 && (
        <Box
          sx={{
            backgroundColor:
              theme.palette.mode === "light" ? "white" : "background.default",
          }}
        >


          <Grid
            container
            spacing={2}
            mt={2}
            sx={{ px: 2, py: 2 }}
          >
            {cohort.map((item, idx) => (
              <Grid
                key={idx}
                size={{ xs: 12, sm: 6 }}
                display="flex"
                justifyContent='center'
                alignItems='center'
              >
                <Box
                  sx={{
                    flex: 1,
                    p: 2,
                    border: "2px solid",
                    borderColor: selectedCohortIds.includes(item.id)
                      ? "primary.main"
                      : "divider",
                    borderRadius: 2,
                    textAlign: "center",
                    boxShadow: theme.shadows[2],
                    backgroundColor: selectedCohortIds.includes(item.id)
                      ? "primary.light"
                      : "transparent",
                    color: selectedCohortIds.includes(item.id) ? "primary.dark" : "inherit",
                    cursor: "pointer",
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: theme.shadows[4],
                    },
                  }}
                  onClick={() => handleCohortClick(item.id)}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      wordBreak: "break-word",
                      overflowWrap: "break-word",
                      whiteSpace: "normal",
                    }}
                  >
                    {item.cohortName}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>


          {selectedCohortIds.length > 0 && (
            <Grid container spacing={6}>
              <Grid size={{ xs: 12 }}>
                <SkillSources
                  selectedCohortId={
                    selectedCohortIds.join(",") ||
                    Selectedcohort.map((selected) => selected.id).join(",")
                  }
                />
              </Grid>

              {/* Selected Companies */}
              <Grid size={{ xs: 12 }}>
                <SelectedCompanies
                  selectedCohortId={selectedCohortIds.join(",")}
                  onCompaniesDataChange={handleCompaniesDataChange}
                />
              </Grid>

              {selectedCohortIds?.length > 0 && companiesData?.length > 0 && (
                <Grid size={{ xs: 12 }}>
                  <SaveStudentCohorts
                    companiesData={companiesData}
                    Selectedcohort={Selectedcohort}
                    onDataFetched={fetchCohorts}
                  />
                </Grid>
              )}
            </Grid>
          )}
        </Box>
      )
      }

      {
        loading && (
          <AppLoader />
        )
      }
    </>
  );
};

export default Cohort;
