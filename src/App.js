import { useState, useEffect, useCallback, useRef } from "react";


const motivations = [
  "🌸 Radha Rani ki kripa aap par bani rahe!",
  "💛 Har naam ek pushp hai Radha Rani ke charnon mein!",
  "🪷 Aapka prem din-din badhta jaye!",
  "✨ Radha naam jaap se man shudh hota hai!",
  "🌼 Aap bahut achha kar rahe hain, chalta rahe!",
  "💫 Ek ek naam moti ki tarah anmol hai!",
  "🌺 Radha Rani aapko ashirwaad de rahi hain!",
  "🕊️ Prem aur bhakti ka raasta yahi hai!",
  "🌙 Aapka dil Radha ke rang mein rang gaya!",
  "💐 Radhe Radhe! Isi naam mein sab kuch hai!",
];

const milestones = [10, 25, 50, 108, 216, 324, 432, 540, 648, 756, 864, 972, 1080];

export default function RadhaCounter() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [count, setCount] = useState(() => {
    try {
      return parseInt(localStorage.getItem("radha_count") || "0");
    } catch { return 0; }
  });
  const [motivation, setMotivation] = useState(motivations[0]);
  const [ripple, setRipple] = useState(false);
  const [showMilestone, setShowMilestone] = useState(false);
  const [milestoneText, setMilestoneText] = useState("");
  const [particles, setParticles] = useState([]);

  const toggleMusic = () => {
  if (!audioRef.current) return;

  if (isPlaying) {
    audioRef.current.pause();
  } else {
    audioRef.current.play();
    audioRef.current.volume = 0.3; // soft sound
  }

  setIsPlaying(!isPlaying);
};
  const saveCount = useCallback((newCount) => {
    try {
      localStorage.setItem("radha_count", newCount.toString());
    } catch {}
  }, []);

  const spawnParticles = () => {
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      angle: (i * 45) * (Math.PI / 180),
      emoji: ["🌸", "💛", "🪷", "✨", "🌺", "💫"][i % 6],
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 1000);
  };

  const handleCount = () => {
    const newCount = count + 1;
    setCount(newCount);
    saveCount(newCount);
    setRipple(true);
    setTimeout(() => setRipple(false), 600);

    // Random motivation every 5 clicks
    if (newCount % 5 === 0) {
      setMotivation(motivations[Math.floor(Math.random() * motivations.length)]);
    }

    // Check milestone
    if (milestones.includes(newCount)) {
      spawnParticles();
      setMilestoneText(newCount === 108 ? "🎉 108 Naam! Ek Maala Poori!" : `🌸 ${newCount} Naam! Wah!`);
      setShowMilestone(true);
      setTimeout(() => setShowMilestone(false), 3000);
    }
  };

  const resetCount = () => {
    if (window.confirm("Kya aap sach mein count reset karna chahte hain?")) {
      setCount(0);
      saveCount(0);
    }
  };

  const nextMilestone = milestones.find(m => m > count) || (Math.ceil(count / 108) + 1) * 108;
  const progressToNext = ((count % 108) / 108) * 100;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a0533 0%, #2d0a4e 30%, #4a1068 60%, #1a0533 100%)",
      fontFamily: "'Playfair Display', serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
      padding: "20px",
    }}>
      {/* Import fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Kalam:wght@300;400;700&display=swap');

        * { box-sizing: border-box; }

        body { margin: 0; }

        .glow-text {
          text-shadow: 0 0 20px #FFD700, 0 0 40px #FF6B9D, 0 0 60px #FFD700;
        }

        .counter-btn {
          cursor: pointer;
          transition: all 0.15s ease;
          border: none;
          background: none;
          padding: 0;
        }
        .counter-btn:hover .btn-inner {
          transform: scale(1.05);
          box-shadow: 0 0 60px #FF6B9D, 0 20px 60px rgba(255,107,157,0.5);
        }
        .counter-btn:active .btn-inner {
          transform: scale(0.95);
        }

        .ripple {
          animation: rippleAnim 0.6s ease-out;
        }
        @keyframes rippleAnim {
          0% { box-shadow: 0 0 0 0 rgba(255,215,0,0.7), 0 0 40px #FF6B9D; }
          100% { box-shadow: 0 0 0 40px rgba(255,215,0,0), 0 0 60px #FF6B9D; }
        }

        .float {
          animation: floatAnim 3s ease-in-out infinite;
        }
        @keyframes floatAnim {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        .particle {
          position: absolute;
          pointer-events: none;
          font-size: 1.5rem;
          animation: particleFly 1s ease-out forwards;
        }
        @keyframes particleFly {
          0% { opacity: 1; transform: translate(0,0) scale(1); }
          100% { opacity: 0; transform: translate(var(--tx), var(--ty)) scale(0); }
        }

        .milestone-pop {
          animation: milestoneAnim 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes milestoneAnim {
          0% { transform: scale(0) translateY(-20px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }

        .star {
          position: absolute;
          width: 2px;
          height: 2px;
          background: white;
          border-radius: 50%;
          animation: twinkle var(--dur) infinite;
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 1; }
        }

        .petal {
          position: absolute;
          font-size: 1.2rem;
          animation: petalFall var(--dur) linear infinite;
          opacity: 0.6;
        }
        @keyframes petalFall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }

        .progress-bar {
          transition: width 0.5s ease;
        }
      `}</style>

      {/* Stars background */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i} className="star" style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          "--dur": `${1.5 + Math.random() * 3}s`,
        }} />
      ))}

      {/* Falling petals */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="petal" style={{
          left: `${10 + i * 15}%`,
          "--dur": `${4 + i * 1.5}s`,
          animationDelay: `${i * 0.8}s`,
        }}>🌸</div>
      ))}

      {/* Milestone banner */}
      {showMilestone && (
        <div className="milestone-pop" style={{
          position: "fixed",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          background: "linear-gradient(135deg, #FFD700, #FF6B9D)",
          color: "#1a0533",
          padding: "12px 28px",
          borderRadius: "50px",
          fontFamily: "'Kalam', cursive",
          fontWeight: "700",
          fontSize: "1.1rem",
          zIndex: 100,
          boxShadow: "0 10px 40px rgba(255,215,0,0.5)",
          whiteSpace: "nowrap",
        }}>
          {milestoneText}
        </div>
      )}

      {/* Main card */}
      <div style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,215,0,0.3)",
        borderRadius: "32px",
        padding: "40px 32px",
        maxWidth: "420px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "28px",
        boxShadow: "0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
        position: "relative",
      }}>

        {/* Title */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "1rem", letterSpacing: "4px", color: "#FFD700", fontFamily: "'Kalam', cursive", marginBottom: "6px" }}>
            🪷 RADHE RADHE 🪷
          </div>
          <h1 className="glow-text" style={{
            margin: 0,
            fontSize: "2.8rem",
            fontWeight: "900",
            fontStyle: "italic",
            background: "linear-gradient(135deg, #FFD700 0%, #FF6B9D 50%, #FFD700 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1.1,
          }}>
             Shri Radha 
          </h1>
          <div style={{ color: "rgba(255,215,0,0.7)", fontSize: "0.9rem", letterSpacing: "2px", marginTop: "4px" }}>
            NAAM JAAP COUNTER
          </div>
        </div>

        {/* Radha Image */}
        <div className="float" style={{ position: "relative" }}>
          <div style={{
            width: "160px",
            height: "160px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #FFD700, #FF6B9D, #9B59B6)",
            padding: "4px",
            boxShadow: "0 0 40px rgba(255,107,157,0.6), 0 0 80px rgba(255,215,0,0.3)",
          }}>
            <div style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background: "linear-gradient(160deg, #2d0a4e, #4a1068)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "5rem",
              overflow: "hidden",
            }}>
              {/* Decorative Radha avatar using emoji art */}
           <img
  src="https://tse1.mm.bing.net/th/id/OIP.jXx3JDYKs-wopiwC3BFQIQHaHa?pid=Api&P=0&h=180"
  alt="Radha Rani"
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "50%",
  }}
/>
            </div>
          </div>
          {/* Halo */}
          <div style={{
            position: "absolute",
            inset: "-8px",
            borderRadius: "50%",
            border: "2px dashed rgba(255,215,0,0.4)",
            animation: "floatAnim 3s ease-in-out infinite reverse",
          }} />
        </div>

        {/* Count Display */}
        <div style={{ textAlign: "center", position: "relative" }}>
          <div style={{
            fontSize: "5rem",
            fontWeight: "900",
            lineHeight: 1,
            background: "linear-gradient(180deg, #FFD700 0%, #FF6B9D 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
            filter: "drop-shadow(0 0 20px rgba(255,215,0,0.5))",
          }}>
            {count.toLocaleString()}
          </div>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem", letterSpacing: "2px", marginTop: "4px" }}>
            RADHA NAAM LIYE
          </div>

          {/* Particle container */}
          <div style={{ position: "absolute", top: "50%", left: "50%", pointerEvents: "none" }}>
            {particles.map(p => (
              <div key={p.id} className="particle" style={{
                "--tx": `${Math.cos(p.angle) * 80}px`,
                "--ty": `${Math.sin(p.angle) * 80}px`,
                marginLeft: "-12px",
                marginTop: "-12px",
              }}>
                {p.emoji}
              </div>
            ))}
          </div>
        </div>
         
        {/* Progress to next milestone */}
        <div style={{ width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "0.75rem", color: "rgba(255,255,255,0.5)" }}>
            <span>Next milestone: {nextMilestone}</span>
            <span>{nextMilestone - count} remaining</span>
          </div>
          <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "10px", height: "8px", overflow: "hidden" }}>
            <div className="progress-bar" style={{
              height: "100%",
              width: `${progressToNext}%`,
              background: "linear-gradient(90deg, #FF6B9D, #FFD700)",
              borderRadius: "10px",
            }} />
          </div>
        </div>

        {/* Main Button */}
        <button className="counter-btn" onClick={handleCount}>
          <div className={`btn-inner ${ripple ? "ripple" : ""}`} style={{
            background: "linear-gradient(135deg, #FF6B9D 0%, #FFD700 50%, #FF6B9D 100%)",
            backgroundSize: "200% 200%",
            borderRadius: "50%",
            width: "140px",
            height: "140px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 40px rgba(255,107,157,0.5), 0 0 0 4px rgba(255,215,0,0.2)",
            transition: "all 0.15s ease",
            userSelect: "none",
          }}>
            <div style={{ fontSize: "2.5rem" }}>🪷</div>
            <div style={{
              fontFamily: "'Kalam', cursive",
              fontWeight: "700",
              fontSize: "1rem",
              color: "#1a0533",
              letterSpacing: "1px",
            }}>
              Radhe Radhe
            </div>
          </div>
        </button>

        {/* Motivation */}
        <div style={{
          background: "rgba(255,215,0,0.08)",
          border: "1px solid rgba(255,215,0,0.2)",
          borderRadius: "16px",
          padding: "14px 20px",
          textAlign: "center",
          fontFamily: "'Kalam', cursive",
          fontSize: "0.95rem",
          color: "rgba(255,255,255,0.85)",
          lineHeight: 1.5,
          width: "100%",
        }}>
          {motivation}
        </div>

        {/* Stats Row */}
        <div style={{ display: "flex", gap: "16px", width: "100%" }}>
          {[
            { label: "Maalaen", value: Math.floor(count / 108), icon: "📿" },
            { label: "Aaj ka prem", value: count > 0 ? "💛" : "🤍", icon: "" },
            { label: "Milestone", value: nextMilestone === 108 && count === 0 ? "108" : `${nextMilestone}`, icon: "🎯" },
          ].map((stat, i) => (
            <div key={i} style={{
              flex: 1,
              background: "rgba(255,255,255,0.05)",
              borderRadius: "12px",
              padding: "10px 8px",
              textAlign: "center",
              border: "1px solid rgba(255,255,255,0.08)",
            }}>
              <div style={{ fontSize: "1.2rem" }}>{stat.icon || stat.value}</div>
              <div style={{ fontSize: "1rem", fontWeight: "700", color: "#FFD700" }}>
                {stat.icon ? stat.value : ""}
              </div>
              <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.4)", letterSpacing: "1px", marginTop: "2px" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Reset */}
        <button onClick={resetCount} style={{
          background: "none",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "rgba(255,255,255,0.3)",
          borderRadius: "8px",
          padding: "6px 16px",
          cursor: "pointer",
          fontSize: "0.75rem",
          letterSpacing: "1px",
          transition: "all 0.2s",
        }}
          onMouseOver={e => e.target.style.color = "rgba(255,100,100,0.6)"}
          onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.3)"}
        >
          Reset Count
        </button>
      </div>

      <div style={{ marginTop: "20px", color: "rgba(255,215,0,0.4)", fontSize: "0.75rem", letterSpacing: "2px", fontFamily: "'Kalam', cursive" }}>
        🌸 Radhe Radhe — Har Naam Anmol Hai 🌸
      </div>
    </div>
  );
}
