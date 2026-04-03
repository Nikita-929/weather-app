import { useMemo, useEffect } from "react";
import { getTheme } from "../utils/weatherTheme";

/* ---------------- PARTICLE GENERATOR ---------------- */

const generateParticles = (count, type) =>
  Array.from({ length: count }, (_, i) => {
    const left = Math.random() * 100;
    const delay = Math.random() * 5;

    if (type === "rain") {
      return {
        id: i,
        left,
        delay,
        duration: 0.5 + Math.random(),
        height: 12 + Math.random() * 20,
        opacity: 0.3 + Math.random() * 0.6
      };
    }

    if (type === "snow") {
      return {
        id: i,
        left,
        delay,
        duration: 10 + Math.random() * 15,
        size: 4 + Math.random() * 8,
        opacity: 0.4 + Math.random() * 0.6
      };
    }

    return {};
  });

/* ---------------- SUN/MOON ANIMATION ---------------- */

const ClearAnimation = ({ isDay }) => (
  <>
    <div className={isDay ? "sun" : "moon"}></div>

    {Array.from({ length: 3 }).map((_, i) => (
      <div
        key={i}
        className="weather-cloud"
        style={{
          top: `${20 + i * 20}%`,
          animationDuration: `${90 + i * 20}s`,
          animationDelay: `${-i * 15}s`,
          left: `${i * 25}%`,
          opacity: isDay ? 0.3 : 0.1,
        }}
      />
    ))}
    {!isDay && (
      <div className="stars-container">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              transform: `scale(${0.5 + Math.random()})`,
            }}
          />
        ))}
      </div>
    )}
  </>
);

/* ---------------- CLOUDS ---------------- */

const CloudsAnimation = ({ isDay }) => (
  <>
    {!isDay && (
      <div className="stars-container">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              transform: `scale(${0.4 + Math.random()})`,
            }}
          />
        ))}
      </div>
    )}
    {Array.from({ length: 6 }).map((_, i) => (
      <div
        key={i}
        className="weather-cloud"
        style={{
          top: `${10 + i * 15}%`,
          animationDuration: `${100 + i * 20}s`,
          animationDelay: `${-i * 25}s`,
          left: `${-20 + (i * 20)}%`,
          transform: `scale(${0.6 + (i % 3) * 0.3})`,
          opacity: isDay ? (0.4 + (i % 2) * 0.3) : (0.2 + (i % 2) * 0.2)
        }}
      />
    ))}
  </>
);

/* ---------------- RAIN ---------------- */

const RainAnimation = ({ isDay }) => {
  const rain = useMemo(() => generateParticles(150, "rain"), []);

  return (
    <>
      {rain.map((drop) => (
        <div
          key={drop.id}
          className="rain-drop"
          style={{
            left: `${drop.left}%`,
            animationDelay: `${drop.delay}s`,
            animationDuration: `${drop.duration}s`,
            height: `${drop.height}px`,
            opacity: drop.opacity
          }}
        />
      ))}

      <CloudsAnimation isDay={isDay} />
    </>
  );
};

/* ---------------- SNOW ---------------- */

const SnowAnimation = ({ isDay }) => {
  const snow = useMemo(() => generateParticles(120, "snow"), []);

  return (
    <>
      {snow.map((flake) => (
        <div
          key={flake.id}
          className="snow-flake"
          style={{
            left: `${flake.left}%`,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity
          }}
        />
      ))}

      <CloudsAnimation isDay={isDay} />
    </>
  );
};

/* ---------------- THUNDERSTORM ---------------- */

const ThunderstormAnimation = ({ isDay }) => {
  const rain = useMemo(() => generateParticles(200, "rain"), []);

  return (
    <>
      {rain.map((drop) => (
        <div
          key={drop.id}
          className="rain-drop"
          style={{
            left: `${drop.left}%`,
            animationDelay: `${drop.delay}s`,
            animationDuration: `${0.4 + Math.random() * 0.4}s`,
            height: `${drop.height}px`,
            opacity: drop.opacity
          }}
        />
      ))}

      <div className="lightning"></div>

      <CloudsAnimation isDay={isDay} />
    </>
  );
};

/* ---------------- MAIN COMPONENT ---------------- */

export default function WeatherBackground({ condition, isDay = true }) {

  const c = condition || "Clear";

  /* Change entire page theme */

  useEffect(() => {
    const theme = getTheme(c);
    
    // If night, darken the bodyBg
    const finalBodyBg = isDay ? theme.bodyBg : 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)';
    const finalBodyText = isDay ? theme.bodyText : '#e2e8f0';

    document.body.style.background = finalBodyBg;
    document.body.style.color = finalBodyText;
    document.body.style.transition =
      "background 1.5s ease, color 1.5s ease";

  }, [c, isDay]);

  const containerStyle = {
    position: "fixed",
    inset: 0,
    zIndex: -1,
    overflow: "hidden",
    pointerEvents: "none"
  };

  const renderAnimation = () => {
    switch (c) {
      case "Clear":
        return <ClearAnimation isDay={isDay} />;

      case "Clouds":
      case "Mist":
      case "Fog":
      case "Haze":
        return <CloudsAnimation isDay={isDay} />;

      case "Rain":
      case "Drizzle":
        return <RainAnimation isDay={isDay} />;

      case "Snow":
        return <SnowAnimation isDay={isDay} />;

      case "Thunderstorm":
        return <ThunderstormAnimation isDay={isDay} />;

      default:
        return <ClearAnimation isDay={isDay} />;
    }
  };

  return (
    <div style={containerStyle} className="weather-background">
      {renderAnimation()}
    </div>
  );
}