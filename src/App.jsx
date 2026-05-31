import { useState } from "react"
import "./App.css"
import BirthdayLuxury from "./BirthdayLuxury"

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [code, setCode] = useState("")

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
        <h1 style={{ color: "#ff4d6d" }}>
          A Special Birthday Surprise 💖
        </h1>

        <input
          type="password"
          placeholder="Enter Secret Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "10px",
            marginTop: "20px",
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
          }}
        >
          Unlock ❤️
        </button>
      </div>
    )
  }

  return <BirthdayLuxury />
}