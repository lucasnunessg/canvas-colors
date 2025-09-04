import { useState } from "react";

interface Result {
  color: string;
  gray: string;
}

function App() {
  const [result, setResult] = useState<Result | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const img = new Image();
    img.src = URL.createObjectURL(file);
    setPreview(img.src);

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, img.width, img.height);
      const data = imageData.data;

      let colorPixels = 0;
      let grayPixels = 0;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i],
          g = data[i + 1],
          b = data[i + 2];

        if (r === g && g === b) {
          grayPixels++;
        } else {
          colorPixels++;
        }
      }

      const total = colorPixels + grayPixels;
      const pctColor = (colorPixels / total) * 100;
      const pctGray = (grayPixels / total) * 100;

      setResult({
        color: pctColor.toFixed(2),
        gray: pctGray.toFixed(2),
      });
    };
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Analisador do Abu</h1>
      <input type="file" accept="image/*" onChange={handleFile} />

      {preview && (
        <div style={{ marginTop: "20px" }}>
          <img
            src={preview}
            alt="preview"
            style={{ maxWidth: "300px", borderRadius: "10px" }}
          />
        </div>
      )}

      {result && (
        <div style={{ marginTop: "20px", fontSize: "18px" }}>
          <p>
            <strong>% Colorido:</strong> {result.color}%
          </p>
          <p>
            <strong>% Preto e Branco:</strong> {result.gray}%
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
