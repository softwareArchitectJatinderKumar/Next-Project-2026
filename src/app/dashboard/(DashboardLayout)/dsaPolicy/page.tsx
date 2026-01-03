 
import PageContainer from '@/app/components/container/PageContainer';
import DsaPolicy from '@/app/components/views/DSAPolicyView/DsaPolicy';
const DsaPolicyView = () => {

    return (
        <PageContainer title="DSA Policy View" description="this is DSA Policy Views" >
           
           <DsaPolicy/>
        </PageContainer>
    );
};


export default DsaPolicyView;