"use client";
import PageContainer from '@/app/components/container/PageContainer'
import Breadcrumb from '../../layout/shared/breadcrumb/Breadcrumb';
import HostelGuidelines from '@/app/components/views/HostelViews/HostelDashboard/HostelGuidelines';


const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Hostel",
  },
  

];

const Page = () => {
  return (
    <PageContainer title="Home Page" description="Hostel">
     <Breadcrumb title="Hostel Guidelines" items={BCrumb}  /> 
<HostelGuidelines></HostelGuidelines>
    </PageContainer>
  )
}

export default Page