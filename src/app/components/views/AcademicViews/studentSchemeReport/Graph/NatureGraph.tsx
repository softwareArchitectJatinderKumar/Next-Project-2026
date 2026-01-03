"use client";
import * as React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  Label,
  LabelList,
} from "recharts";
import {
  useTheme,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useMediaQuery,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import CustomTooltip from "./CustomTooltip";
import { getNatureGraphData } from "@/app/actions/academicActions/studentProgramScheme";
import { NatureGraphInterface } from "@/app/api/interfaces/academicaffair/studentSchemeReport/interface";
export default function NatureGraph() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const { data: session } = useSession();
  const [getNature, setNature] = React.useState<NatureGraphInterface[]>([]);
  const getNatureData = async () => {
    const response = await getNatureGraphData();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setNature(parsedData);
  };
  React.useEffect(() => {
    if (session) getNatureData();
  }, [session]);

  return (
    <Accordion defaultExpanded>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          📊 Program Structure (Course Nature %)
        </Typography>
      </AccordionSummary>

      <AccordionDetails>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={getNature} margin={{ top: 20, right: 30, bottom: 5 }}>
            <XAxis dataKey="name" stroke="#000" style={{ fontSize: "14px" }} />
            <YAxis
              stroke="#000"
              style={{ fontSize: "14px" }}
              domain={[0, Math.max(...getNature.map((item) => item.total))]}
            >
              <Label
                value="Percentage"
                angle={-90}
                position="insideLeft"
                offset={10}
                style={{
                  textAnchor: "middle",
                  fill: "#000",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              />
            </YAxis>

            <Tooltip
              content={(props) => {
                const copiedPayload = props.payload ? [...props.payload] : undefined;
                return (
                  <CustomTooltip
                    active={props.active}
                
                    payload={copiedPayload}
                    dataname={props.payload?.[0]?.payload?.natureName || ""}
                    count={props.payload?.[0]?.payload?.count || 0}
                    total={props.payload?.[0]?.payload?.total || 0}
                  />
                );
              }}
            />
            <Bar dataKey="count" barSize={55}>
              {!isSmallScreen && (
                <LabelList
                  dataKey="count"
                  position="top"
                  style={{
                    fill: theme.palette.text.primary,
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                />
              )}
              {getNature.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={theme.palette.primary.main} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        <Typography
          variant="caption"
          align="center"
          display="block"
          sx={{ mt: 1, color: "text.secondary" }}
        >
          Each bar represents the contribution of a course category in %
        </Typography>
      </AccordionDetails>
    </Accordion>
  );
}
