import PageContainer from "@/app/components/container/PageContainer";
import StudentHostelActivityForm from "@/app/components/views/HostelActivityViews/studenthostelactivity/studenthostelactivity";





const HostelActivityPage = async() => {
  return (
    
     
   <PageContainer title="HostelActivity " description="HostelActivity " >
  <StudentHostelActivityForm />
 
    </PageContainer>
  );
}
export default HostelActivityPage;     

