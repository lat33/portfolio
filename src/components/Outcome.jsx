import outcomeImage from '../assets/nelio.png'

function Outcome() {
  return (
    <section className="outcome">
      <div className="outcomeContent">
        <p className="sectionLabel">THE OUTCOME</p>

        <h2>
          From an empty hall
          <br />
          to a real team.
        </h2>

        <p className="outcomeText">
          The project moved beyond training sessions.
          The players were now defending together, communicating
          and competing as a team.
        </p>
      </div>

      <img
        src={outcomeImage}
        alt="Practice game against SalPa"
        className="outcomeImage"
      />
    </section>
  )
}

export default Outcome