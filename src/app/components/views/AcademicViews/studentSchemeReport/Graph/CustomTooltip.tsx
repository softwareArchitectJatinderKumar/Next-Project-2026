import { Typography, Box, Divider } from "@mui/material";
import { useTheme } from "@mui/material/styles";

interface TooltipProps {
  active?: boolean;
  payload?: any[];
  dataname?: string;
  count?: number;
  total?: number;
  term?: string;
  credit?:string;
}

export default function CustomTooltip({ active, payload, dataname, count, total, term ,credit}: TooltipProps) {
  const theme = useTheme();

  if (active && payload && payload.length > 0) {

    const percentage =
    count !== undefined && total !== undefined && total > 0
      ? ((count / total) * 100).toFixed(1)
      : null;
    return (
      <Box
        sx={{
          background: theme.palette.background.paper,
          padding: "12px 16px",
          borderRadius: "8px",
          boxShadow: theme.shadows[4],
          border: `1px solid ${theme.palette.divider}`,
          minWidth: "150px",
        }}
      >
        {dataname && (
          <>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                color: theme.palette.primary.main,
                mb: 0.5,
              }}
            >
              {dataname}
            </Typography>

            <Divider sx={{ my: 1 }} />
          </>
        )}

 
        {count !== undefined && (
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              Count:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, ml: 2 }}>
              {percentage}%
            </Typography>
          </Box>
        )}

        {term && (
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 0.5 }}>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              Term:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, ml: 2 }}>
              {term}
            </Typography>
          </Box>
        )}

         {credit && (
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 0.5 }}>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              credit:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, ml: 2 }}>
              {credit}
            </Typography>
          </Box>
        )}


        {total !== undefined && (
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 0.5 }}>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              Total:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, ml: 2 }}>
              {total}
            </Typography>
          </Box>
        )}
      </Box>
    );
  }

  return null;
}
