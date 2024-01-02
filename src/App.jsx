import "./index.css";
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Loader from "./Components/Loader/AppLoader";

const LandingPage = lazy(() => import("./Pages/Landingpage/landingPage"));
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
