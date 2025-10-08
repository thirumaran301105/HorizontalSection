import React from "react";
import HorizontalSection from "./components/HorizontalSection.jsx";

const App = () => {
  return (
    <>
      <section
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fff",
        }}
      >
        <h1 style={{ fontSize: "3rem", color: "#222" }}>Scroll Down ⬇</h1>
      </section>

      <HorizontalSection />

      <section
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#e2e8f0",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", color: "#111" }}>
          Vertical Scroll Resumes ↓
        </h2>
      </section>
    </>
  );
};

export default App;
