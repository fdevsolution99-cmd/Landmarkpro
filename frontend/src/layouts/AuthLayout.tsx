import {
  Box,
  Container,
  Paper,
} from "@mui/material";

interface Props {
  children: React.ReactNode;
}

export default function AuthLayout({
  children,
}: Props) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <Container maxWidth="sm">
        <Paper sx={{ p: 4 }}>
          {children}
        </Paper>
      </Container>
    </Box>
  );
}