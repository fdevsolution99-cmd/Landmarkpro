import DashboardLayout
from "../../layouts/DashboardLayout";

import {
 Card,
 CardContent,
 Typography,
} from "@mui/material";

import AGPAForm
from "../../components/AGPA/AGPAForm";

export default function AGPA() {

 return (
  <DashboardLayout>

   <Typography
    variant="h4"
   >
    AGPA Registration
   </Typography>

   <Card
    sx={{ mt: 3 }}
   >
    <CardContent>
     <AGPAForm />
    </CardContent>
   </Card>

  </DashboardLayout>
 );
}