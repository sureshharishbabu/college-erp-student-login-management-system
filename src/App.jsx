import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Attendance from "./pages/Attendance";
import Admission from "./pages/Admission";
import Courses from "./pages/Courses";
import Bonafide from "./pages/Bonafide";
import Scholarship from "./pages/Scholarship";
import ExamDetails from "./pages/ExamDetails";
import MarkStatement from "./pages/MarkStatement";
import ComplaintBox from "./pages/ComplaintBox";
import Feedback from "./pages/Feedback";
import DepartmentHeads from "./pages/DepartmentHeads";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/bonafide" element={<Bonafide />} />
        <Route path="/scholarship" element={<Scholarship />} />
        <Route path="/exam-details" element={<ExamDetails />} />
        <Route path="/mark-statement" element={<MarkStatement />} />
        <Route path="/complaint" element={<ComplaintBox />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/department-heads" element={<DepartmentHeads />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;