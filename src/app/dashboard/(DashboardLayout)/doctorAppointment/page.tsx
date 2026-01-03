"use client"
import React, { useEffect } from 'react';
import PageContainer from '@/app/components/container/PageContainer';
 
import DoctorAppointmentForm from '@/app/components/views/DoctorAppointment/DoctorAppointment';
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
 
const BCrumb = [
    {
        to: "/dashboard",
        title: "Home",
    },
    {
        title: "Doctor Appointment",
    },
];
const DoctorAppointment = () => {

    return (
        <PageContainer title="Doctor Appointment" description="this is Doctor Appointment Form " >
             <Breadcrumb title="Appointment Booking" items={BCrumb} />
            <DoctorAppointmentForm />
        </PageContainer>
    );
};


export default DoctorAppointment;