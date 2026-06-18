import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

const builders = [
  {
    name: "ABC Builders",
    rating: 4.5,
  },
  {
    name: "Prime Constructions",
    rating: 4.8,
  },
];

export default function Builders() {

  return (
    <DashboardLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        Builders
      </Typography>

      <Grid
        container
        spacing={3}
      >
        {builders.map(
          (builder) => (
            <Grid
              item
              xs={12}
              md={4}
              key={builder.name}
            >
              <Card>
                <CardContent>

                  <Typography>
                    {builder.name}
                  </Typography>

                  <Typography>
                    Rating:
                    {builder.rating}
                  </Typography>

                </CardContent>
              </Card>
            </Grid>
          )
        )}
      </Grid>

    </DashboardLayout>
  );
}