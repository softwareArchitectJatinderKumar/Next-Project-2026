
"use client";

import { Box, Paper, Typography, useMediaQuery, useTheme } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import Loader from "./loader";
import { GetMoocMappedCourse } from "@/app/actions/MoocDataAction/MoocDataAction";
import { GetMoocMappedCourseResponse } from "./interfaces";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";



const MoocTerms = () => {
  const { data: session } = useSession();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isDataFetched = useRef(false);
  const [moocMappedCourse, setMoocMappedCourse] = useState<GetMoocMappedCourseResponse[]>(
    []
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // update - 08/12/2025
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
            routeKey: "mooc.GetMoocMappedCourse",
            method: "Get",
            body: {},
            IsFormData: false,
            IsQueryString: false
          };
          let splitValue = session.user.token.split("NEXT2121ANG");
          const credentialsJson = JSON.stringify(formfields);
          const { Data } = encryptData(credentialsJson, splitValue[1]);

          const [mappedResponse] = await Promise.all([GetMoocMappedCourse(Data)]);

          if (mappedResponse.status === "success") {
            const decryptedMappedData = decryptDataforResponse(
              mappedResponse.ApiData,
              splitValue[1]
            );
            const parsedMappedData = JSON.parse(decryptedMappedData);

            setMoocMappedCourse(parsedMappedData || []);
          } else {
            setError(mappedResponse.message);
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
      {loading ? (
        <Loader />
      ) : (
        <TableContainer
          component={Paper}
          sx={{ maxWidth: "100%", mx: 2, my: 4 }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{
                    fontSize: {
                      xs: "0.8rem",
                      sm: "1rem",
                      md: "1.2rem",
                      lg: "1.5rem",
                    },
                  }}
                >
                  <strong>Term</strong>
                </TableCell>
                {moocMappedCourse.map((terms, idx) => (
                  <TableCell key={idx} align="center">
                    <strong>{terms.term}</strong>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              <TableRow>
                <TableCell
                  sx={{
                    fontSize: {
                      xs: "0.6rem",
                      sm: "0.7rem",
                      md: "0.8rem",
                      lg: "0.9rem",
                    },
                  }}
                >
                  No of Courses Mapped
                </TableCell>
                {moocMappedCourse.map((term, idx) => (
                  <TableCell key={idx} align="center">
                    {term.coursesMapped}
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  );
};

export default MoocTerms;
