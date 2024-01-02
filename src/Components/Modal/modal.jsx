import { createPortal } from "react-dom";
import PropTypes from "prop-types";
import { motion } from "framer-motion";

function Model({
  modelType,
  isOpened,
  btnText,
  toggleModel,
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
        onClick={() => !modelType && toggleModel(false)}
      ></div>

      {/* if the modal type is a static one don`t show the exit btn*/}
      <motion.div>
        <div className="absolute shadow-2xl top-[50%] md:w-[90vw] md:px-4 w-[400px] text-center z-20  bg-[#1d2226] p-5 pb-7 left-[50%] transform -translate-x-1/2 rounded-lg -translate-y-1/2">
          <div className="text-white pt-3 space-y-5">
            <span className="leading-5">{children}</span>

            {btnText && (
              <div
                className="cursor-pointer bg-red-600 w-max m-auto py-1 px-5 rounded-sm"
                onClick={() => fireAction()}
              >
                {btnText}
              </div>
            )}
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
