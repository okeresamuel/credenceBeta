import { motion } from "framer-motion";
import PropTypes from "prop-types";

const Button = ({ text, is_ButtonDisabled, icon, styles }) => {
  return (
    <motion.button
      disabled={is_ButtonDisabled}
      whileTap={{ scale: 0.99 }}
      className={styles}
    >
      {text}
      {icon}
    </motion.button>
  );
};

Button.propTypes = {
  icon: PropTypes.element,
  is_ButtonDisabled: PropTypes.bool,
  styles: PropTypes.string,
  text: PropTypes.string,
};
export default Button;
