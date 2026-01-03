'use server'
import PageContainer from "@/app/components/container/PageContainer";
import Latefeeschedule from "@/app/components/views/StudentAccounts/latefeeschedule/Latefeeschedule";


const Feepaymentschedule = async () => {
  
    return (
        <PageContainer title="LPU UMS :: Fee Payment Schedule" description="Fee Payment Schedule">

            <Latefeeschedule />

        </PageContainer>

    )
}
export default Feepaymentschedule
