import DashboardLayout
from "../../layouts/DashboardLayout";

import {
 Typography,
 Card,
 CardContent,
} from "@mui/material";

export default function Reports() {

 return (
  <DashboardLayout>

   <Typography
    variant="h4"
   >
    Reports
   </Typography>

   <Card>
    <CardContent>

     Total Revenue:
     ₹12,50,000

    </CardContent>
   </Card>

  </DashboardLayout>
 );
}