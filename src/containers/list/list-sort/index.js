import PropTypes from "prop-types";
import React from "react";

import { useGetLists } from "api/lists";

import Select from "components/select";

import { listSortingOptions } from "../constants";

function ListSort({ onChange }) {
  const { isLoading } = useGetLists();

  return (
    <Select
      options={listSortingOptions}
      onChange={onChange}
      disabled={isLoading}
      label="Sort lists"
    />
  );
}

ListSort.propTypes = {
  onChange: PropTypes.func.isRequired,
};

export default ListSort;
