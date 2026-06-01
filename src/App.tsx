import { useState } from "react";

const API_KEY = "e87bd54cd5623b5ec52da4962db2051af0d74d3f6d0a12e4fc3b82b74711f3ac"; // <-- replace this

interface ImageResult {
  original: string;
  title: string;
  source: string;
}

export default function App() {
  const [images, setImages] = useState<ImageResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const fetchImages = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(
        `https://serpapi.com/search.json?engine=google_images&q=bitcoin+cryptocurrency&api_key=${API_KEY}`
      );
      const data = await res.json();
      setImages(data.images_results || []);
    } catch (err) {
      console.error("Failed to fetch:", err);
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #0a0a0a, #1a1000)",
        fontFamily: "'Georgia', serif",
        margin: "0",
        padding: "0",
        color: "white",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          paddingTop: "50px",
          paddingBottom: "30px",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            fontWeight: "bold",
            color: "#f7931a",
            letterSpacing: "4px",
            textTransform: "uppercase",
            textDecoration: "none",
            marginBottom: "10px",
          }}
        >
          ₿ Bitcoin Gallery
        </h1>
        <p
          style={{
            color: "#aaa",
            fontSize: "16px",
            lineHeight: "1.6",
            letterSpacing: "1px",
          }}
        >
          Explore the world of Bitcoin through images
        </p>

        <button
          onClick={fetchImages}
          style={{
            marginTop: "20px",
            backgroundColor: "#f7931a",
            color: "white",
            border: "none",
            borderRadius: "30px",
            padding: "14px 40px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(247,147,26,0.4)",
            transition: "0.3s",
            letterSpacing: "1px",
            textTransform: "uppercase",
          }}
          onMouseOver={(e) =>
            ((e.target as HTMLButtonElement).style.opacity = "0.8")
          }
          onMouseOut={(e) =>
            ((e.target as HTMLButtonElement).style.opacity = "1")
          }
        >
          {loading ? "Loading..." : "Load Bitcoin Images"}
        </button>
      </div>

      {/* Image Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap" as const,
          justifyContent: "center",
          gap: "20px",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        {searched && images.length === 0 && !loading && (
          <p style={{ color: "#aaa", fontSize: "18px" }}>No images found.</p>
        )}

        {images.map((img, index) => (
          <div
            key={index}
            style={{
              width: "280px",
              borderRadius: "15px",
              overflow: "hidden",
              border: "1px solid #333",
              boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
              backgroundColor: "#111",
              transition: "0.3s",
              cursor: "pointer",
            }}
            onMouseOver={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform =
                "scale(1.03)";
              (e.currentTarget as HTMLDivElement).style.boxShadow =
                "0 8px 30px rgba(247,147,26,0.3)";
            }}
            onMouseOut={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
              (e.currentTarget as HTMLDivElement).style.boxShadow =
                "0 4px 15px rgba(0,0,0,0.5)";
            }}
          >
            <img
              src={img.original}
              alt={img.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
              }}
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />
            <div style={{ padding: "12px 16px" }}>
              <p
                style={{
                  fontSize: "13px",
                  color: "#f7931a",
                  fontWeight: "bold",
                  marginBottom: "4px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap" as const,
                }}
              >
                {img.title || "Bitcoin Image"}
              </p>
              <p
                style={{
                  fontSize: "11px",
                  color: "#666",
                  marginTop: "4px",
                }}
              >
                {img.source || "Unknown source"}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          paddingTop: "40px",
          paddingBottom: "30px",
          color: "#444",
          fontSize: "13px",
          borderTop: "1px solid #222",
          marginTop: "40px",
        }}
      >
        Bitcoin Image Gallery · Powered by SerpAPI
      </div>
    </div>
  );
}