import DashboardLayout
from "../../layouts/DashboardLayout";

import {
 Typography,
 Table,
 TableBody,
 TableCell,
 TableHead,
 TableRow,
} from "@mui/material";

export default function PropertyManagement() {

 return (
  <DashboardLayout>

   <Typography
    variant="h4"
   >
    Property Management
   </Typography>

   <Table>

    <TableHead>
     <TableRow>
      <TableCell>
       Title
      </TableCell>

      <TableCell>
       Price
      </TableCell>

      <TableCell>
       Status
      </TableCell>
     </TableRow>
    </TableHead>

    <TableBody>

     <TableRow>
      <TableCell>
       Villa
      </TableCell>

      <TableCell>
       ₹50L
      </TableCell>

      <TableCell>
       Verified
      </TableCell>
     </TableRow>

    </TableBody>

   </Table>

  </DashboardLayout>
 );
}