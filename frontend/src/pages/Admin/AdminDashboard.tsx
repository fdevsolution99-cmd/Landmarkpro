import DashboardLayout
from "../../layouts/DashboardLayout";

import {
 Grid,
 Card,
 CardContent,
 Typography,
} from "@mui/material";

const cards = [
 {
  title: "Users",
  count: 2500,
 },
 {
  title: "Properties",
  count: 800,
 },
 {
  title: "Loans",
  count: 320,
 },
 {
  title: "Cases",
  count: 90,
 },
];

export default function AdminDashboard() {

 return (
  <DashboardLayout>

   <Typography
    variant="h4"
    gutterBottom
   >
    Admin Dashboard
   </Typography>

   <Grid
    container
    spacing={3}
   >
    {cards.map(
     (item) => (
      <Grid
       item
       xs={12}
       md={3}
       key={item.title}
      >
       <Card>
        <CardContent>

         <Typography>
          {item.title}
         </Typography>

         <Typography
          variant="h4"
         >
          {item.count}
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