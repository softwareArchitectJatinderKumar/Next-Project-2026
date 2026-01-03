import React from "react";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
import { useTheme } from "@mui/material/styles";
interface Props { labels:string[];data:number[];width:string;radius:number;sectGap?:boolean;
    labelled?:boolean;legend?:boolean;seriesColorForTooltip?:boolean;download?:boolean;
};
const PieAndDonutChart:React.FC<Props>=({labels,data,width,radius,sectGap=false,labelled=true,legend=false,seriesColorForTooltip=false,download=false})=>{
    const theme = useTheme();
    const optionscolumnchart: any = {
    chart: { type: "donut", fontFamily: "'Plus Jakarta Sans', sans-serif;", foreColor: "#adb0bb", toolbar: { show: download }, height: 170, stacked: true },
    labels: labels, 
    colors: ["#FF0000", "#008000", "#0000FF", "#FFFF00", "#FFA500", "#800080", "#00FFFF", "#FFC0CB", "#808000", "#000080", "#964B00", "#008080", "#FF00FF", "#00FF00", "#800000", "#808080", "#C0C0C0", "#FF9900", "#99CC00", "#663300", "#339900", "#CCCC00"],
    plotOptions: { pie: { startAngle: 0, endAngle: 360, donut: { size: width } } },
    stroke: { show: sectGap },
    dataLabels: { enabled: labelled },
    legend: { show: legend, formatter:function(seriesName: string, opts: { w: { globals: { series: { [x: string]: string; }; }; }; seriesIndex: string | number; }) {
        return seriesName + ': ' + opts.w.globals.series[opts.seriesIndex] + '%';
      }},
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light", fillSeriesColor: seriesColorForTooltip }
    };
return (<Chart options={optionscolumnchart} series={data} type="donut" height={radius} width={"100%"}/>)}
export default PieAndDonutChart;