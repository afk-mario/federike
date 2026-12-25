import PropTypes from "prop-types";
import React, { useCallback } from "react";

import Select from "components/select";

import { sortingOptions } from "../constants";
import { useFollowingUpdater } from "../following-list/context";

function FollowingSort({ onChange, disabled }) {
  const { setSort } = useFollowingUpdater();

  const handleValueChange = useCallback(
    (value) => {
      setSort(value);
      onChange(value);
    },
    [setSort, onChange]
  );

  return (
    <Select
      options={sortingOptions}
      onChange={handleValueChange}
      disabled={disabled}
      label="Sort following"
    />
  );
}

FollowingSort.propTypes = {
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
};

FollowingSort.defaultProps = {
  onChange: () => {},
  disabled: false,
};

export default FollowingSort;
