import "./index.css";
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Loader from "./Components/Loader/AppLoader";

const LandingPage = lazy(() => import("./Pages/Landingpage/landingPage"));
const Login = lazy(() => import("./Pages/Auth/Login/login"));
const SignUp = lazy(() => import("./Pages/Auth/Registration/SignUP/signUp"));
const CompleteYourProfile = lazy(() =>
  import("./Pages/Auth/Registration/CompleteYourProfile/completeProfile")
);
const OtpConfirmation = lazy(() =>
  import("./Pages/Auth/OtpConfirmation/otpConfirmation")
);
const ForgotPassword = lazy(() =>
  import("./Pages/Auth/ForgotPassword/forgotPassword")
);
const ForgotPasswordNotification = lazy(() =>
  import("./Pages/Auth/ForgotPassword/notification/notification")
);

const WaitList = lazy(() => import("./Pages/Waitlist/waitList"));
const WaitListNotification = lazy(() =>
  import("./Pages/Waitlist/notification/notification")
);

function App() {
  return (
    <>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/waitlist" element={<WaitList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/signup/completeprofile/:email/:propertyType/:role"
            element={<CompleteYourProfile />}
          />

          <Route path="/otpconfirmation" element={<OtpConfirmation />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route
            path="/forgotpassword/notification"
            element={<ForgotPasswordNotification />}
          />

          <Route
            path="/waitlist/notification"
            element={<WaitListNotification />}
          />
        </Routes>
        <Toaster />
      </Suspense>
    </>
  );
}
export default App;
