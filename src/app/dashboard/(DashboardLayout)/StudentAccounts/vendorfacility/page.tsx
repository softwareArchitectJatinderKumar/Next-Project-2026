'use server'
import PageContainer from "@/app/components/container/PageContainer";
import Vendormainpage from "@/app/components/views/StudentAccounts/vendorfacilitiy/Vendormainpage"


const VendorFacility = async () => {

    return (
        <PageContainer title="LPU UMS :: Vendor Facility" description=" Vendor Facility">

            <Vendormainpage />

        </PageContainer>

    )
}
export default VendorFacility
