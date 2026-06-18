import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  Typography,
  Card,
  CardContent,
} from "@mui/material";

import LoanApplication
from "../../components/Loan/LoanApplication";

export default function Loan() {
  return (
    <DashboardLayout>

      <Typography
        variant="h4"
      >
        Loan Application
      </Typography>

      <Card sx={{ mt: 3 }}>
        <CardContent>
          <LoanApplication />
        </CardContent>
      </Card>

    </DashboardLayout>
  );
}