import { Outlet } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useRefreshMutation } from "../../Features/AuthSlice/authApi";
import usePersistLogin from "../../Hooks/usePersist/persist";
import { useSelector } from "react-redux";
import Loader from "../../Components/Loader/AppLoader";
import Model from "../../Components/Modal/modal";

function PersistLogin() {
  const [persist, setPersist] = usePersistLogin();
  const token = useSelector((state) => state.AuthSlice.userDetails.token);
  const effectRan = useRef(false);

  const [trueSuccess, setTrueSuccess] = useState();
  const [refresh, { isUninitialized, isLoading, isSuccess, isError, error }] =
    useRefreshMutation();

    useEffect(() => {
      if (effectRan.current === true) {
        const verifyRefreshToken = async () => {
          try {
            await refresh();
            setTrueSuccess(true);
          } catch (error) {
            console.log(error);
          }
        };
        if (!token && persist === true) verifyRefreshToken();
      }
      return () => (effectRan.current = true);
  
      // eslint-disable-next-line
    }, []);
    
  let removePersist = () => {
    setPersist(false);
  };

  
  let content;
  if (!persist) {
    content = <Outlet />;
  } else if (isLoading) {
    content = <Loader />;
  } else if (isError) {
    content = (
      <Model
        modelType={"staticModal"}
        toggleModel={false}
        btnText={"login"}
        isOpened={true}
        fireAction={removePersist}
      >
        You login session has expired
      </Model>
    );
  } else if (isSuccess && trueSuccess) {
    content = <Outlet />;
  } else if (token && isUninitialized) {
    content = <Outlet />;
  } else if (!token && !isUninitialized) {
    content = <Outlet />;
  }
  return content;
}

export default PersistLogin;
