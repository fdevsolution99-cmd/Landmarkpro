import {
 useEffect,
 useState,
} from "react";

import DashboardLayout
from "../../layouts/DashboardLayout";

import {
 Typography,
 Card,
 CardContent,
} from "@mui/material";

import MessageInput
from "../../components/Chat/MessageInput";

import MessageList
from "../../components/Chat/MessageList";

import {
 useSocket,
} from "../../context/SocketContext";

export default function Chat() {

 const socket =
  useSocket();

 const [
  messages,
  setMessages,
 ] = useState<any[]>([]);

 useEffect(() => {

  socket.on(
   "receive_message",
   (message) => {
    setMessages(
     (prev) => [
      ...prev,
      message,
     ]
    );
   }
  );

  return () => {
   socket.off(
    "receive_message"
   );
  };
 }, []);

 const sendMessage =
  (message: string) => {

   socket.emit(
    "send_message",
    {
     message,
    }
   );
  };

 return (
  <DashboardLayout>

   <Typography
    variant="h4"
    gutterBottom
   >
    Chat
   </Typography>

   <Card>
    <CardContent>

     <MessageList
      messages={messages}
     />

     <MessageInput
      sendMessage={
       sendMessage
      }
     />

    </CardContent>
   </Card>

  </DashboardLayout>
 );
}