import {
 List,
 ListItem,
 ListItemText,
} from "@mui/material";

interface Props {
 messages: any[];
}

export default function MessageList({
 messages,
}: Props) {
 return (
  <List>
   {messages.map(
    (msg, index) => (
     <ListItem key={index}>
      <ListItemText
       primary={msg.message}
      />
     </ListItem>
    )
   )}
  </List>
 );
}