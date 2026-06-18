import {
  Grid,
} from "@mui/material";

interface Props {
  images: string[];
}

export default function PropertyGallery({
  images,
}: Props) {
  return (
    <Grid
      container
      spacing={2}
    >
      {images?.map(
        (image, index) => (
          <Grid
            item
            xs={12}
            md={4}
            key={index}
          >
            <img
              src={image}
              width="100%"
              alt=""
            />
          </Grid>
        )
      )}
    </Grid>
  );
}