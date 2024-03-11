import PropTypes from "prop-types";
import { twMerge } from "tailwind-merge";
const Checkbox = ({
  label,
  value,
  name,
  handleChange,
  id,
  className,
  checked,
}) => {
  return (
    <label className={twMerge(className)} htmlFor={id}>
      <input
        type="checkbox"
        checked={checked}
        className={twMerge(className)}
        name={name}
        value={value}
        id={id}
        onChange={handleChange}
      />
      {label}
    </label>
  );
};

Checkbox.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string,
  checked: PropTypes.bool,
  className: PropTypes.string,
  id: PropTypes.string,
  handleChange: PropTypes.func,
  value: PropTypes.string,
};
export default Checkbox;
