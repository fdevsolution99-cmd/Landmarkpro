import DashboardLayout
from "../../layouts/DashboardLayout";

import {
 Grid,
 Card,
 CardContent,
 Typography,
} from "@mui/material";

import RevenueChart
from "../../components/Dashboard/RevenueChart";

import UserChart
from "../../components/Dashboard/UserChart";

export default function Dashboard() {

 return (
  <DashboardLayout>

   <Typography
    variant="h4"
    gutterBottom
   >
    Dashboard
   </Typography>

   <Grid
    container
    spacing={3}
   >
    <Grid
     item
     xs={12}
     md={3}
    >
     <Card>
      <CardContent>
       <Typography>
        Properties
       </Typography>

       <Typography
        variant="h4"
       >
        542
       </Typography>
      </CardContent>
     </Card>
    </Grid>

    <Grid
     item
     xs={12}
     md={3}
    >
     <Card>
      <CardContent>
       <Typography>
        Users
       </Typography>

       <Typography
        variant="h4"
       >
        1500
       </Typography>
      </CardContent>
     </Card>
    </Grid>

    <Grid
     item
     xs={12}
     md={6}
    >
     <Card>
      <CardContent>
       <RevenueChart />
      </CardContent>
     </Card>
    </Grid>

    <Grid
     item
     xs={12}
     md={6}
    >
     <Card>
      <CardContent>
       <UserChart />
      </CardContent>
     </Card>
    </Grid>

   </Grid>

  </DashboardLayout>
 );
}