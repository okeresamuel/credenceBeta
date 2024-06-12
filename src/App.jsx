import "./index.css";
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ErrorBoundary } from "react-error-boundary";
import Loader from "./Components/Loader/AppLoader";
import PrivateRoutes from "./layouts/protectedRoutes/privateRoutes";
import PublicRoutes from "./layouts/protectedRoutes/publicRoutes";
import { Fallback } from "./Errorpages/ErrorBoundaryFallback";

// Private pages
const Dashboard = lazy(() => import("./Pages/Dashboard/dashboard"));
const Settings = lazy(() => import("./Pages/Dashboard/settings"));
const UpcomingPayments = lazy(() =>
  import("./Pages/Dashboard/upcomingPayments")
);
const TransactionHistory = lazy(() =>
  import("./Pages/Dashboard/transactionHistory")
);
const VerifyProperty = lazy(() => import("./Pages/Dashboard/verifyProperty"));
const Admin = lazy(() => import("./Pages/AdminPanel/AdminHeader"));
const PropertyDetailsPage = lazy(() =>
  import("./Pages/AdminPanel/PropertyOwners/propertyDetails")
);
const CreateBill = lazy(() => import("./Pages/Dashboard/createBill"));
const PropertyOwnerInfoPage = lazy(() =>
  import("./Pages/AdminPanel/PropertyOwners/propertyOwnersInfo")
);

// Public pages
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
const ResetPassword = lazy(() =>
  import("./Pages/Auth/ResetPassword/resetPassword")
);
const PageNotFound = lazy(() => import("./Errorpages/pageNotFound"));

function App() {
  return (
    <>
      <ErrorBoundary FallbackComponent={Fallback}>
        <Suspense fallback={<Loader />}>
          <Routes>
            {/* public routes */}
            <Route element={<PublicRoutes />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/waitlist" element={<WaitList />} />
              <Route
                path="/waitlist/notification"
                element={<WaitListNotification />}
              />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route
                path="/signup/completeprofile/:email/:propertyType/:role"
                element={<CompleteYourProfile />}
              />
              <Route
                path="/otpconfirmation/:email"
                element={<OtpConfirmation />}
              />
              <Route path="/forgotpassword" element={<ForgotPassword />} />
              <Route
                path="/forgotpassword/resetPassword"
                element={<ResetPassword />}
              />
              <Route
                path="/forgotpassword/notification"
                element={<ForgotPasswordNotification />}
              />
            </Route>

            {/* private... */}
            <Route element={<PrivateRoutes />}>
              <Route element={<Dashboard />}>
                <Route
                  path="/dashboard/overview"
                  element={
                    <TransactionHistory
                      billName={["Paid Bills", "Pending Bills"]}
                    />
                  }
                />
                <Route
                  path="/dashboard/wallet"
                  element={
                    <TransactionHistory
                      billName={["Created Bills", "Transaction History"]}
                    />
                  }
                />
                <Route path="/dashboard/createbill" element={<CreateBill />} />
                <Route path="/dashboard/pay" element={<UpcomingPayments />} />
                <Route path="/dashboard/settings" element={<Settings />} />
                <Route
                  path="/dashboard/verifyproperty"
                  element={<VerifyProperty />}
                />
              </Route>
              <Route path="/admin" element={<Admin />} />
              <Route
                path="/admin/propertyowner/info"
                element={<PropertyOwnerInfoPage />}
              />
              <Route
                path="/admin/propertyowner/info/propertydetails"
                element={<PropertyDetailsPage />}
              />
            </Route>

            <Route path="*" element={<PageNotFound />} />
          </Routes>
          <Toaster />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}
export default App;
