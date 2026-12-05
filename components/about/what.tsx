export default function What() {
  return (
    <section className="backing band-dark" id="backing" aria-labelledby="backing-title">
      <div className="container backing-band">
        <div className="backing-copy">
          <p className="eyebrow ruled">The backing</p>
          <h2 id="backing-title" tabIndex={-1}>Backed by physical gold.</h2>
          <p className="reserve-promise">For every digital asset we issue,<br />we hold real gold in reserve.</p>
        </div>
        <button className="action action-outline" type="button" data-review="Learn about backing">Learn about backing</button>
      </div>
    </section>
  );
}
