import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");

  // handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    // validation: only images
    if (!selectedFile.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }

    setError("");
    setFile(selectedFile);

    // create preview URL
    const imageUrl = URL.createObjectURL(selectedFile);
    setPreview(imageUrl);
  };

  // remove file
  const removeFile = () => {
    setFile(null);
    setPreview(null);
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>File Upload with Preview</h2>

      {/* INPUT */}
      <input type="file" onChange={handleFileChange} />

      {/* ERROR */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* PREVIEW */}
      {preview && (
        <div style={{ marginTop: "20px" }}>
          <img
            src={preview}
            alt="preview"
            style={{ width: "100%", borderRadius: "8px" }}
          />

          <button onClick={removeFile} style={{ marginTop: "10px" }}>
            Remove
          </button>
        </div>
      )}

      {/* FILE INFO */}
      {file && (
        <p>
          Selected: <b>{file.name}</b>
        </p>
      )}
    </div>
  );
}

export default App;