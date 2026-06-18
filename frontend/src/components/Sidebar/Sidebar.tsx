import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";

import { Link } from "react-router-dom";

const menus = [
  {
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    label: "Properties",
    path: "/properties",
  },
  {
    label: "GPA",
    path: "/gpa",
  },
  {
    label: "AGPA",
    path: "/agpa",
  },
  {
    label: "Litigation",
    path: "/litigation",
  },
  {
    label: "Loans",
    path: "/loans",
  },
];

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
    >
      <List sx={{ width: 250 }}>
        {menus.map((menu) => (
          <ListItemButton
            key={menu.path}
            component={Link}
            to={menu.path}
          >
            <ListItemText
              primary={menu.label}
            />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}