import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Stack,
} from "@mui/material";

import { Link } from "react-router-dom";

interface Props {
  property: any;
}

export default function PropertyCard({
  property,
}: Props) {
  return (
    <Card>

      <CardMedia
        component="img"
        height="220"
        image={
          property.image ||
          "https://via.placeholder.com/500"
        }
      />

      <CardContent>

        <Typography
          variant="h6"
          gutterBottom
        >
          {property.title}
        </Typography>

        <Typography>
          {property.location}
        </Typography>

        <Typography
          color="primary"
          fontWeight="bold"
          mt={1}
        >
          ₹ {property.price}
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          mt={2}
        >
          <Button
            variant="contained"
            component={Link}
            to={`/properties/${property.id}`}
          >
            View
          </Button>
        </Stack>

      </CardContent>
    </Card>
  );
}