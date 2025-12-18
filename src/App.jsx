import React from "react";
import Editor from "./components/Editor";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import "./styles/Global.css";
import "./styles/Editor.css";

function App() {
  return (
    <>
      <Header />

      <div className="editor-page">
        <div className="custom-editor-card">
          <Editor />
        </div>
      </div>

      <Footer />
    </>
  );
}

export default App;
