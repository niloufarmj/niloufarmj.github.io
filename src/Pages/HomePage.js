import Menu from "../Components/Menu";
import "../Assets/CSS/Home.css";
import "../Assets/CSS/Animations.css";
import "../Assets/CSS/Welcome.css";
import { useNavigate } from "react-router-dom";
import myPhoto from "../Assets/Media/me.jpeg";
import { Grid, createTheme, ThemeProvider } from "@mui/material";
import { useEffect, useState, useRef } from "react";
import { TypeAnimation } from "react-type-animation";
import { useScrollReveal } from "../hooks/useScrollReveal";
import BioText from "../Components/BioText";
import { useLanguage } from "../i18n/LanguageContext";

function Particles() {
  const particles = useRef(
    [...Array(12)].map(() => ({
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${7 + Math.random() * 9}s`,
      size: `${3 + Math.random() * 4}px`,
    }))
  );

  return (
    <div className="particles-container">
      {particles.current.map((p, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  );
}

function HomePage() {
  const navigate = useNavigate();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { lang, t } = useLanguage();
  useScrollReveal();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Mark the home route so the mobile fixed-height shell applies only here.
  useEffect(() => {
    document.body.classList.add("home-active");
    return () => document.body.classList.remove("home-active");
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left - rect.width / 2) / rect.width) * 16;
    const y = ((e.clientY - rect.top - rect.height / 2) / rect.height) * -16;
    setTilt({ x, y });
  };

  const menuData = {
    title: "Content Pages",
    items: [
      { onClick: () => navigate("education"),       title: "Educational Background" },
      { onClick: () => navigate("/workexperience"), title: "Work Experience" },
      { onClick: () => navigate("/skills"),         title: "Skills" },
      { onClick: () => navigate("/projects"),       title: "Projects" },
      { onClick: () => navigate("/courses"),        title: "Courses" },
      { onClick: () => navigate("/artwork"),        title: "Art Works" },
    ],
  };

  const bios = [
    "Computer science graduate from Iran with an MSc in Interactive Media (Game Development track) from FH Upper Austria. Now a full-time Unity/Unreal developer at FreshFX, Salzburg, building interactive installations, AI avatars and agentic AI systems.",
    "My Master's thesis built an AI-powered procedural shader generator for Unity — RAG pipelines + LLMs (Gemini, GPT-4o, Claude) generating HLSL shaders from natural language with automated visual quality loops. I'm driven by the intersection of games, art, and emerging tech: XR, generative AI, procedural graphics.",
    "Whether it's a VR alps simulation, an AI chatbot that sculpts shaders on demand, or a Mixed Reality beer pong game — I love building things that feel alive. Let's create something extraordinary together.",
  ];

  const theme = createTheme({
    breakpoints: {
      values: { xs: 0, sm: 600, md: 900, lg: 1280, xl: 1920, custom: 1000 },
    },
  });

  return (
    <>
      <Particles />
      <div className="main page-enter home-page-content">
        <ThemeProvider theme={theme}>
          {/* Menu.js already renders its own <Grid item>, so don't wrap it again */}
          <Grid container alignItems="flex-start">

            {/* Left: hero (photo + name side-by-side) + bio */}
            <Grid item xs={12} sm={12} md={8} lg={9} xl={9}>
              <div className="home-content">

                {/* Hero row: photo left | name + tagline right */}
                <div className="home-hero reveal">
                  <div
                    className="photo-wrapper"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                  >
                    <div
                      className="photo-tilt"
                      style={{
                        transform: `perspective(600px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                      }}
                    >
                      <img alt="Niloufar" className="my-photo" src={myPhoto} />
                    </div>
                  </div>

                  <div className="home-hero-text">
                    <div className="home-name">Niloufar Moradijam</div>
                    <div className="home-tagline">
                      <TypeAnimation
                        key={lang}
                        sequence={[
                          t("Game Developer & XR Engineer"),
                          2200,
                          t("AI x Art x Interactive Tech"),
                          2000,
                          t("Unity · Unreal · Shaders · VR"),
                          2000,
                          t("Game Developer & XR Engineer"),
                          500,
                        ]}
                        wrapper="span"
                        speed={55}
                        deletionSpeed={72}
                        repeat={Infinity}
                        style={{ display: "inline-block" }}
                      />
                    </div>
                    {/* Bio paragraphs — word-hover wave ripple (now beside the photo).
                        Only this inner box scrolls, so the photo + name + menu stay put. */}
                    <div className="home-bio">
                      <div className="home-bio-scroll">
                        {bios.map((text, i) => (
                          <p
                            key={i}
                            className={`reveal reveal-delay-${i + 1}`}
                            style={{ textAlign: "justify" }}
                          >
                            <BioText text={t(text)} />
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>

            {/* Right: Menu (renders its own Grid item internally) */}
            <Menu align="right" lg={3} xl={3} title={t(menuData.title)} items={menuData.items.map((it) => ({ ...it, title: t(it.title) }))} />

          </Grid>
        </ThemeProvider>
      </div>
    </>
  );
}

export default HomePage;
