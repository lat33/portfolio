import cultureImage from '../assets/piiri.png'

function Culture() {
  return (
    <section className="culture">

      <div className="cultureContent">

        <p className="sectionLabel">COMMUNITY FIRST</p>

        <h2>
          Success wasn't measured
          by wins.
        </h2>

        <p className="cultureLead">
          It was measured by whether every player
          felt they belonged.
        </p>

      </div>

      <img
        src={cultureImage}
        alt="Team community"
        className="cultureImage"
      />

    </section>
  )
}

export default Culture