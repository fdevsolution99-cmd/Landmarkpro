import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Stack,
} from "@mui/material";

export default function Profile() {

  return (
    <DashboardLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        My Profile
      </Typography>

      <Card>
        <CardContent>

          <Stack
            spacing={2}
            alignItems="center"
          >

            <Avatar
              sx={{
                width: 100,
                height: 100,
              }}
            />

            <Typography>
              John Doe
            </Typography>

            <Typography>
              john@gmail.com
            </Typography>

            <Typography>
              Customer
            </Typography>

          </Stack>

        </CardContent>
      </Card>

    </DashboardLayout>
  );
}