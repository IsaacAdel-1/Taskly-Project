import "./App.css";

import { Toaster } from "sonner";
import { BrowserRouter } from "react-router";

import Layout from "./layout/pages/Layout";

function App() {
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-center" richColors />
        <Layout />
      </BrowserRouter>
    </>
  );
}

export default App;
