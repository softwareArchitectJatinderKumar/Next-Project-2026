 
import PageContainer from '@/app/components/container/PageContainer';
 
   import StudentEventRegForm from '@/app/components/views/Events/StudentGroupEventRegistration/StudentEventRegForm';
 


  export default async function StudentGroupEventRegistration() {
     
     
  return (
    <PageContainer  title="Student Event Group Registration"   description="this is Student Event Group Registration" >
       <StudentEventRegForm /> 
     </PageContainer>
  );
};

//export default StudentGroupEventRegistration;
