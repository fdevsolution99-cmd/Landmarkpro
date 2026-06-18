import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import {
  Container,
  Typography,
  Box,
  Chip,
} from "@mui/material";

import MainLayout
from "../../layouts/MainLayout";

import {
  getPropertyById,
} from "../../services/propertyService";

import PropertyGallery
from "../../components/Property/PropertyGallery";

export default function PropertyDetails() {

  const { id } =
    useParams();

  const [
    property,
    setProperty,
  ] = useState<any>();

  useEffect(() => {
    loadProperty();
  }, []);

  const loadProperty =
    async () => {
      const response =
        await getPropertyById(
          Number(id)
        );

      setProperty(
        response.data
      );
    };

  if (!property)
    return null;

  return (
    <MainLayout>

      <Container
        sx={{ py: 5 }}
      >
        <Typography
          variant="h3"
        >
          {property.title}
        </Typography>

        <Typography
          mt={2}
        >
          {property.location}
        </Typography>

        <Chip
          label={
            property.propertyType
          }
          sx={{ mt: 2 }}
        />

        <Typography
          mt={2}
          variant="h5"
          color="primary"
        >
          ₹ {property.price}
        </Typography>

        <Box mt={4}>
          <PropertyGallery
            images={
              property.images
            }
          />
        </Box>

        <Typography
          mt={4}
        >
          {
            property.description
          }
        </Typography>

      </Container>

    </MainLayout>
  );
}