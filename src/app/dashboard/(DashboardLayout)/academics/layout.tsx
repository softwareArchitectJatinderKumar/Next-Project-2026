import React, { ReactNode } from 'react';
interface AcademicAffairLayoutProps {
  children: ReactNode;
}
const AcademicAffairLayout: React.FC<AcademicAffairLayoutProps> = ({ children }) => {
  return (
    <div style={{}}>
      {children}
    </div>
  );
};
export default AcademicAffairLayout;
