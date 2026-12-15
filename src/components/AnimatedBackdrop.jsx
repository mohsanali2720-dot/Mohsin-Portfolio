function AnimatedBackdrop() {
  return (
    <div className="animated-backdrop" aria-hidden>
      <div className="backdrop-grid" />
      <div className="backdrop-orb backdrop-orb-a" />
      <div className="backdrop-orb backdrop-orb-b" />
      <div className="backdrop-orb backdrop-orb-c" />
      <div className="backdrop-beam" />
      <div className="backdrop-particles">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} style={{ '--i': i }} />
        ))}
      </div>
    </div>
  );
}

export default AnimatedBackdrop;
