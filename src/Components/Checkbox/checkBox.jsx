import PropTypes from "prop-types";
const Checkbox = ({ label, value, name, handleChange, id, label_Styles }) => {
  return (
    <label className={label_Styles} htmlFor={id}>
      <input
        type="checkbox"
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
  label_Styles: PropTypes.string,
  id: PropTypes.string,
  handleChange: PropTypes.func,
  value: PropTypes.bool,
};
export default Checkbox;
