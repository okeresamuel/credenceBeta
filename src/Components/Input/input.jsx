import PropTypes from "prop-types";
import { twMerge } from "tailwind-merge";

const Input = ({
  input_type,
  input_placeHolder,
  className,
  handleChange,
  value,
  input_id,
  input_name,
}) => {
  return (
    <div>
      <input
        name={input_name}
        value={value}
        type={input_type}
        required
        placeholder={input_placeHolder}
        onChange={handleChange}
        id={input_id}
        className={twMerge(
          "focus:outline-none appearance-none text-[#fffeff]  bg-[#fffeff] placeholder-slate-400 px-3 py-2",
          className
        )}
      />
    </div>
  );
};

Input.propTypes = {
  input_name: PropTypes.string,
  className: PropTypes.string,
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
