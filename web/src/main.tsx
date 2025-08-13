import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "/Users/raghuvamsinalla/Downloads/waterlily-survey/web/src/index.css";
import SurveyPage from "/Users/raghuvamsinalla/Downloads/waterlily-survey/web/src/pages/SurveyPage.tsx";
import ReviewPage from "/Users/raghuvamsinalla/Downloads/waterlily-survey/web/src/pages/ReviewPage.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SurveyPage />} />
        <Route path="/review/:surveyId/:responseId" element={<ReviewPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
