import {
  Grid,
  TextField,
  Button,
} from "@mui/material";

import {
  useForm,
} from "react-hook-form";

import {
  createCase,
} from "../../services/litigationService";

export default function LitigationForm() {

  const {
    register,
    handleSubmit,
  } = useForm();

  const submit = async (
    data: any
  ) => {
    await createCase(data);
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
            label="Case Number"
            {...register(
              "caseNumber"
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
          <TextField
            fullWidth
            label="Lawyer"
            {...register(
              "lawyer"
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <Button
            type="submit"
            variant="contained"
          >
            Submit Case
          </Button>
        </Grid>

      </Grid>
    </form>
  );
}