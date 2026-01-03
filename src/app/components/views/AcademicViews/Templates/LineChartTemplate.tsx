'use client'
import React from 'react'
import { LineChart } from '@mui/x-charts/LineChart';
import { DataForLineChart } from '@/app/api/interfaces/academicaffair/interfaces';
interface Props{
    height:number;
    allData:DataForLineChart[];
    xLabels:string[];
}
const LineChartTemplate:React.FC<Props>=({height,allData,xLabels})=>{
    return (
        <LineChart
            height={height}
            series={allData}
            xAxis={[{ scaleType: 'point', data: xLabels }]}
        />
       
    )
}

export default LineChartTemplate;