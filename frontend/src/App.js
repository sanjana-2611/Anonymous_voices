import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import PostStory from "./pages/PostStory";

function App() {
  return (
    <Router>
      <div className="bg-gray-100 min-h-screen">
        <nav className="bg-white shadow p-4 flex justify-center gap-4">
          <Link to="/" className="text-indigo-600 font-semibold">Home</Link>
          <Link to="/post" className="text-indigo-600 font-semibold">Post Story</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post" element={<PostStory />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
