"use client";
import React from "react";
import Image from "next/image";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import DashboardCard from "@/app/components/shared/DashboardCard";
import { Stack, alpha } from "@mui/material";
import { Avatar, Divider, Chip } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import BlockIcon from "@mui/icons-material/Block";

interface Props {
  Defaulter: any[];
}

const StudentDefaulter = ({ Defaulter = [] }: Props) => {
  if (Defaulter.length === 0) return null;

  return (
    <Box sx={{ textAlign: "center", py: 1 }}>
      {/* Header Section */}

      <Image
        src={`/images/backgrounds/StudentDefaultM.svg`}
        alt="Not Found"
        width={350}
        height={350}
        style={{ width: "100%", maxWidth: "500px", maxHeight: "500px" }}
      />

      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        justifyContent="center"
        sx={{ mb: 2 }}
      >
        <Avatar
          sx={{
            width: 32,
            height: 32,
            bgcolor: (theme) => alpha(theme.palette.error.main, 0.1),
            color: "error.main",
          }}
        >
          <BlockIcon sx={{ fontSize: 40 }} />
        </Avatar>
        <Typography variant="h5" fontWeight={700} color="text.primary">
          Result Block
        </Typography>
      </Stack>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mb: 4, maxWidth: 600, mx: "auto" }}
      >
        Please review the details below and contact the appropriate office for
        assistance.
      </Typography>

      {/* <Divider sx={{ mb: 4 }} /> */}

      {/* Defaulter Items */}
      <Stack spacing={2} sx={{ maxWidth: 800, mx: "auto" }}>
        {Defaulter.map((item, index) => (
          <Paper
            key={index}
            elevation={0}
            sx={{
              p: 2,
              border: 1,
              borderColor: "divider",
              borderRadius: 1,
              transition: "all 0.3s ease",
             
            }}
          >
            <Stack spacing={2}>
              {/* Icon and Title Row */}
              <Stack direction="row" spacing={2} alignItems="flex-start">
                <Avatar
                  variant="rounded"
                  sx={{
                    bgcolor: item.lightcolor || alpha("#f44336", 0.1),
                    color: item.color || "error.main",
                    width: 48,
                    height: 48,
                  }}
                >
                  {item.icon || <BlockIcon />}
                </Avatar>

                <Box sx={{ flex: 1, textAlign: "left" }}>
                  {/* <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{ mb: 1 }}
                      >
                        <Chip
                          label="Action Required"
                          size="small"
                          color="error"
                          sx={{ fontWeight: 600 }}
                        />
                      </Stack> */}

                  <Typography
                    variant="h6"
                    fontWeight={600}
                    color="text.primary"
                    gutterBottom
                  >
                    {item.Description || "Clearance Pending"}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="flex-start"
                    sx={{ mt: 1.5 }}
                  >
                    <InfoOutlinedIcon
                      sx={{
                        fontSize: 18,
                        color: "primary.main",
                        mt: 0.3,
                      }}
                    />
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ lineHeight: 1.6 }}
                    >
                      For more information or assistance, kindly contact the{" "}
                      <Box
                        component="span"
                        sx={{
                          fontWeight: 600,
                          color: "primary.main",
                        }}
                      >
                        {item.OfficeAddress || "the respective department"}
                      </Box>{" "}
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Stack>

      {/* Footer Note */}
      {/* <Box
            sx={{
              mt: 5,
              p: 3,
              bgcolor: (theme) => alpha(theme.palette.info.main, 0.05),
              borderRadius: 2,
              maxWidth: 800,
              mx: "auto",
            }}
          >
            <Typography variant="body2" color="text.secondary">
              <strong>Need Help?</strong> If you believe this is an error or
              need immediate assistance, please contact your academic advisor or
              the student services office.
            </Typography>
          </Box> */}
    </Box>
  );
};

export default StudentDefaulter;
