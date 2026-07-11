import heroVideo from "../../assets/videos/hero-video.mp4";

type HeroBackgroundProps = {
  children: React.ReactNode;
};

export default function HeroBackground({
  children,
}: HeroBackgroundProps) {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* VIDEO */}

      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src={heroVideo}
          type="video/mp4"
        />
      </video>

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/55" />

      {/* Gradient */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-black
          via-black/40
          to-black/80
        "
      />

      {/* Content */}

      <div className="relative z-30 h-full">
        {children}
      </div>
    </section>
  );
}