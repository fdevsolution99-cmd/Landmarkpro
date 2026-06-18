import {
  useEffect,
  useState,
} from "react";

import {
  Grid,
  Container,
  Typography,
} from "@mui/material";

import MainLayout from "../../layouts/MainLayout";

import PropertyCard
from "../../components/Property/PropertyCard";

import PropertyFilter
from "../../components/Property/PropertyFilter";

import {
  getProperties,
} from "../../services/propertyService";

export default function PropertyList() {

  const [
    properties,
    setProperties,
  ] = useState([]);

  const [
    filters,
    setFilters,
  ] = useState({
    search: "",
    type: "",
    price: "",
  });

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties =
    async () => {
      const response =
        await getProperties();

      setProperties(
        response.data
      );
    };

  return (
    <MainLayout>

      <Container
        sx={{ py: 5 }}
      >
        <Typography
          variant="h4"
          gutterBottom
        >
          Properties
        </Typography>

        <PropertyFilter
          filters={filters}
          setFilters={setFilters}
        />

        <Grid
          container
          spacing={3}
        >
          {properties.map(
            (property: any) => (
              <Grid
                item
                xs={12}
                md={4}
                key={
                  property.id
                }
              >
                <PropertyCard
                  property={
                    property
                  }
                />
              </Grid>
            )
          )}
        </Grid>

      </Container>

    </MainLayout>
  );
}