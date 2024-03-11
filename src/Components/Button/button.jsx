import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { twMerge } from "tailwind-merge";

const Button = ({ text, is_ButtonDisabled, icon, className, onClick }) => {
  return (
    <motion.button
      className={twMerge("rounded-full", className)}
      disabled={is_ButtonDisabled}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
    >
      {icon}
      {text}
    </motion.button>
  );
};

Button.propTypes = {
  onClick: PropTypes.func,
  icon: PropTypes.element,
  is_ButtonDisabled: PropTypes.bool,
  className: PropTypes.string,
  text: PropTypes.string,
};
export default Button;
