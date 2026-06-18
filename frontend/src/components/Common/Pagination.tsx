import {
  Pagination,
  Stack,
} from "@mui/material";

interface Props {
  page: number;
  count: number;
  onChange: any;
}

export default function PaginationComp({
  page,
  count,
  onChange,
}: Props) {
  return (
    <Stack
      mt={4}
      alignItems="center"
    >
      <Pagination
        page={page}
        count={count}
        onChange={onChange}
      />
    </Stack>
  );
}