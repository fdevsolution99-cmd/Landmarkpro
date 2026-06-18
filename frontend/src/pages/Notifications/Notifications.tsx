import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";

export default function Notifications() {

  const notifications = [
    {
      title:
        "Loan Approved",
    },
    {
      title:
        "Property Verified",
    },
  ];

  return (
    <DashboardLayout>

      <Typography
        variant="h4"
      >
        Notifications
      </Typography>

      <List>

        {notifications.map(
          (notification, index) => (
            <ListItem key={index}>
              <ListItemText
                primary={
                  notification.title
                }
              />
            </ListItem>
          )
        )}

      </List>

    </DashboardLayout>
  );
}