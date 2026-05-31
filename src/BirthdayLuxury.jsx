import { useState, useRef } from "react"

const childhoodPhotos = [
  "/photos/child1.jpg",
  "/photos/child2.jpg",
  "/photos/child3.jpg",
  "/photos/child4.jpg",
]

const soloPhotos = [
  "/photos/solo1.jpg",
  "/photos/solo2.jpg",
  "/photos/solo3.jpg",
]

const couplePhotos = [
  "/photos/couple1.jpg",
  "/photos/couple2.jpg",
  "/photos/couple3.jpg",
]

function PolaroidGallery({ photos }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "25px",
        marginTop: "30px",
      }}
    >
      {photos.map((photo, index) => (
        <div
          key={index}
          style={{
            background: "white",
            padding: "12px",
            width: "220px",
            borderRadius: "8px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
            transform:
              index % 2 === 0
                ? "rotate(-3deg)"
                : "rotate(3deg)",
          }}
        >
          <img
            src={photo}
            alt=""
            style={{
              width: "100%",
              height: "260px",
              objectFit: "cover",
              borderRadius: "4px",
            }}
          />
        </div>
      ))}
    </div>
  )
}
function FloatingHearts() {
  return (
    <>
      {[...Array(25)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "fixed",
            left: `${Math.random() * 100}%`,
            bottom: "-50px",
            fontSize: `${15 + Math.random() * 20}px`,
            animation: `float ${5 + Math.random() * 5}s linear infinite`,
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          ❤️
        </div>
      ))}
    </>
  )
}

export default function BirthdayLuxury() {
  const [chapter, setChapter] = useState(0)
  const audioRef = useRef(
  new Audio("/music/romantic.mp3")
)

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f0f0f",
        color: "white",
        padding: "40px",
        fontFamily: "sans-serif",
        textAlign: "center",
      }}
      >
        <FloatingHearts />

          {chapter === 0 && (
        <div className="fadeIn">
          <h1
            style={{
              fontSize: "clamp(2rem, 8vw, 4rem)",
              color: "#ff4d6d",
              marginBottom: "20px",
            }}
          >
            Happy Birthday Swara ❤️
          </h1>

          <p
            style={{
              color: "#cccccc",
              fontSize: "1.2rem",
            }}
          >
            A beautiful journey is waiting for you...
          </p>

          <button
            onClick={() => {
  audioRef.current.loop = true
  audioRef.current.volume = 1
  audioRef.current.play()

  setChapter(1)
}}
            style={{
              marginTop: "30px",
              padding: "15px 35px",
              borderRadius: "50px",
              border: "2px solid #ff4d6d",
              background: "transparent",
              color: "#ff4d6d",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Open Gift 🎁
          </button>
                </div>
      )}

      {chapter === 1 && (
        <>
          <h1 style={{ color: "#ff4d6d" }}>
            🌸 Once Upon A Time...
          </h1>

          <p style={{ color: "#cccccc" }}>
            Every beautiful story starts somewhere.
          </p>

          <PolaroidGallery photos={childhoodPhotos} />

          <button
            onClick={() => setChapter(2)}
            style={{
              marginTop: "40px",
              padding: "15px 35px",
              borderRadius: "50px",
              border: "2px solid #ff4d6d",
              background: "transparent",
              color: "#ff4d6d",
              cursor: "pointer",
            }}
          >
            Next Chapter ❤️
          </button>
        </>
      )}

      {chapter === 2 && (
        <>
          <h1 style={{ color: "#ff4d6d" }}>
            ✨ The Girl You Became
          </h1>

          <p style={{ color: "#cccccc" }}>
            Beautiful, strong and unforgettable.
          </p>

          <PolaroidGallery photos={soloPhotos} />

          <button
            onClick={() => setChapter(3)}
            style={{
              marginTop: "40px",
              padding: "15px 35px",
              borderRadius: "50px",
              border: "2px solid #ff4d6d",
              background: "transparent",
              color: "#ff4d6d",
              cursor: "pointer",
            }}
          >
            Next Chapter ❤️
          </button>
        </>
      )}
            {chapter === 3 && (
        <>
          <h1 style={{ color: "#ff4d6d" }}>
            ❤️ A Beautiful Story
          </h1>

          <p style={{ color: "#cccccc" }}>
            Two hearts. One beautiful journey.
          </p>

          <PolaroidGallery photos={couplePhotos} />

          <button
            onClick={() => setChapter(4)}
            style={{
              marginTop: "40px",
              padding: "15px 35px",
              borderRadius: "50px",
              border: "2px solid #ff4d6d",
              background: "transparent",
              color: "#ff4d6d",
              cursor: "pointer",
            }}
          >
            Final Surprise 💌
          </button>
        </>
      )}

      {chapter === 4 && (
        <>
          <h1 style={{ color: "#ff4d6d" }}>
            A Letter Awaits... 💌
          </h1>

          <div
  onClick={() => setChapter(5)}
  style={{
    marginTop: "40px",
    width: "320px",
    height: "220px",
    background: "linear-gradient(135deg,#fff0d6,#f7d7a8)",
    borderRadius: "15px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#111",
    fontWeight: "bold",
    fontSize: "2rem",
    boxShadow: "0 15px 40px rgba(0,0,0,0.4)",
    marginLeft: "auto",
    marginRight: "auto",
    transition: "0.3s",
  }}
>
  💌 Open My Letter 💌
</div>
        </>
      )}

      {chapter === 5 && (
        <>
          <div
            style={{
              maxWidth: "800px",
              background: "#fff8e7",
              color: "#222",
              padding: "40px",
              borderRadius: "15px",
              textAlign: "left",
              lineHeight: "1.8",
              boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
            }}
          >
            <h2 style={{ textAlign: "center" }}>
              Dear Swara 💖
            </h2>

            <p>
              HAPPY BIRTHDAY TO MY LOVE ❤️
            </p>

            <p>
              You are the best thing happened in my life.
            </p>

            <p>
              You are my cute lil bacha and seeing you happy
              makes me happy too.
            </p>

            <p>
              So keep smiling, keep laughing and keep being
              the amazing person you are.
            </p>

            <p>
              I LOVE YOU MY GODH GODH BAIKO ❤️
            </p>

            <h3
              style={{
                marginTop: "40px",
                textAlign: "right",
                color: "#ff4d6d",
              }}
            >
              — Rahul ❤️
            </h3>
          </div>
        </>
      )}
    </div>
  )
}