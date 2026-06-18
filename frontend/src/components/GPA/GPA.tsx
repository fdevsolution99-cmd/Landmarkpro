import DashboardLayout
from "../../layouts/DashboardLayout";

import {
 Typography,
 Card,
 CardContent,
} from "@mui/material";

import GPAForm
from "../../components/GPA/GPAForm";

export default function GPA() {
 return (
  <DashboardLayout>

   <Typography
    variant="h4"
    gutterBottom
   >
    GPA Registration
   </Typography>

   <Card>
    <CardContent>
     <GPAForm />
    </CardContent>
   </Card>

  </DashboardLayout>
 );
}