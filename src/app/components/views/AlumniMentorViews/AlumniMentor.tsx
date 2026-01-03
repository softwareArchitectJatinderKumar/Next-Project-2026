"use client";
import { useState } from "react";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import AlumniMentorHeader from "./AlumniMentorHeader";
import AlumniMentorInput from "./AlumniMentorInput";
import MentorTable from "./AlumniMentorTable";
import { Card } from "@mui/material";

const BCrumb = [
  { to: "/dashboard", title: "Home" },
  { title: "Alumni Mentor Selection" },
];
export interface Mentor {
  id: number;
  name: string;
  company: string;
  designation: string;
  skills?: string[] | string | null;
}

const AlumniMentor = () => {
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);

  return (
    <>
      <Breadcrumb title="Alumni Mentor Selection" items={BCrumb} />
      <Card>
        <AlumniMentorHeader />
        {/* ✅ Pass selectedMentor as prop */}
        <AlumniMentorInput selectedMentor={selectedMentor} />
      </Card>
      <Card sx={{ my: 2, width: "100%" }}>
        {/* ✅ Pass setSelectedMentor to update state */}
        <MentorTable setSelectedMentor={setSelectedMentor} />
      </Card>
    </>
  );
};

export default AlumniMentor;
