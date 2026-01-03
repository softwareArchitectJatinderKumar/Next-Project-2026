import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { useSelector } from "@/store/hooks";
import { AppState } from "@/store/store";
import { lighten, useTheme } from "@mui/material/styles";
import { Icon } from "@iconify/react";
import NextLink from "next/link";


const TopCards = () => {
  const customizer = useSelector((state: AppState) => state.customizer);
  const theme = useTheme();
  const borderColor = theme.palette.divider;

  const stats = [
    {
      title: "Fee Payment schedule and schedules",
      subtitle: "Click to view the guidelines for fee payment",
      icon: "/images/backgrounds/top-warning-shape.png",
      iconsm: <Icon icon="solar:ruble-linear" width="30" height="30" />,
      route:"/dashboard/StudentAccounts/feepaymentschedule"
    },
    {
      title: "Fee Status & Receipts",
      subtitle: "View Fee Recipt",
      icon: "/images/backgrounds/top-error-shape.png",
      iconsm: <Icon icon="solar:archive-down-minimlistic-line-duotone" width="30" height="30" />,
      route:"/dashboard/StudentAccounts/studentstatement"
    },
  ];

  return (
    <Box sx={{width:"100%", display: 'grid',gridTemplateColumns:'8fr 5fr', gap: { xs: '2%', md: '5%' } }}>
      {stats.map((stat, key) =>
        <Card
        href={stat?.route}
        component={NextLink}
          target="_blank"
          key={key}
          sx={{
            height: '100%',
            // width:{xs:"100%",lg:"fit-content"},
            cursor: 'pointer',
            padding: 0,
            border: !customizer.isCardShadow
              ? `1px solid ${borderColor}`
              : "none",
            backgroundColor: lighten(theme.palette.primary.main, 0.2),
            color: "white",
            position: "relative",
          }}
          elevation={customizer.isCardShadow ? 9 : 0}
          variant={!customizer.isCardShadow ? "outlined" : undefined}
        >
          {/* <Image src={stat.icon} alt="img" className="top-img" width={59} height={81} /> */}
          <CardContent sx={{ p: { sm: 2, xs: 1.7, md: 2.3 } }}>
            <Box mb={2}>
              {stat.iconsm}
            </Box>
            <Typography variant="h6">
              {stat.title}


              {stat.subtitle && <Typography sx={{ mt: .5 }} variant="body2">
                {stat.subtitle}</Typography>}

            </Typography>

          </CardContent>
        </Card>
      )}
    </Box>
  )
};

export default TopCards;
