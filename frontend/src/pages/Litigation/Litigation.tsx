import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  Typography,
  Card,
  CardContent,
} from "@mui/material";

import LitigationForm
from "../../components/Litigation/LitigationForm";

export default function Litigation() {
  return (
    <DashboardLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        Litigation Management
      </Typography>

      <Card>
        <CardContent>
          <LitigationForm />
        </CardContent>
      </Card>

    </DashboardLayout>
  );
}