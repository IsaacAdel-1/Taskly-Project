import "./App.css";

import { Toaster } from "sonner";
import { BrowserRouter } from "react-router";

import Router from "./router/router";
import ForgotPassword from "./features/auth/components/forms/ForgotPassword";
import LoginForm from "./features/auth/components/forms/LoginForm";

function App() {
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-center" richColors />
        <Router />
        {/* <LoginForm /> */}
      </BrowserRouter>
    </>
  );
}

export default App;
