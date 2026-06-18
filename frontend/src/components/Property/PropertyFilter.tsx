import {
  Grid,
  TextField,
  MenuItem,
} from "@mui/material";

interface Props {
  filters: any;
  setFilters: any;
}

export default function PropertyFilter({
  filters,
  setFilters,
}: Props) {
  return (
    <Grid
      container
      spacing={2}
      mb={4}
    >
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Search"
          value={filters.search}
          onChange={(e) =>
            setFilters({
              ...filters,
              search: e.target.value,
            })
          }
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          select
          fullWidth
          label="Property Type"
          value={filters.type}
          onChange={(e) =>
            setFilters({
              ...filters,
              type: e.target.value,
            })
          }
        >
          <MenuItem value="">
            All
          </MenuItem>

          <MenuItem value="Residential">
            Residential
          </MenuItem>

          <MenuItem value="Commercial">
            Commercial
          </MenuItem>
        </TextField>
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          type="number"
          label="Max Price"
          value={filters.price}
          onChange={(e) =>
            setFilters({
              ...filters,
              price: e.target.value,
            })
          }
        />
      </Grid>
    </Grid>
  );
}