
"use client";

import { Box, Container, Typography, Grid, useTheme } from "@mui/material";
import { useEffect, useState, useRef, use } from "react";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import {
  getselectedcohortAction,
} from "@/app/actions/cohortAction/SelectCohortAction/getcohortnameAction";
import ExtIntRecords from "./ExtIntRecords";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import AppLoader from "../loader";
const SelectedCohorts = ({ onDataFetched }: any) => {
  const [selectedCohortIds, setSelectedCohortIds] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [Selectedcohort, setSelectedCohorts] = useState<any[]>([]);
  const { data: session } = useSession();
  const isDataFetched = useRef(false);
  const theme = useTheme();
  const [companiesData, setCompaniesData] = useState<any[]>([]);
  const fetchSelectedCohorts = async () => {
    // if (isDataFetched.current) return;
    if (!session?.user?.token) {
      throw new Error("Session or token missing");
    } else {
      try {
        setLoading(true);
        const formfields = {
          routeKey: "cohort.GetSelectedCohorts",
          method: "Get",
          body: {},
          IsFormData: false,
          IsQueryString: false,
        };

        let splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const response = await getselectedcohortAction(Data);
        if (response.status === "success") {
          let apiData2 = response.ApiData;
          const decrypted = decryptDataforResponse(apiData2, splitValue[1]);
          const parsed = JSON.parse(decrypted);
          setSelectedCohorts(parsed);
          const preselectedIds = parsed.map((cohort: { id: any; }) => cohort.id);
          setSelectedCohortIds(preselectedIds);  // Set preselected cohort IDs
        }
        else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
        isDataFetched.current = true;
      }
    }
  };
  useEffect(() => {
    if (session?.user?.token)
      fetchSelectedCohorts();

  }, [session?.user?.token]);

  return (
    <Box
      sx={{
        backgroundColor:
          theme.palette.mode == "light" ? "white" : "background.default",
      }}
    >
      <Container maxWidth="xl">
        {/* Cohort Grid */}
        <Grid container justifyContent='center' spacing={2} mb={4}>
          {Selectedcohort && Selectedcohort.length > 0 ? (
            Selectedcohort.map((cohort) => (
              <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }} mt={2} key={cohort.id}>
                <Box
                  sx={{
                    p: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 1,
                    boxShadow: theme.shadows[2],
                    backgroundColor: "primary.main",
                    color: "white",

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 80,
                    textAlign: "center",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      wordBreak: "break-word",
                      overflowWrap: "break-word",
                      whiteSpace: "normal",
                      fontWeight: 600,
                    }}
                  >
                    {cohort.cohortName}
                  </Typography>
                </Box>
              </Grid>

            ))
          ) : (
            <>
              {loading ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    py: 4,
                  }}
                >
                  <AppLoader />
                </Box>
              ) : (
                <Typography
                  variant="h6"
                  textAlign="center"
                  sx={{
                    py: 4,
                    color: "text.secondary",
                    fontWeight: 500,
                    letterSpacing: 0.5,
                  }}
                >
                  No data available
                </Typography>
              )}


            </>
          )}
        </Grid>
        {selectedCohortIds.length > 0 && (
          <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>
            <ExtIntRecords selectedCohortId={selectedCohortIds.join(",")}
            />
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default SelectedCohorts;
