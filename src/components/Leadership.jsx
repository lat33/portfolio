import leadershipImage from '../assets/johtajat.png'

function Leadership() {
  return (
    <section className="leadership">

      <div className="leadershipContent">
        <p className="sectionLabel">BUILDING CONFIDENCE</p>

        <h2>
          The goal wasn't just to create players.
          <br />
          It was to create young leaders.
        </h2>

        <p className="leadershipText">
          Confidence doesn't appear overnight.
          It grows through responsibility, trust and belonging.
          Every player was encouraged to think, communicate and
          take ownership of the team's success.
        </p>
      </div>

      <img
        src={leadershipImage}
        alt="Players observing and learning"
        className="leadershipImage"
      />

    </section>
  )
}

export default Leadership