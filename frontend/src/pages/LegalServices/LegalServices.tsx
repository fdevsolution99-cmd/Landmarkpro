import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

const services = [
  "Sale Agreement",
  "Property Verification",
  "Registration",
  "Court Case Support",
];

export default function LegalServices() {

  return (
    <DashboardLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        Legal Services
      </Typography>

      <Grid
        container
        spacing={3}
      >
        {services.map(
          (service) => (
            <Grid
              item
              xs={12}
              md={3}
              key={service}
            >
              <Card>
                <CardContent>
                  {service}
                </CardContent>
              </Card>
            </Grid>
          )
        )}
      </Grid>

    </DashboardLayout>
  );
}