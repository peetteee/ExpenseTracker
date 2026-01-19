import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Expenses from "./pages/Expenses";
import Navigation from "./parts/Navigation";

function App() {
    return (
        <BrowserRouter>
            <Navigation />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/expenses" element={<Expenses />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
