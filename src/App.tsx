import "./App.css";
import LoginForm from "./features/auth/components/forms/LoginForm";
import SignUpForm from "./features/auth/components/forms/SignUpForm";
import { Toaster } from "sonner";
import { BrowserRouter } from "react-router";
import Sidebar from "./layout/components/Sidebar";

function App() {
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-center" richColors />
        <Sidebar />
      </BrowserRouter>
    </>
  );
}

export default App;
