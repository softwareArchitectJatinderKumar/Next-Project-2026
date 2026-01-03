"use client"
import Box from '@mui/material/Box';
import PageContainer from '@/app/components/container/PageContainer';
import ChildCard from '@/app/components/shared/ChildCard';
import ProductChecout from '@/app/components/views/ExaminationViews/StudentCertificate/checkout/ProductCheckout';
import CheckoutSteps from '@/app/components/views/ExaminationViews/StudentCertificate/checkout/CheckoutSteps';

const EcommerceCheckout = () => {
  return (
    <PageContainer title="Checkout" description="this is Checkout">
      <ChildCard>
        <Box p={3} flexGrow={1}>
          {/* <ProductChecout /> */}
          <CheckoutSteps />
        </Box>
      </ChildCard>
    </PageContainer>
  );
};

export default EcommerceCheckout;
