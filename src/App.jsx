import { useState, useEffect, useRef } from "react";
import "./index.css";

const hearts = ["❤️", "💖", "💗", "💓", "💕", "💖", "💝", "🌸", "✨", "🌺", "🌍", "🌎", "🌏", "💘", "💞", "🌕", "💍"];

function FloatingEmoji({ style, emoji }) {
  return (
    <div style={{
      position: "fixed",
      fontSize: `${Math.random() * 20 + 14}px`,
      animation: `floatUp ${Math.random() * 5 + 5}s ease-in forwards`,
      pointerEvents: "none",
      zIndex: 9999,
      ...style
    }}>
      {emoji || hearts[Math.floor(Math.random() * hearts.length)]}
    </div>
  );
}

const slides = [
  { id: "intro", bg: "radial-gradient(circle at center, #2d0015 0%, #050005 100%)", accent: "#ff6b9d" },
  { id: "spark", bg: "radial-gradient(circle at center, #1a0a2e 0%, #050005 100%)", accent: "#c084fc" },
  { id: "soul", bg: "radial-gradient(circle at center, #0a001a 0%, #050005 100%)", accent: "#818cf8" },
  { id: "small", bg: "radial-gradient(circle at center, #2e1a0a 0%, #050005 100%)", accent: "#fbbf24" },
  { id: "effort", bg: "radial-gradient(circle at center, #0a2e1a 0%, #050005 100%)", accent: "#6ee7b7" },
  { id: "strength", bg: "radial-gradient(circle at center, #2e0a1a 0%, #050005 100%)", accent: "#f43f5e" },
  { id: "beauty", bg: "radial-gradient(circle at center, #1a1a2e 0%, #050005 100%)", accent: "#60a5fa" },
  { id: "silence", bg: "radial-gradient(circle at center, #0f172a 0%, #050005 100%)", accent: "#94a3b8" },
  { id: "always", bg: "radial-gradient(circle at center, #1e1b4b 0%, #050005 100%)", accent: "#a5b4fc" },
  { id: "map", bg: "radial-gradient(circle at center, #064e3b 0%, #050005 100%)", accent: "#34d399" },
  { id: "world", bg: "radial-gradient(circle at center, #1e3a8a 0%, #050005 100%)", accent: "#93c5fd" },
  { id: "dream", bg: "radial-gradient(circle at center, #4c1d95 0%, #050005 100%)", accent: "#ddd6fe" },
  { id: "letter", bg: "radial-gradient(circle at center, #831843 0%, #050005 100%)", accent: "#fda4af" },
  { id: "promise", bg: "radial-gradient(circle at center, #701a75 0%, #050005 100%)", accent: "#f5d0fe" },
  { id: "proposal", bg: "radial-gradient(circle at center, #1a0005 0%, #050005 100%)", accent: "#ff6b9d" },
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [floatingEmojis, setFloatingEmojis] = useState([]);
  const [emojiId, setEmojiId] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [started, setStarted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const spawnEmojis = (x, y, count = 5) => {
    const newEmojis = Array.from({ length: count }, (_, i) => ({
      id: emojiId + i,
      emoji: hearts[Math.floor(Math.random() * hearts.length)],
      style: {
        left: `${x + (Math.random() - 0.5) * 120}px`,
        bottom: `${window.innerHeight - y}px`,
      }
    }));
    setEmojiId(id => id + count);
    setFloatingEmojis(prev => [...prev, ...newEmojis]);
    setTimeout(() => {
      setFloatingEmojis(prev => prev.filter(e => !newEmojis.find(n => n.id === e.id)));
    }, 6000);
  };

  const handleClick = (e) => {
    spawnEmojis(e.clientX, e.clientY, 4);
  };

  const goNext = (e) => {
    if (e) e.stopPropagation();
    if (currentSlide < slides.length - 1) setCurrentSlide(s => s + 1);
  };

  const goPrev = (e) => {
    if (e) e.stopPropagation();
    if (currentSlide > 0) setCurrentSlide(s => s - 1);
  };

  const moveNoButton = () => {
    const x = Math.random() * (window.innerWidth - 180);
    const y = Math.random() * (window.innerHeight - 80);
    setNoPos({ x, y });
  };

  useEffect(() => {
    setNoPos({ x: window.innerWidth / 2 + 130, y: window.innerHeight / 2 + 100 });
  }, []);

  const slide = slides[currentSlide];

  if (!started) {
    return (
      <div onClick={handleClick} style={{
        height: "100vh", width: "100vw", background: "radial-gradient(circle at center, #1a0005 0%, #050005 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        fontFamily: "'Georgia', serif", color: "white", overflow: "hidden", position: "relative", cursor: "pointer",
      }}>
        {floatingEmojis.map(e => <FloatingEmoji key={e.id} style={e.style} emoji={e.emoji} />)}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {Array.from({length: 40}).map((_, i) => (
            <div key={i} className="star" style={{
              left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 12 + 4}px`, animationDelay: `${Math.random() * 3}s`,
            }}>✦</div>
          ))}
        </div>
        <div style={{ textAlign: "center", animation: "fadeIn 1.5s ease-out forwards", zIndex: 10, padding: "0 20px" }}>
          <div style={{ fontSize: "clamp(60px, 10vw, 90px)", animation: "heartbeat 2s ease infinite", marginBottom: "15px" }}>❤️🌍❤️</div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 9vw, 4.5rem)", fontWeight: 700,
            background: "linear-gradient(90deg, #ff6b9d, #fbbf24, #c084fc, #ff6b9d)",
            backgroundSize: "300% 300%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 4s linear infinite", marginBottom: "12px", lineHeight: 1.1,
          }}>For The One Who Holds My World... 🌍💖</h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.15rem", fontFamily: "'Lato', sans-serif", fontWeight: 300, marginBottom: "40px", letterSpacing: "2px", maxWidth: "700px", margin: "0 auto 40px" }}>
            This isn't just a website... it's every heartbeat I've ever missed, every prayer I've ever whispered, and every ounce of love I hold for you. ❤️
          </p>
          <button onClick={(e) => { e.stopPropagation(); setStarted(true); }} style={{
            background: "linear-gradient(135deg, #ff6b9d, #e11d6b)", border: "none", color: "white",
            padding: "18px 60px", borderRadius: "60px", fontSize: "1.2rem", fontFamily: "'Playfair Display', serif",
            cursor: "pointer", animation: "glow 2s ease infinite, pulse 2.2s ease infinite", letterSpacing: "1.5px",
            boxShadow: "0 15px 40px rgba(255, 107, 157, 0.4)",
          }}>
            Enter My Soul 💌
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} onClick={handleClick} style={{
      height: "100vh", width: "100vw", background: slide.bg, transition: "background 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
      display: "flex", flexDirection: "column", fontFamily: "'Georgia', serif", color: "white", overflow: "hidden", position: "relative",
    }}>
      {floatingEmojis.map(e => <FloatingEmoji key={e.id} style={e.style} emoji={e.emoji} />)}
      
      {/* Dynamic star field */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
        {Array.from({length: 25}).map((_, i) => (
          <div key={i} className="star" style={{
            left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 10 + 4}px`, animationDelay: `${Math.random() * 5}s`,
          }}>✦</div>
        ))}
      </div>

      {/* Progress Dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: "5px", padding: "12px", zIndex: 10 }}>
        {slides.map((_, i) => (
          <div key={i} onClick={(e) => { e.stopPropagation(); setCurrentSlide(i); }} style={{
            width: i === currentSlide ? "32px" : "6px", height: "6px", borderRadius: "3px",
            background: i === currentSlide ? slide.accent : "rgba(255,255,255,0.15)",
            cursor: "pointer", transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          }} />
        ))}
      </div>

      <div key={currentSlide} className="slide-content" style={{ flex: 1, padding: "0 20px" }}>
        
        {currentSlide === 0 && (
          <div style={{ textAlign: "center", animation: "zoomIn 0.8s ease-out" }}>
            <div style={{ fontSize: "75px", animation: "heartbeat 2s ease infinite", marginBottom: "15px" }}>💖🌍❤️</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 5vw, 3rem)", fontStyle: "italic", color: slide.accent, marginBottom: "15px" }}>
              Hey Kira... My Whole World... ❤️
            </h2>
            <p style={{ fontSize: "clamp(1rem, 3vw, 1.3rem)", lineHeight: 1.8, color: "rgba(255,255,255,0.95)", fontFamily: "'Lato', sans-serif", fontWeight: 300, maxWidth: "650px", margin: "0 auto" }}>
              I stayed up until the world went quiet, trying to find words for a love that has no end. You aren't just a person to me... you are the reason my heart beats at all. <br /><br />
              This is my soul... 15 chapters of a love that will last until the stars themselves burn out. 🌸✨
            </p>
          </div>
        )}

        {currentSlide === 1 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "float 4s ease infinite", marginBottom: "15px" }}>✨🔭❤️</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 5vw, 2.8rem)", color: slide.accent, marginBottom: "20px" }}>
              The Moment My World Tilted... 🌍✨
            </h2>
            <div className="reason-card">
              <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.9)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                I can still feel the exact second my heart recognized yours. It wasn't just a meeting... it was a homecoming. In that single moment, every random path I'd ever walked finally made sense. It led to you. ❤️
              </p>
            </div>
            <p style={{ marginTop: "20px", fontSize: "0.95rem", opacity: 0.7, fontStyle: "italic" }}>I knew right then... you were the piece of the universe I'd been missing. 🌙</p>
          </div>
        )}

        {currentSlide === 2 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "heartbeat 3s ease infinite", marginBottom: "15px" }}>🌸🛡️❤️</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 5vw, 2.8rem)", color: slide.accent, marginBottom: "20px" }}>
              The Purest Heart I've Ever Known... ❤️
            </h2>
            <div className="reason-card" style={{ animationDelay: "0.2s" }}>
              <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.9)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                Kira, your soul has a light that outshines everything else. You are genuinely, breathtakingly kind. In a world full of noise, you are my quiet sanctuary. I love the way your heart works... it's the most beautiful thing I've ever seen. 💓🌍
              </p>
            </div>
          </div>
        )}

        {currentSlide === 3 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "float 5s ease-in-out infinite", marginBottom: "15px" }}>🧁🌙💖</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 5vw, 2.8rem)", color: slide.accent, marginBottom: "20px" }}>
              The Small Things... That Are My Everything ❤️
            </h2>
            <div className="reason-card">
              <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "rgba(255,255,255,0.9)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                The way you say my name... the way you laugh when you're tired... the tiny habits you think nobody notices. I notice them all. I cherish them all. You are a collection of a thousand perfect details that I want to study for the rest of my life. 🌸✨
              </p>
            </div>
          </div>
        )}

        {currentSlide === 4 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "heartbeat 2.5s ease infinite", marginBottom: "15px" }}>⚓🥺❤️‍🩹</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 4.5vw, 2.6rem)", color: slide.accent, marginBottom: "10px" }}>
              Thank You For Staying... ❤️
            </h2>
            <p style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Lato', sans-serif", fontSize: "0.95rem", marginBottom: "20px", fontStyle: "italic" }}>
              When I was hardest to love... you loved me the most.
            </p>
            <div className="reason-card">
              <p style={{ fontSize: "1.05rem", lineHeight: 1.7, color: "rgba(255,255,255,0.95)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                I know I'm difficult. I pull away, I stay silent when I should speak, I get lost in my own head. But you? You never let go of my hand. You saw my jagged edges and called them art. You saved me, and I will spend forever trying to be worthy of that. ❤️‍🩹🌍
              </p>
            </div>
          </div>
        )}

        {currentSlide === 5 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "float 4s ease infinite", marginBottom: "15px" }}>💪💎✨</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 5vw, 2.8rem)", color: slide.accent, marginBottom: "20px" }}>
              Your Strength Is My Shield... ❤️
            </h2>
            <div className="reason-card">
              <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.9)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                Kira, you are the strongest person I know. Your resilience, your grace under pressure... it leaves me in awe every single day. When I feel weak, I think of you, and it gives me the power to keep going. I'm so proud to be the one who stands by your side. 💪💖
              </p>
            </div>
          </div>
        )}

        {currentSlide === 6 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "heartbeat 4s ease infinite", marginBottom: "15px" }}>✨👁️💘</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 4.5vw, 2.6rem)", color: slide.accent, marginBottom: "20px" }}>
              I See My Whole Future In Your Eyes... ❤️
            </h2>
            <div className="reason-card">
              <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.95)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                I look at you and I don't see a face... I see home. I see every tomorrow I've ever wanted. The way your eyes light up when you're happy is the most stunning sight in the entire world. I never want to stop being the reason they shine. 🌸🌍✨
              </p>
            </div>
          </div>
        )}

        {currentSlide === 7 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "float 6s ease-in-out infinite", marginBottom: "15px" }}>🎧🌌⚓</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 5vw, 2.8rem)", color: slide.accent, marginBottom: "20px" }}>
              The Power Of Our Silence... ❤️
            </h2>
            <div className="reason-card">
              <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.9)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                I love that we can be silent together and still have the deepest conversation. In a world that's always screaming, you are the only one who truly hears my soul. My peace lives in the space between us when we're just... being. ⚓💖
              </p>
            </div>
          </div>
        )}

        {currentSlide === 8 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "heartbeat 2s ease infinite", marginBottom: "15px" }}>🌏🤝💟</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 5vw, 2.8rem)", color: slide.accent, marginBottom: "15px" }}>
              Always My Constant... ❤️
            </h2>
            <div className="reason-card">
              <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.95)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                Through every spiral, every doubt, and every high and low... you've been the one constant. You are the rhythm my heart depends on. Thank you for never giving up on our love, even when it was difficult. You are my North Star, Kira. 🌟🌍
              </p>
            </div>
          </div>
        )}

        {currentSlide === 9 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "float 3s ease infinite", marginBottom: "15px" }}>🧭🌎🗺️</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 4.5vw, 2.6rem)", color: slide.accent, marginBottom: "20px" }}>
              Every Path Led To You... ❤️
            </h2>
            <div className="reason-card">
              <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.9)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                I look back at my life before you, and every mistake, every turn, and every prayer finally makes sense. They weren't just random events... they were the map that brought me to the most beautiful destination I've ever known. You. 🌍🌎🌏❤️
              </p>
            </div>
          </div>
        )}

        {currentSlide === 10 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "80px", animation: "heartbeat 1.5s ease infinite", marginBottom: "15px" }}>🌍🌎🌏❤️</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 6vw, 3.5rem)", color: slide.accent, marginBottom: "20px" }}>
              You ARE My World... ❤️
            </h2>
            <div style={{ background: "rgba(255,255,255,0.05)", padding: "25px", borderRadius: "30px", backdropFilter: "blur(15px)" }}>
              <p style={{ fontSize: "1.3rem", lineHeight: 1.8, color: "#fff", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                I don't need to visit the Seven Wonders... because I'm looking at the only one that matters. You are my entire world, Kira. My atmosphere, my gravity, my light. Without you, the universe is just empty space. ❤️🌍
              </p>
            </div>
          </div>
        )}

        {currentSlide === 11 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "float 4s ease-in-out infinite", marginBottom: "15px" }}>🌕✨🌙</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 5vw, 3rem)", color: slide.accent, marginBottom: "15px" }}>
              The Dream I Never Dared To Have... ❤️
            </h2>
            <div className="reason-card">
              <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.95)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                I used to dream of a love like this, but I never believed I was worthy of it. Then you looked at me with those eyes, and for the first time in my life, I felt enough. You are the miracle I didn't know I could ask for. ✨🌙❤️
              </p>
            </div>
          </div>
        )}

        {currentSlide === 12 && (
          <div style={{ textAlign: "center", width: "100%", maxWidth: "700px", margin: "0 auto" }}>
            <div style={{ fontSize: "45px", marginBottom: "10px" }}>💌💝📜</div>
            <div style={{
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,107,157,0.2)",
              borderRadius: "30px", padding: "28px", textAlign: "left", lineHeight: 1.6,
              fontFamily: "'Lato', sans-serif", fontWeight: 300, fontSize: "0.98rem", color: "rgba(255,255,255,0.92)",
              maxHeight: "58vh", overflowY: "auto", scrollbarWidth: "none", boxSizing: "border-box"
            }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: slide.accent, fontSize: "1.2rem", marginBottom: "12px" }}>Dearest Kira... My Whole Soul ❤️,</p>
              <p style={{ marginBottom: "15px" }}>
                I have spent my whole life feeling like a puzzle with missing pieces... until I met you. You didn't just fill the gaps; you showed me the whole picture. I know I'm messy. I know I stay silent when I should speak. I'm probably not the hero you imagined. ❤️‍🩹
              </p>
              <p style={{ marginBottom: "15px" }}>
                But you looked at my soul and called it home. You, with your breathtaking heart and your beautiful eyes... you didn't run. You stayed... and you saved me without even knowing it. 🌍💖
              </p>
              <p style={{ marginBottom: "15px" }}>
                You are my first thought, my last breath, and my entire world. You are my home, Kira... my everything, Krishi. I promise to spend every day of the rest of my life trying to be the man you deserve. ❤️
              </p>
              <p style={{ color: slide.accent, fontStyle: "italic", marginBottom: "15px", borderLeft: `3px solid ${slide.accent}`, paddingLeft: "15px" }}>
                I love you more than life itself. Not just for today, but for every storm we face together... until the very stars burn out and the world goes cold. ❤️♾️
              </p>
              <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "rgba(255,255,255,0.6)", marginTop: "20px", textAlign: "right" }}>
                Forever yours, always and eternally...<br />
                <span style={{ color: slide.accent, fontSize: "1.4rem" }}>Pinu ❤️🌍❤️</span>
              </p>
            </div>
          </div>
        )}

        {currentSlide === 13 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px", animation: "heartbeat 2s ease-in-out infinite", marginBottom: "15px" }}>💍 VOW ✨❤️</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 5vw, 3rem)", color: slide.accent, marginBottom: "20px" }}>
              My Sacred Promise To You... ❤️
            </h2>
            <div className="reason-card">
              <p style={{ fontSize: "1.15rem", lineHeight: 1.8, color: "rgba(255,255,255,0.95)", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                I promise to protect your heart as if it were my own... because it is. I promise to be your strength when you are weak, your peace when you are troubled, and your home when you are lost. I am yours, completely and eternally. 💍❤️♾️
              </p>
            </div>
          </div>
        )}

        {currentSlide === 14 && (
          <div style={{ textAlign: "center", position: "relative", animation: "zoomIn 0.8s ease-out" }}>
            {answered ? (
              <div style={{ animation: "pulse 2s infinite" }}>
                <div style={{ fontSize: "90px", animation: "heartbeat 1s ease infinite", marginBottom: "20px" }}>❤️♾️🌍</div>
                <h2 style={{
                  fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 6vw, 4rem)",
                  background: "linear-gradient(90deg, #ff6b9d, #fbbf24, #c084fc)",
                  backgroundSize: "200% 200%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  animation: "shimmer 3s linear infinite", marginBottom: "20px",
                }}>
                  She said YES!! ❤️🌍🎉
                </h2>
                <p style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300, fontSize: "1.4rem", color: "rgba(255,255,255,0.95)", lineHeight: 1.7 }}>
                  My Life. My Home. My Forever.<br />
                  <span style={{ color: "#ff6b9d", fontWeight: 700 }}>I love you, Kira... with everything I am, forever and always. ❤️♾️</span>
                </p>
              </div>
            ) : (
              <div style={{ width: "100%", maxWidth: "650px" }}>
                <div style={{ fontSize: "75px", animation: "heartbeat 1.5s ease infinite", marginBottom: "20px" }}>🌍❤️💍</div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 5.5vw, 3.2rem)", color: slide.accent, marginBottom: "15px" }}>
                  So here I am... 💖
                </h2>
                <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "1.4rem", color: "rgba(255,255,255,0.95)", marginBottom: "30px" }}>
                  Asking you with my whole soul, and every piece of my heart...
                </p>
                <div style={{
                  background: "rgba(255,107,157,0.12)", border: "1px solid rgba(255,107,157,0.4)",
                  borderRadius: "30px", padding: "30px", marginBottom: "35px", animation: "glow 2.5s ease infinite",
                }}>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.7rem", color: "white", lineHeight: 1.6 }}>
                    Kira, will you be my girlfriend...<br />
                    <span style={{ color: slide.accent, fontStyle: "italic", fontWeight: 700 }}>my only sanctuary, my whole world,</span><br />
                    now, and until the very end of time? ❤️🌍💖
                  </p>
                </div>
                <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
                  <button onClick={(e) => { e.stopPropagation(); setAnswered(true); spawnEmojis(window.innerWidth/2, window.innerHeight/2, 35); }} style={{
                    background: "linear-gradient(135deg, #ff6b9d, #e11d6b)", border: "none", color: "white",
                    padding: "18px 60px", borderRadius: "60px", fontSize: "1.25rem", fontFamily: "'Playfair Display', serif",
                    cursor: "pointer", animation: "glow 2s ease infinite, pulse 1.5s ease-in-out infinite",
                    boxShadow: "0 15px 40px rgba(255, 107, 157, 0.5)",
                  }}>
                    Yes, Forever ❤️
                  </button>
                  <button
                    onMouseEnter={moveNoButton} onTouchStart={moveNoButton} onClick={(e) => { e.stopPropagation(); moveNoButton(); }}
                    style={{
                      position: "fixed", left: `${noPos.x}px`, top: `${noPos.y}px`,
                      background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)",
                      color: "rgba(255,255,255,0.45)", padding: "14px 32px", borderRadius: "60px", fontSize: "0.9rem",
                      fontFamily: "'Lato', sans-serif", cursor: "pointer", transition: "all 0.2s cubic-bezier(0.18, 0.89, 0.32, 1.28)", zIndex: 1000,
                    }}>
                    No (Try me! 😜)
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation BOTTOM */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "18px 40px", zIndex: 10, background: "rgba(0,0,0,0.2)", backdropFilter: "blur(10px)"
      }}>
        <button className="nav-btn" onClick={goPrev} style={{ opacity: currentSlide === 0 ? 0.2 : 1, cursor: currentSlide === 0 ? "default" : "pointer" }}>
          ← Deep Back
        </button>
        <span style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", letterSpacing: "3px", fontWeight: 700 }}>
           {currentSlide + 1} OF {slides.length} ❤️
        </span>
        <button className="nav-btn" onClick={goNext} style={{ opacity: currentSlide === slides.length - 1 ? 0.2 : 1, cursor: currentSlide === slides.length - 1 ? "default" : "pointer" }}>
          More Love →
        </button>
      </div>
    </div>
  );
}
