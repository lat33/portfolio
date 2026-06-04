import hallImage from '../assets/tyhja_halli.png'

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(0,0,0,0.45),
            rgba(0,0,0,0.75)
          ),
          url(${hallImage})
        `,
      }}
    >
      <div className="heroInner">

        <p className="heroLabel">
          SB SOMERO GIRLS
        </p>

        <h1>0 → 30</h1>

        <p className="heroLead">
          No players.
          <br />
          No team.
          <br />
          No guarantees.
        </p>

        <p className="heroSub">
          One empty hall.
          <br />
          One idea.
        </p>

        <div className="heroMeta">
          <span>2024–2025</span>
          <span>30 Players</span>
          <span>Community First</span>
        </div>

        <div className="scrollHint">
          ↓ Scroll to continue
        </div>

      </div>
    </section>
  )
}

export default Hero