import DashboardLayout
from "../../layouts/DashboardLayout";

import {
 Card,
 CardContent,
 Grid,
 TextField,
 Button,
 Typography,
} from "@mui/material";

import {
 useForm,
} from "react-hook-form";

import {
 createTransfer,
} from "../../services/transferService";

export default function PropertyTransfer() {

 const {
  register,
  handleSubmit,
 } = useForm();

 const submit = async (
  data: any
 ) => {
  await createTransfer(data);
 };

 return (
  <DashboardLayout>

   <Typography
    variant="h4"
    gutterBottom
   >
    Property Transfer
   </Typography>

   <Card>
    <CardContent>

     <form
      onSubmit={
       handleSubmit(
        submit
       )
      }
     >
      <Grid
       container
       spacing={2}
      >
       <Grid
        item
        xs={12}
       >
        <TextField
         fullWidth
         label="Property ID"
         {...register(
          "propertyId"
         )}
        />
       </Grid>

       <Grid
        item
        xs={12}
       >
        <TextField
         fullWidth
         label="Old Owner"
         {...register(
          "oldOwner"
         )}
        />
       </Grid>

       <Grid
        item
        xs={12}
       >
        <TextField
         fullWidth
         label="New Owner"
         {...register(
          "newOwner"
         )}
        />
       </Grid>

       <Grid
        item
        xs={12}
       >
        <Button
         type="submit"
         variant="contained"
        >
         Transfer
        </Button>
       </Grid>
      </Grid>
     </form>

    </CardContent>
   </Card>

  </DashboardLayout>
 );
}