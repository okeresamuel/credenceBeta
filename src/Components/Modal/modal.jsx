
import { createPortal } from "react-dom";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import Button from "../Button/button";

function Model({
  modelType,
  btnTextContinue,
  btnTextCancle,
  toggleModel,
  isOpened,
  fireAction,
  children,
}) {
  if (!isOpened) {
    return null;
  }

  return createPortal(
    <>
      {/* background blur container */}
      <div
        className="absolute top-0 bg-[#1d2226] opacity-[0.3] w-[100vw] h-[100vh] z-[12]"
        onClick={() => toggleModel(false)}
      ></div>

      {/* if the modal type is a static one don`t show the exit btn*/}
      <motion.div>
        <div className="absolute shadow-2xl top-[50%] md:px-4 w-[400px] overflow-auto sm500:w-[90%] pb-9 h-max text-center z-20  bg-[white] p-5 left-[50%] transform -translate-x-1/2 rounded-lg -translate-y-1/2">
          <div className="text-black pt-3 space-y-6">
            <span className="leading-6">{children}</span>
          </div>
        </div>
      </motion.div>
    </>,
    document.getElementById("model")
  );
}

Model.propTypes = {
  isOpened: PropTypes.bool,
  children: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
  btnText: PropTypes.string,
  toggleModel: PropTypes.func,
  fireAction: PropTypes.func,
  modelType: PropTypes.array,
};
export default Model;
