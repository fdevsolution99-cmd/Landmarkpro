import {
 TextField,
 Button,
 Grid,
} from "@mui/material";

import {
 useForm,
} from "react-hook-form";

import {
 createGPA,
} from "../../services/gpaService";

export default function GPAForm() {

 const {
  register,
  handleSubmit,
 } = useForm();

 const submit = async (
  data: any
 ) => {
  await createGPA(data);
 };

 return (
  <form
   onSubmit={
    handleSubmit(submit)
   }
  >
   <Grid
    container
    spacing={2}
   >
    <Grid item xs={12}>
     <TextField
      fullWidth
      label="Attorney Name"
      {...register(
       "attorneyName"
      )}
     />
    </Grid>

    <Grid item xs={12}>
     <TextField
      fullWidth
      label="Property ID"
      {...register(
       "propertyId"
      )}
     />
    </Grid>

    <Grid item xs={12}>
     <Button
      type="submit"
      variant="contained"
     >
      Submit GPA
     </Button>
    </Grid>
   </Grid>
  </form>
 );
}