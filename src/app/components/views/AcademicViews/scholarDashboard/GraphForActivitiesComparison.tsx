import * as React from "react";
import { LineChart } from "@mui/x-charts/LineChart";
import { GraphForActivities } from "@/app/api/interfaces/academicaffair/scholarDashboard/interfaces";
interface Props{
  data:GraphForActivities;
}
const GraphForActivitiesComparison:React.FC<Props> = ({data}) => {
  const activities: string[] = data.ActivityName;

  const idealDates = data.IdealTime.map(date => new Date(date).getTime());

  const actualDates = data.ActualTime.map(date => new Date(date).getTime());

  return (
    <LineChart
      xAxis={[
        {
          data: activities,
          scaleType: "point",
          label: "Activities",
          height: 150,
          tickLabelStyle: {
            fontSize: 12,
            angle: -45,
            textAnchor: "end",
          },
        },
      ]}
      yAxis={[
  {
    scaleType: "time",
    valueFormatter: (timestamp: number) =>
      new Date(timestamp).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    label: "Timeline",
    width: 100,
    min: Math.min(...idealDates, ...actualDates),
    max: Math.max(...idealDates, ...actualDates),
  },
]}

      series={[
        {
          label: "Ideal Progress*",
          data: idealDates,
          color: "#fdd835",
          valueFormatter: (value: number | null) =>
          value
            ? new Date(value).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "Not completed",
        },
        {
          label: "Actual Activity",
          data: actualDates,
          color: "#42a5f5",
          valueFormatter: (value: number | null) =>
          value
            ? new Date(value).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "Not completed",
            },
      ]}
      height={500}
    />
  );
}
export default GraphForActivitiesComparison;