 

import PageContainer from '@/app/components/container/PageContainer';
import StudentOrgRegForm from '@/app/components/views/StudentOrganisation/StudentOrgRegForm';

 
const StudentGroupEventRegistration = () => {
     
  return (
    <PageContainer  title="student Organisation Registration Form"   description="this is Student Organisation Registration" >
       
        <StudentOrgRegForm/>
     </PageContainer>
  );
};


export default StudentGroupEventRegistration;