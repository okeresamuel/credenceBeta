import PropTypes from "prop-types";
const Input = ({
  input_type,
  input_placeHolder,
  input_Styles,
  handleChange,
  value,
  input_id,
  input_name,
  input_ref,
}) => {
  return (
    <div>
      <input
        ref={input_ref}
        name={input_name}
        required
        value={value}
        autoComplete="off"
        type={input_type}
        placeholder={input_placeHolder}
        className={input_Styles}
        onChange={handleChange}
        id={input_id}
      />
    </div>
  );
};

Input.propTypes = {
  input_name: PropTypes.string,
  input_ref: PropTypes.any,
  icon: PropTypes.element,
  input_Styles: PropTypes.string,
  handleChange: PropTypes.func,
  input_placeHolder: PropTypes.string,
  text: PropTypes.string,
  value: PropTypes.string,
  input_type: PropTypes.string,
  input_id: PropTypes.string,
};
export default Input;
