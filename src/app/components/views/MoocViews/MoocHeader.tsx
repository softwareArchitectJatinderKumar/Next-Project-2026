
"use client";

import { Box, Card, Grid, Typography, Link } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import Loader from "./loader";
import { GetMoocSettings } from "@/app/actions/MoocDataAction/MoocDataAction";
import { MoocDate } from "./interfaces";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";


const MoocHeader = () => {
  const { data: session } = useSession();
  const isDataFetched = useRef(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [moocDates, setMoocDates] = useState<MoocDate | null>(null);

// Update - 08/12/2025
  useEffect(() => {
    isDataFetched.current = false;

    const fetchData = async () => {
      if (isDataFetched.current) return;

      if (!session?.user?.token) {
        throw new Error("Session or token is missing");
      } else {
        try {
          setLoading(true);
          const formfields = {
            routeKey: "mooc.GetMoocSettings",
            method: "Get",
            body: {
            },
            IsFormData: false,
            IsQueryString: false
          }
          let splitValue = session.user.token.split("NEXT2121ANG");
          const credentialsJson = JSON.stringify(formfields);
          const { Data } = encryptData(credentialsJson, splitValue[1]);
          const [dateResponse] = await Promise.all([GetMoocSettings(Data)]);


          if (dateResponse.status === "success") {
            const decryptedDateData = decryptDataforResponse(
              dateResponse.ApiData,
              splitValue[1]
            );

            const parsedDateData = JSON.parse(decryptedDateData);

            setMoocDates(parsedDateData[0]);
          } else {
            setError(dateResponse.message);
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally {
          setLoading(false);
          isDataFetched.current = true;
        }
      }
    }

    if (session?.user?.token) {
      fetchData();
    }
  }, [session]);

  return (
    <>
      <Grid container spacing={2}>
        <Card>
          {/* -------------------- HEADING--------------------*/}
          <Typography
            sx={{
              textAlign: "center",
              mb: 4,
              fontSize: {
                xs: "1.2rem",
                sm: "1.4rem",
                md: "1.6rem",
                lg: "1.8rem",
              },
              wordWrap: "break-word",
              fontWeight: "bold",
            }}
          >
            MOOC/ Certifications
          </Typography>
          {/* --------------------IMPORTANT POINTS:-------------------- */}
          <Box>
            {/* Heading */}
            <Typography
              variant="h5"
              sx={{
                fontSize: {
                  xs: ".9rem",
                  sm: "1rem",
                  md: "1.2rem",
                  lg: "1.4rem",
                },
                mb: 3,
              }}
            >
              Important Points:
            </Typography>

            {/* Point 1 */}
            <Typography
              variant="h6"
              sx={{
                fontSize: {
                  xs: ".8rem",
                  sm: ".8.5rem",
                  md: ".9rem",
                  lg: "1rem",
                },
                mb: 2,
              }}
            >
              1. Step-by-step guidelines for MOOC /Online Certificate
              Courses.&nbsp;
              <Link
                component={NextLink}
                href="https://ums.lpu.in/lpuums/Static%20Information/stepbystepMooc.pdf"
                underline="hover"
                color="primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Please Click
              </Link>
            </Typography>

            {/* Point 2 */}
            <Typography
              variant="h6"
              sx={{
                fontSize: {
                  xs: ".8rem",
                  sm: ".8.5rem",
                  md: ".9rem",
                  lg: "1rem",
                },
                mb: 2,
              }}
            >
              2. Guidelines for academic benefit after successful completion of
              the MOOCs/Certification.&nbsp;
              <Link
                component={NextLink}
                href="https://ums.lpu.in/lpuums/Static%20Information/AcademicBenefits.pdf"
                underline="hover"
                color="primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Please Click
              </Link>
            </Typography>

            {/* Point 3 */}
            <Typography
              variant="h6"
              sx={{
                fontSize: {
                  xs: ".8rem",
                  sm: ".8.5rem",
                  md: ".9rem",
                  lg: "1rem",
                },
                mb: "30px",
              }}
            >
              3. For any query regarding Academic Benefits against MOOCs,
              students can either contact the concerned HOD or raise the query
              through RMS.
            </Typography>
          </Box>
          {/* --------------------DATE AND TIME-------------------- */}
          {loading ? (
            <Loader />
          ) : (
            <Grid
              container
              spacing={2}
              size={{ xs: 12 }}
              sx={{ display: "flex" }}
            >
              <Grid
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  border: "1px solid black ",
                  borderRadius: "5px",
                  px: 2,
                  py: 1.5,
                  borderStyle: "none",
                  boxShadow: "0 1px 5px rgba(0, 0, 0, 0.16)",
                }}
                size={{ xs: 12, sm: 6 }}
              >
                <Typography>
                  <strong>Start Date:</strong> {moocDates?.startDate || "N/A"}
                </Typography>
              </Grid>
              <Grid
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  border: "1px solid black ",
                  borderRadius: "5px",
                  px: 2,
                  py: 1.5,
                  borderStyle: "none",
                  boxShadow: "0 1px 5px rgba(0, 0, 0, 0.16)",
                }}
                size={{ xs: 12, sm: 6 }}
              >
                <Typography>
                  <strong>End Date:</strong> {moocDates?.endDate || "N/A"}
                </Typography>
              </Grid>
            </Grid>
          )}
        </Card>
      </Grid>
    </>
  );
};
export default MoocHeader;
