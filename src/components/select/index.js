import PropTypes from "prop-types";
import React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";

import "./styles.css";

function Select({ options, onChange, disabled, label }) {
  return (
    <SelectPrimitive.Root
      disabled={disabled}
      className="c-select"
      defaultValue={options[0].value}
      onValueChange={onChange}
    >
      <SelectPrimitive.Trigger className="c-select-trigger" aria-label={label}>
        <SelectPrimitive.Value placeholder="Select" />
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content className="c-select-content">
          <SelectPrimitive.ScrollUpButton className="c-select-scroll-button">
            ↑
          </SelectPrimitive.ScrollUpButton>
          <SelectPrimitive.Viewport className="c-select-viewport">
            {options.map((item) => {
              return (
                <SelectPrimitive.Item
                  className="c-select-item | cluster"
                  key={item.value}
                  value={item.value}
                >
                  <SelectPrimitive.ItemText>
                    {item.label}
                  </SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              );
            })}
          </SelectPrimitive.Viewport>
          <SelectPrimitive.ScrollDownButton className="c-select-scroll-button">
            ↓
          </SelectPrimitive.ScrollDownButton>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

Select.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.node.isRequired,
    })
  ).isRequired,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
  label: PropTypes.string,
};

Select.defaultProps = {
  disabled: false,
  label: "Select",
};

export default Select;
