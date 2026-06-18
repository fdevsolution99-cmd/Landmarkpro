import {
 TextField,
 Button,
 Stack,
} from "@mui/material";

import {
 useState,
} from "react";

interface Props {
 sendMessage: (
  message: string
 ) => void;
}

export default function MessageInput({
 sendMessage,
}: Props) {

 const [
  message,
  setMessage,
 ] = useState("");

 return (
  <Stack
   direction="row"
   spacing={2}
  >
   <TextField
    fullWidth
    value={message}
    onChange={(e) =>
     setMessage(
      e.target.value
     )
    }
   />

   <Button
    variant="contained"
    onClick={() => {
     sendMessage(message);
     setMessage("");
    }}
   >
    Send
   </Button>
  </Stack>
 );
}