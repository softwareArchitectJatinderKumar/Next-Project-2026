'use client';
import React, { useState, useEffect } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Avatar,
  Box,
  Grid,
  Stack,
  Typography,
  useTheme,
  Button,
  Drawer,
  IconButton,
  Card,
  CardContent
} from '@mui/material';
import {
  IconCertificate2,
  IconChevronDown,
  IconChevronRight,
  IconX,
  IconCertificate,
  IconBook,
  IconBookDownload
} from '@tabler/icons-react';
import { Add, Check } from '@mui/icons-material';
import BlankCard from '@/app/components/shared/BlankCard';
import ChildCard from '@/app/components/shared/ChildCard';
import { sum } from 'lodash';
import Image from 'next/image';
import Link from 'next/link';

import { useCertificate } from './context/CertificateContext';

// ✅ Certificate interface
export interface certificate {
  name: string;
  price: string;
}

const certificates = [
  {
    type: "1",
    certificat: [
      {
        CertificateType: "4",
        CertificateDescription: "Indicative Marks",
        Fees: 500,
        SpecialCertificate: 1,
      },
    ],
  },
  {
    type: "0",
    certificat: [
      {
        CertificateType: "C",
        CertificateDescription: "Character",
        Fees: 100,
        SpecialCertificate: 0,
      },
      {
        CertificateType: "CRT010",
        CertificateDescription: "Pass Out Bonafide Certificate",
        Fees: 100,
        SpecialCertificate: 0,
      },
      {
        CertificateType: "CRT022",
        CertificateDescription: "Instructions of Medium Certificate",
        Fees: 100,
        SpecialCertificate: 0,
      },
      {
        CertificateType: "G",
        CertificateDescription: "Provisional Degree",
        Fees: 100,
        SpecialCertificate: 0,
      },
      {
        CertificateType: "M",
        CertificateDescription: "Migration",
        Fees: 500,
        SpecialCertificate: 0,
      },
      {
        CertificateType: "T",
        CertificateDescription: "Original Academic Transcript",
        Fees: 0,
        SpecialCertificate: 0,
      },
    ],
  },
];

const CertificateList = () => {
  const { selectedCertificates, setSelectedCertificates } = useCertificate();
  console.log("From CheckoutSteps:", selectedCertificates);
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const primarylight = theme.palette.primary.light;
  const error = theme.palette.error.main;
  const errorlight = theme.palette.error.light;

  // const [selectedCertificate, setSelectedCertificate] = useState<certificate[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [expanded, setExpanded] = useState<string[]>(['panel0', 'panel1']);
  const [isVisible, setIsVisible] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [animatingIndex, setAnimatingIndex] = useState<number | null>(null);

  const itemCount = selectedCertificates.length;
  const total = sum(selectedCertificates.map(item => parseInt(item.price)));



  const handleToggleCourse = (certificate: certificate, checked: boolean) => {
    const updated = checked
      ? [...selectedCertificates, certificate]
      : selectedCertificates.filter((c) => c.name !== certificate.name);
    setSelectedCertificates(updated);
  };

  // backgroundColor: selectedCertificates.some((c) => c.name === item.CertificateDescription)
  const handleChange = (panelId: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded((prev) =>
      isExpanded ? [...prev, panelId] : prev.filter((id) => id !== panelId)
    );
  };

  // const handleToggleCourse = (certificate: certificate, checked: boolean) => {
  //   setSelectedCertificate(
  //     (prevCourses) =>
  //       checked
  //         ? [...prevCourses, certificate]
  //         : prevCourses.filter((c) => c.name !== certificate.name)
  //   );
  // };

  // Cart animation control
  useEffect(() => {
    if (itemCount > 0) {
      setIsRemoving(false);
      setIsVisible(true);
      setAnimatingIndex(itemCount - 1);
      setTimeout(() => setAnimatingIndex(null), 400);
    } else {
      setIsRemoving(true);
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [itemCount]);

  // 🔹 Function: generate cart icons
  const generateAddedIcons = () => {
    const icons = [
      <IconBook key="1" width={20} height={20} />,
      <IconBook key="2" width={20} height={20} />,
      <IconBookDownload key="3" width={20} height={20} />
    ];

    return icons.slice(0, Math.min(itemCount, 3)).map((icon, index) => (
      <Avatar
        key={index}
        sx={{
          height: 28,
          width: 28,
          bgcolor: errorlight,
          color: error,
          transform: animatingIndex === index ? "scale(1.2)" : "scale(1)",
          transition: "transform 0.4s ease-in-out",
        }}
      >
        {icon}
      </Avatar>
    ));
  };

  return (
    <>
      <BlankCard>
        <ChildCard title="Certificate List">
          <Grid container spacing={0.3}>
            <Grid size={{ xs: 12 }} >
              {certificates.map((certGroup, index) => (
                <Accordion
                  expanded={expanded.includes(`panel${index}`)}
                  onChange={handleChange(`panel${index}`)}
                  key={index}
                >
                  <AccordionSummary
                    expandIcon={<IconChevronDown />}
                    sx={{
                      flexDirection: "row-reverse",
                      display: "flex",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                      <Avatar sx={{ bgcolor: "white", color: "white", width: 36, height: 36 }}>
                        🎓
                      </Avatar>
                      <Typography variant="h6" fontWeight="bold">
                        {certGroup.type === "0" ? "Regular Certificate" : "Special Certificate"}
                      </Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Stack spacing={2}>
                      {certGroup.certificat.map((item, i) => (
                        <Stack
                          direction="row"
                          spacing={3}
                          justifyContent="space-between"
                          alignItems="center"
                          key={i}
                        >
                          <Stack direction="row" alignItems="center" spacing={2}>
                            <Avatar variant="rounded" sx={{ bgcolor: primarylight, color: primary, width: 40, height: 40 }}>
                              <IconCertificate2 width={20} />
                            </Avatar>
                            <Box>
                              <Typography variant="h6" mb="4px">{item.CertificateDescription}</Typography>
                              <Typography variant="subtitle2" color="textSecondary">
                                ₹{item.Fees}
                              </Typography>
                            </Box>
                          </Stack>
                          <Avatar
                            variant="rounded"
                            sx={{
                              backgroundColor: selectedCertificates.some((c) => c.name === item.CertificateDescription)
                                ? "success.main"
                                : "primary.main",
                              width: 40,
                              height: 40,
                              cursor: "pointer",
                              borderRadius: "50%",
                            }}
                            onClick={() =>
                              handleToggleCourse(
                                { name: item.CertificateDescription, price: item.Fees.toString() },
                                !selectedCertificates.some((c) => c.name === item.CertificateDescription)
                              )
                            }
                          >
                            {selectedCertificates.some((c) => c.name === item.CertificateDescription) ? (
                              <Check sx={{ width: 20 }} />
                            ) : (
                              <Add sx={{ width: 20 }} />
                            )}
                          </Avatar>
                        </Stack>
                      ))}
                    </Stack>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Grid>
          </Grid>
        </ChildCard>

        {/* 🔸 CertificateCart: Floating Mini Cart */}
        {(isVisible || isRemoving) && (
          <Box
            sx={{
              position: "fixed",
              bottom: isRemoving ? -100 : 24,
              left: "50%",
              transform: "translateX(-50%)",
              width: "calc(100% - 32px)",
              maxWidth: `calc(220px + ${Math.min(itemCount, 3) * 15}px)`,
              zIndex: 1000,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 2,
              py: 1.5,
              borderRadius: "32px",
              boxShadow: 4,
              backgroundColor: "primary.main",
              opacity: isRemoving ? 0 : 1,
              transition: "opacity 0.3s ease-in-out, bottom 0.3s ease-in-out",
            }}
          >
            {/* Icons List */}
            <Stack direction="row" spacing={1.2} alignItems="center">
              {generateAddedIcons()}
            </Stack>

            {/* Certificate Info & Chevron */}
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Stack direction="column" spacing={0.2} alignItems="flex-end">
                <Typography
                  variant="body1"
                  fontWeight={600}
                  color="white"
                  lineHeight={1.2}
                >
                  View Certificate
                </Typography>
                <Typography
                  variant="caption"
                  color="white"
                  sx={{ fontSize: 12 }}
                >
                  {itemCount} Certificate{itemCount !== 1 && "s"}
                </Typography>
              </Stack>

              <Avatar
                variant="rounded"
                onClick={() => setIsSidebarOpen(true)}
                sx={{
                  bgcolor: "#e35633",
                  color: "white",
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                  ":hover": {
                    backgroundColor: "#d14c2e",
                  },
                }}
              >
                <IconChevronRight width={20} />
              </Avatar>
            </Stack>
          </Box>
        )}


        {/* 🔸 CertificateSideBar: Sliding Panel */}
        <Drawer
          anchor="right"
          open={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          PaperProps={{ sx: { maxWidth: "500px" } }}
        >
          <Box display="flex" alignItems="center" p={3} pb={0} mb={1} justifyContent="space-between">
            <Typography variant="h5" fontWeight={800}>Selected Certificate</Typography>
            <IconButton onClick={() => setIsSidebarOpen(false)} sx={{ color: (theme) => theme.palette.grey.A200 }}>
              <IconX size="1rem" />
            </IconButton>
          </Box>

          {/* 🔹 CertificateItems: Item List */}
          <Box sx={{ flexGrow: 1, overflowY: "auto", px: 3, pt: 2 }}>
            {itemCount > 0 ? (
              selectedCertificates.map((item, index) => (
                <Card key={index} elevation={9} sx={{ mb: 1, p: 1 }}>
                  <CardContent sx={{ p: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar sx={{ bgcolor: "primary.light", color: "primary.main", width: 40, height: 40 }}>
                        <IconCertificate />
                      </Avatar>
                      <Box flexGrow={1}>
                        <Typography variant="subtitle1" fontWeight={600}>{item.name}</Typography>
                        <Typography variant="body2" color="text.secondary">Price: ₹{item.price}</Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Box textAlign="center" mb={3}>
                <Image src="/images/backgrounds/board-2799814.jpg" alt="cart" width={200} height={200} />
                <Typography variant="h5" mb={2}>No certificate added</Typography>
                <Button component={Link} href="#" variant="contained">Go back to Add Certificate</Button>
              </Box>
            )}
          </Box>

          {/* 🔸 Bottom Summary + Checkout */}
          {itemCount > 0 && (
            <Box sx={{ borderTop: "1px solid #eee", px: 3, py: 2, bgcolor: "background.paper" }}>
              <Stack direction="row" justifyContent="space-between" mb={1}>
                <Typography variant="subtitle2">Total</Typography>
                <Typography variant="subtitle2" fontWeight={600}>₹{total}</Typography>
              </Stack>
              <Button fullWidth component={Link} href="/dashboard/examination/studentcertificate/checkout" variant="contained" color="primary">
                Checkout
              </Button>
            </Box>
          )}
        </Drawer>
      </BlankCard>
    </>
  );
};

export default CertificateList;
