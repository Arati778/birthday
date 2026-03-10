import type React from "react";
import { useEffect, useState } from "react";

type BirthdayPageProps = {
  name?: string;
};

const hearts = Array.from({ length: 40 });

export function App({ name = "Manisha" }: BirthdayPageProps) {
  const [showSurprise, setShowSurprise] = useState(false);
  const [imgSrc, setImgSrc] = useState(
    "/WhatsApp%20Image%202026-03-10%20at%206.42.50%20PM.jpeg"
  );
  const [imgFailed, setImgFailed] = useState(false);
  const [typedMessage, setTypedMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  const fullMessage =
    "You are very special to me. I hope this birthday is as wonderful and beautiful as you are.";

  useEffect(() => {
    if (!showSurprise) {
      setTypedMessage("");
      return;
    }

    let index = 0;
    setTypedMessage("");

    const id = window.setInterval(() => {
      index += 1;
      setTypedMessage(fullMessage.slice(0, index));
      if (index >= fullMessage.length) {
        window.clearInterval(id);
      }
    }, 40);

    return () => window.clearInterval(id);
  }, [showSurprise, fullMessage]);

  useEffect(() => {
    if (!showSurprise) return;
    setShowBurst(true);
    const id = window.setTimeout(() => setShowBurst(false), 2000);
    return () => window.clearTimeout(id);
  }, [showSurprise]);

  return (
    <div className="heart-page">
      {showBurst && (
        <div className="burst-confetti">
          {Array.from({ length: 80 }).map((_, index) => (
            <span key={index} className="burst-piece" />
          ))}
        </div>
      )}
      <div className="heart-container">
        {hearts.map((_, index) => (
          <span
            key={index}
            className="floating-heart"
            style={
              {
                "--x": `${Math.random() * 100}`,
                "--d": `${Math.random() * 6}`,
                "--s": `${8 + Math.random() * 6}`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <main className="heart-card">
        <h1 className="heart-title">Happy Birthday {name}</h1>
        <p className="heart-subtitle">
          May your life be filled with happiness and love 💖
        </p>

        {!showSurprise ? (
          <button
            className="heart-button"
            onClick={() => {
              setShowSurprise(true);
              setShowBurst(true);
              window.setTimeout(() => setShowBurst(false), 2000);
            }}
          >
            Click for Surprise 🎁
          </button>
        ) : (
          <div className="surprise">
            <img
              src={imgSrc}
              className="surprise-image"
              alt={`A special birthday photo for ${name}`}
              onError={() => {
                if (
                  imgSrc ===
                  "/WhatsApp%20Image%202026-03-10%20at%206.42.50%20PM.jpeg"
                ) {
                  setImgSrc("/surprise.jpg");
                  return;
                }
                if (imgSrc === "/surprise.jpg") {
                  setImgSrc("/surprise.png");
                  return;
                }
                if (imgSrc === "/surprise.png") {
                  setImgSrc("/surprise.jpeg");
                  return;
                }
                setImgFailed(true);
              }}
            />
            {imgFailed && (
              <p className="surprise-hint">
                Image not found. Make sure your photo is in the <b>public</b>{" "}
                folder. Best option: rename it to <b>surprise.jpg</b>.
              </p>
            )}
            <p className="surprise-text typewriter">{typedMessage}</p>
            <button
              className="heart-button"
              onClick={() => setShowMessage(true)}
            >
              click here 💌
            </button>

            {showMessage && (
              <p className="love-message">
                ❤️ Thank You Beautiful Girl ❤️ <br />
                ❤️ Miss You ❤️
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
