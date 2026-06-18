import {
 Grid,
 TextField,
 Button,
} from "@mui/material";

import {
 useForm,
} from "react-hook-form";

import {
 createAGPA,
} from "../../services/agpaService";

export default function AGPAForm() {

 const {
  register,
  handleSubmit,
 } = useForm();

 const submit = async (
  data: any
 ) => {
  await createAGPA(data);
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
      label="Country"
      fullWidth
      {...register(
       "country"
      )}
     />
    </Grid>

    <Grid item xs={12}>
     <TextField
      label="Embassy"
      fullWidth
      {...register(
       "embassyName"
      )}
     />
    </Grid>

    <Grid item xs={12}>
     <Button
      type="submit"
      variant="contained"
     >
      Submit AGPA
     </Button>
    </Grid>
   </Grid>
  </form>
 );
}