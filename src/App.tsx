import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainView from "@/pages/MainView";

function App() {
  return (
    <>
      React router
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainView />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
