import React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import PropTypes from "prop-types";

const PaginationBar = ({ page, count, onChange }) => (
  <Stack alignItems="center" sx={{ my: 2 }}>
    <Pagination page={page} count={count} onChange={(_, p) => onChange(p)} />
  </Stack>
);

PaginationBar.propTypes = {
  page: PropTypes.number.isRequired,
  count: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired
};

export default PaginationBar;
