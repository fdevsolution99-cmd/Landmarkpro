import {
 Button,
 Stack,
 Typography,
} from "@mui/material";

interface Props {
 onChange: (
  file: File
 ) => void;
}

export default function FileUpload({
 onChange,
}: Props) {

 return (
  <Stack spacing={2}>

   <Typography>
    Upload Document
   </Typography>

   <Button
    component="label"
    variant="contained"
   >
    Choose File

    <input
     hidden
     type="file"
     onChange={(e) => {

      const file =
       e.target.files?.[0];

      if (file)
       onChange(file);

     }}
    />

   </Button>

  </Stack>
 );
}