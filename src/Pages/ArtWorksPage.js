import { useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { StarBurst } from "../Components/Menu";
import { useLanguage } from "../i18n/LanguageContext";
import "../Assets/CSS/Education.css";
import "../Assets/CSS/WorkExperience.css";
import "../Assets/CSS/ArtWorks.css";

import acrylic1 from "../Assets/Media/Acrylic/1.jpeg";
import acrylic2 from "../Assets/Media/Acrylic/2.jpeg";
import acrylic3 from "../Assets/Media/Acrylic/3.jpeg";
import acrylic4 from "../Assets/Media/Acrylic/4.jpeg";
import acrylic5 from "../Assets/Media/Acrylic/5.jpeg";
import acrylic6 from "../Assets/Media/Acrylic/6.jpeg";
import acrylic7 from "../Assets/Media/Acrylic/7.jpeg";
import acrylic8 from "../Assets/Media/Acrylic/8.jpeg";

import rapid1 from "../Assets/Media/Rapid/1.jpg";
import rapid2 from "../Assets/Media/Rapid/2.jpg";
import rapid3 from "../Assets/Media/Rapid/3.jpg";
import rapid4 from "../Assets/Media/Rapid/4.jpg";
import rapid5 from "../Assets/Media/Rapid/5.jpg";
import rapid6 from "../Assets/Media/Rapid/6.jpg";
import rapid7 from "../Assets/Media/Rapid/7.jpg";
import rapid8 from "../Assets/Media/Rapid/8.jpg";

import oil1 from "../Assets/Media/Oil/1.jpg";
import oil2 from "../Assets/Media/Oil/2.jpg";
import oil3 from "../Assets/Media/Oil/3.jpg";
import oil4 from "../Assets/Media/Oil/4.jpg";
import oil5 from "../Assets/Media/Oil/5.jpg";

import fox from "../Assets/Media/3D/Fox.mp4";
import house from "../Assets/Media/3D/House.mp4";
import plane from "../Assets/Media/3D/Plane.mp4";
import coin from "../Assets/Media/3D/PishiCoin.mp4";

const COLLECTIONS = [
  {
    id: "acrylic",
    label: "Acrylic",
    title: "Acrylic Paintings",
    blurb: "Bold colour studies on canvas.",
    type: "image",
    items: [acrylic1, acrylic2, acrylic3, acrylic4, acrylic5, acrylic6, acrylic7, acrylic8],
    link: "https://www.pinterest.co.uk/niliparr/my-acrylic-paintings/",
  },
  {
    id: "rapid",
    label: "Rapid Pen",
    title: "Rapid Pen Drawings",
    blurb: "Fine-line ink drawings, built up stroke by stroke.",
    type: "image",
    items: [rapid1, rapid2, rapid3, rapid4, rapid5, rapid6, rapid7, rapid8],
    link: "https://www.pinterest.co.uk/niliparr/my-rapid-pen-drawings/",
  },
  {
    id: "oil",
    label: "Oil",
    title: "Oil Color Paintings",
    blurb: "Layered, textured oil paintings.",
    type: "image",
    items: [oil1, oil2, oil3, oil4, oil5],
  },
  {
    id: "3d",
    label: "3D Models",
    title: "3D Models",
    blurb: "Modelled and rendered characters, props and scenes.",
    type: "video",
    items: [
      { src: fox, label: "Fox" },
      { src: house, label: "House" },
      { src: plane, label: "Plane" },
      { src: coin, label: "Pishi Coin" },
    ],
  },
];

function ArtWorksPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [isExiting, setIsExiting] = useState(false);
  const [activeId, setActiveId] = useState(COLLECTIONS[0].id);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [bursts, setBursts] = useState([]);
  const burstId = useRef(0);
  const spawnBurst = useCallback((e) => {
    const id = burstId.current++;
    setBursts((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);
  }, []);
  const removeBurst = useCallback((id) => setBursts((prev) => prev.filter((b) => b.id !== id)), []);

  const collection = COLLECTIONS.find((c) => c.id === activeId);
  const isImages = collection.type === "image";

  const handleBack = () => {
    setIsExiting(true);
    setTimeout(() => navigate("/"), 450);
  };

  const step = useCallback(
    (delta) => {
      setLightboxIndex((i) => {
        if (i === null) return i;
        const n = collection.items.length;
        return (i + delta + n) % n;
      });
    },
    [collection]
  );

  // Keyboard control for the viewer
  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, step]);

  return (
    <div className={`education-container art-container page-enter ${isExiting ? "page-exit" : ""}`}>
      {/* Intro header — same pattern as Work Experience / Courses */}
      <div className="work-intro">
        <button className="edu-back-btn" onClick={handleBack}>
          {t("← Home")}
        </button>
        <span className="edu-pretitle">{t("— THE CREATIVE SIDE")}</span>
        <h1 className="art-page-title">{t("Art Works")}</h1>
        <p className="edu-subtitle">
          {t("Painting, drawing and 3D modelling: where my eye for colour, form and light comes from.")}
        </p>
      </div>

      {/* Category tabs */}
      <div className="art-tabs" role="tablist">
        {COLLECTIONS.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={c.id === activeId}
            className={`art-tab ${c.id === activeId ? "active" : ""}`}
            onClick={(e) => {
              spawnBurst(e);
              setActiveId(c.id);
              setLightboxIndex(null);
            }}
          >
            {t(c.label)}
            <span className="art-tab-count">{c.items.length}</span>
          </button>
        ))}
      </div>

      {/* Collection header */}
      <div className="art-collection-head" key={`head-${activeId}`}>
        <div>
          <h2 className="art-collection-title">{t(collection.title)}</h2>
          <p className="art-collection-blurb">{t(collection.blurb)}</p>
        </div>
        {collection.link && (
          <a className="art-more-link" href={collection.link} target="_blank" rel="noreferrer">
            {t("See more on Pinterest ↗")}
          </a>
        )}
      </div>

      {/* Gallery */}
      {isImages ? (
        <div className="art-masonry" key={`grid-${activeId}`}>
          {collection.items.map((src, i) => (
            <button
              key={i}
              className="art-tile"
              style={{ animationDelay: `${i * 60}ms` }}
              onClick={() => setLightboxIndex(i)}
              aria-label={`Open ${collection.title} ${i + 1}`}
            >
              <img src={src} alt={`${collection.title} ${i + 1}`} loading="lazy" />
              <span className="art-tile-shade">
                <span className="art-tile-zoom">⤢</span>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="art-video-grid" key={`grid-${activeId}`}>
          {collection.items.map((v, i) => (
            <figure key={i} className="art-video-card" style={{ animationDelay: `${i * 80}ms` }}>
              <video src={v.src} autoPlay muted loop playsInline controls preload="metadata" />
              <figcaption>{t(v.label)}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Fullscreen viewer */}
      {lightboxIndex !== null &&
        isImages &&
        createPortal(
          <div
            className="art-lightbox"
            onClick={() => setLightboxIndex(null)}
            onTouchStart={(e) => { e.currentTarget.dataset.x = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const dx = Number(e.currentTarget.dataset.x) - e.changedTouches[0].clientX;
              if (Math.abs(dx) > 50) step(dx > 0 ? 1 : -1);
            }}
          >
            <button
              className="art-lb-close"
              aria-label={t("Close")}
              onClick={() => setLightboxIndex(null)}
            >
              ×
            </button>
            <button
              className="art-lb-nav prev"
              aria-label={t("Previous")}
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
            >
              ‹
            </button>
            <img
              key={lightboxIndex}
              className="art-lb-img"
              src={collection.items[lightboxIndex]}
              alt={`${collection.title} ${lightboxIndex + 1}`}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="art-lb-nav next"
              aria-label={t("Next")}
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
            >
              ›
            </button>
            <div className="art-lb-counter">
              {lightboxIndex + 1} / {collection.items.length}
            </div>
          </div>,
          document.body
        )}

      {bursts.map((b) => (
        <StarBurst key={b.id} x={b.x} y={b.y} onDone={() => removeBurst(b.id)} />
      ))}
    </div>
  );
}

export default ArtWorksPage;
