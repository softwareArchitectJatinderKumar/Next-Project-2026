'use client';
import React, { createContext, useContext, useState } from 'react';


export interface Certificate {
  name: string;
  price: string;
}

interface CertificateContextType {
  selectedCertificates: Certificate[];
  total: number;
  setSelectedCertificates: (certs: Certificate[]) => void;
}

const CertificateContext = createContext<CertificateContextType | undefined>(undefined);

export const CertificateProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedCertificates, setSelectedCertificates] = useState<Certificate[]>([]);
  const total = selectedCertificates.reduce((sum, cert) => sum + parseInt(cert.price), 0);

  return (
    <CertificateContext.Provider value={{ selectedCertificates, total, setSelectedCertificates }}>
      {children}
    </CertificateContext.Provider>
  );
};

export const useCertificate = () => {
  const context = useContext(CertificateContext);
  if (!context) throw new Error('useCertificate must be used within CertificateProvider');
  return context;
};
