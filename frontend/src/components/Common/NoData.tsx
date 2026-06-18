import {
  Typography,
  Box,
} from "@mui/material";

export default function NoData() {
  return (
    <Box textAlign="center" p={5}>
      <Typography>
        No Records Found
      </Typography>
    </Box>
  );
}