import { useState } from "react";

function useToggle() {
  const [open, setOpen] = useState(false);

  return [open, setOpen];
}

export default useToggle;
