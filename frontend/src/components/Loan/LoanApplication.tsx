import {
  Grid,
  TextField,
  Button,
} from "@mui/material";

import {
  useForm,
} from "react-hook-form";

import {
  applyLoan,
} from "../../services/loanService";

export default function LoanApplication() {

  const {
    register,
    handleSubmit,
  } = useForm();

  const submit = async (
    data: any
  ) => {
    await applyLoan(data);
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
            label="Bank Name"
            {...register(
              "bankName"
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Loan Amount"
            {...register(
              "amount"
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Tenure"
            {...register(
              "tenure"
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <Button
            variant="contained"
            type="submit"
          >
            Apply Loan
          </Button>
        </Grid>

      </Grid>
    </form>
  );
}