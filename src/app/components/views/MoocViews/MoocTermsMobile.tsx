
"use client";
import { Box, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import Loader from "./loader";
import { GetMoocMappedCourse } from "@/app/actions/MoocDataAction/MoocDataAction";
import { GetMoocMappedCourseResponse } from "./interfaces";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";




const MoocTermsMobile = () => {
  const { data: session } = useSession();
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
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {moocMappedCourse.map((terms, idx) => (
            <Box
              key={idx}
              sx={{
                border: "1px solid #ddd",
                borderRadius: 1,
                p: 2,
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  wordBreak: "break-word",
                  overflowWrap: "break-word",
                  fontSize: "13px",
                  fontWeight: "bold",
                  whiteSpace: "normal",
                }}
              >
                {terms.term || "-"}
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                    fontWeight: "bold",
                    fontSize: "13px",
                    whiteSpace: "normal",
                  }}
                >
                  No of Courses Mapped:
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                    fontSize: "13px",
                    whiteSpace: "normal",
                  }}
                >
                  {terms.coursesMapped || "-"}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </>
  );
};

export default MoocTermsMobile;
