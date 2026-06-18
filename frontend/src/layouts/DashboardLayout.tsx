import {
  Box,
} from "@mui/material";

import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";

interface Props {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
}: Props) {
  return (
    <>
      <Navbar />

      <Box
        sx={{
          display: "flex",
        }}
      >
        <Sidebar />

        <Box
          sx={{
            flexGrow: 1,
            p: 3,
            ml: "250px",
          }}
        >
          {children}
        </Box>
      </Box>
    </>
  );
}