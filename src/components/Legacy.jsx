import seasonEnd from '../assets/kauden_paatos.png'

function Legacy() {
  return (
    <section className="legacy">

      <div className="legacyContent">
        <p className="sectionLabel">ONE SEASON LATER</p>

        <h2>
          What started as an idea
          <br />
          is now a community.
        </h2>

        <p className="legacyText">
          <p className="legacyText">
            What began as a simple idea grew into a thriving
            community of players, families, coaches and supporters.
            The team continues to grow, compete and create new
            opportunities for young athletes.
            </p>
        </p>
      </div>

      <img
        src={seasonEnd}
        alt="Season ending celebration"
        className="legacyImage"
      />

    </section>
  )
}

export default Legacy