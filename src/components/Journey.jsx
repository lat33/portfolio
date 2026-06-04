import firstPractice from '../assets/matkalla_kuva.png'

function Journey() {
  return (
    <section className="journey">
      <p className="sectionLabel">THE JOURNEY</p>

      <h2>Six months. One decision at a time.</h2>

      <img
        src={firstPractice}
        alt="First practice"
        className="journeyImage"
      />

      <p className="imageCaption">
        January 2025 · The first practice
      </p>

      <div className="timeline">
        <div className="timelineRow">
          <span>Dec 2024</span>
          <div>
            <h3>The Idea</h3>
            <p>
              The club approved the concept. No team, no players,
              no structure. Just a vision.
            </p>
          </div>
        </div>

        <div className="timelineRow">
          <span>Jan 2025</span>
          <div>
            <h3>First Practice</h3>
            <p>
              A handful of girls and an empty hall.
              The journey began.
            </p>
          </div>
        </div>

        <div className="timelineRow">
          <span>Mar 2025</span>
          <div>
            <h3>Growth Begins</h3>
            <p>
              New players started arriving through word of mouth.
            </p>
          </div>
        </div>

        <div className="timelineRow">
          <span>Apr 2025</span>
          <div>
            <h3>OMA SYKE</h3>
            <p>
              The coaching model was formalized and introduced.
            </p>
          </div>
        </div>

        <div className="timelineRow">
          <span>May 2025</span>
          <div>
            <h3>30 Players</h3>
            <p>
              A functioning team and a growing community.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Journey