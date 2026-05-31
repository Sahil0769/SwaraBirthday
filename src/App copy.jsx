import { useState } from "react"

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [code, setCode] = useState("")
  const [chapter, setChapter] = useState(0)
const [giftOpened, setGiftOpened] = useState(false)
  if (!unlocked) {
    return (
      <div
        style={{
          height: "100vh",
          background: "#0f0f0f",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <h1
          style={{
            color: "#ff4d6d",
            fontSize: "3rem",
            marginBottom: "20px",
          }}
        >
          A Special Birthday Surprise 💖
        </h1>

        <p style={{ color: "#cccccc", marginBottom: "20px" }}>
          Enter the Secret Code
        </p>

        <input
          type="password"
          placeholder="Enter Secret Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={{
            padding: "12px",
            width: "250px",
            borderRadius: "10px",
            border: "1px solid #ff4d6d",
            background: "#1a1a1a",
            color: "white",
            outline: "none",
          }}
        />

        <button
          onClick={() => {
            if (code === "010607") {
              setUnlocked(true)
            } else {
              alert("Wrong code ❤️")
            }
          }}
          style={{
            marginTop: "20px",
            padding: "12px 30px",
            borderRadius: "50px",
            border: "2px solid #ff4d6d",
            background: "transparent",
            color: "#ff4d6d",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Unlock ❤️
        </button>
      </div>
    )
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f0f0f",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: "sans-serif",
        padding: "20px",
      }}
    >
      <h1
        style={{
          fontSize: "4rem",
          color: "#ff4d6d",
          fontWeight: "bold",
          textShadow: "0 0 20px rgba(255,77,109,0.5)",
          marginBottom: "20px",
        }}
      >
        Happy Birthday Swara ❤️
      </h1>

      <p style={{ marginBottom: "20px" }}>
        A little surprise is waiting for you...
      </p>

      <button
        onClick={() => setGiftOpened(true)}
        style={{
          marginTop: "10px",
          padding: "15px 35px",
          borderRadius: "50px",
          border: "2px solid #ff4d6d",
          background: "transparent",
          color: "#ff4d6d",
          fontWeight: "bold",
          cursor: "pointer",
          fontSize: "1rem",
        }}
      >
        Open Gift 🎁
      </button>

      {giftOpened && (
        <div
          style={{
            marginTop: "40px",
            padding: "25px",
            border: "1px solid #ff4d6d",
            borderRadius: "20px",
            maxWidth: "600px",
            textAlign: "center",
            background: "rgba(255,77,109,0.05)",
          }}
        >
          <h2 style={{ color: "#ff4d6d" }}>
            Dear Swara 💖
          </h2>

          <p>
            Today is all about celebrating the amazing person you are.
            May your day be filled with happiness, laughter, beautiful memories,
            and everything that makes you smile.
          </p>
        </div>
      )}
    </div>
  )
}