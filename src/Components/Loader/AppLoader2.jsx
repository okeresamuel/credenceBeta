import React from "react";
import { RotatingLines } from "react-loader-spinner";

function AppLoader2() {
  return (
    <RotatingLines
      visible={true}
      height="16"
      width="16"
      color="white"
      strokeWidth="5"
      animationDuration="0.75"
      ariaLabel="rotating-lines-loading"
    />
  );
}

export default AppLoader2;
