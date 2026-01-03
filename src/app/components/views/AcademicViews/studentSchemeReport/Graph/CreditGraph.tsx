"use client";
import * as React from "react";
import {
  useTheme,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  ResponsiveContainer,
  Label,
  LabelList,
} from "recharts";

import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import CustomTooltip from "./CustomTooltip";
import { getCreditGraphData } from "@/app/actions/academicActions/studentProgramScheme";
import { CreditGraphInterface } from "@/app/api/interfaces/academicaffair/studentSchemeReport/interface";


export default function CreditGraph() {
  const theme = useTheme();

  const { data: session } = useSession();
  const [getCredit, setCredit] = React.useState<CreditGraphInterface[]>([]);
  const getCreditData = async () => {
    const response = await getCreditGraphData();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setCredit(parsedData);
  };

  useEffect(() => {
    if (session) getCreditData();
  }, [session]);

  const getColor = (value: number) => {
    if (value <= 5) {
      return "#f44336";
    } else if (value > 5 && value <= 15) {
      return "#ff9800";
    } else if (value > 15 && value <= 20) {
      return "#ffeb3b";
    } else if (value > 20 && value <= 30) {
      return "#8bc34a";
    } else {
      return "#4caf50";
    }
  };

  return (
    <Accordion defaultExpanded>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, textAlign: "center", width: "100%" }}
        >
          📊 Program Structure (Term)
        </Typography>
      </AccordionSummary>

      <AccordionDetails>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={getCredit} margin={{ top: 20, right: 30, bottom: 5 }}>
            <XAxis
              dataKey="sem"
              interval={0}
              tickMargin={10}
              style={{ fontSize: "14px", fontWeight: 600 }}
              tickFormatter={(value: string) => {
                const match = value.match(/Term\s\d+/);
                return match ? match[0] : value;
              }}
            />
            <YAxis stroke="#000" style={{ fontSize: "14px" }}>
              <Label
                value="Credit"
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
              contentStyle={{
                backgroundColor: theme.palette.background.paper,
                borderRadius: "8px",
                border: "none",
                boxShadow: theme.shadows[3],
                color: theme.palette.text.primary,
              }}
            />
            <Bar dataKey="credit" barSize={55}>
              <LabelList
                dataKey="credit"
                position="top"
                style={{
                  fill: theme.palette.text.primary,
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              />
              {getCredit.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.credit)} />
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
          Each bar represents the credit contribution of a term.
        </Typography>
      </AccordionDetails>
    </Accordion>
  );
}
