import DashboardLayout
from "../../layouts/DashboardLayout";

import {
 Typography,
 Table,
 TableBody,
 TableCell,
 TableHead,
 TableRow,
 Button,
} from "@mui/material";

const users = [
 {
  id: 1,
  name: "John",
  role: "Customer",
 },
 {
  id: 2,
  name: "David",
  role: "Lawyer",
 },
];

export default function UserManagement() {

 return (
  <DashboardLayout>

   <Typography
    variant="h4"
   >
    User Management
   </Typography>

   <Table>

    <TableHead>
     <TableRow>
      <TableCell>
       Name
      </TableCell>

      <TableCell>
       Role
      </TableCell>

      <TableCell>
       Action
      </TableCell>
     </TableRow>
    </TableHead>

    <TableBody>
     {users.map(
      (user) => (
       <TableRow
        key={user.id}
       >
        <TableCell>
         {user.name}
        </TableCell>

        <TableCell>
         {user.role}
        </TableCell>

        <TableCell>

         <Button>
          Edit
         </Button>

         <Button>
          Delete
         </Button>

        </TableCell>
       </TableRow>
      )
     )}
    </TableBody>

   </Table>

  </DashboardLayout>
 );
}