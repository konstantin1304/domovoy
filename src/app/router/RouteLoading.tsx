import { Box, CircularProgress } from '@mui/material';

export function RouteLoading() {
  return (
    <Box className="route-loading" role="status" aria-label="Loading page">
      <CircularProgress size={28} />
    </Box>
  );
}
