import "./App.css";

import { Toaster } from "sonner";
import { BrowserRouter } from "react-router";

import Router from "./router/router";

function App() {
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-center" richColors />
        <Router />
      </BrowserRouter>
    </>
  );
}

export default App;
