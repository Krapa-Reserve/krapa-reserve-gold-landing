/* eslint-disable @next/next/no-img-element */
import Nav from "@/components/menu/nav";
import Banner from "@/components/hero/banner";
import What from "@/components/about/what";
import Script from "next/script";

export default function Home() {
  return (<>

  <a className="skip" href="#main">Skip to content</a>
  <Nav />

  <main id="main" tabIndex={-1}>
    <Banner />

    <What />

    <section className="story band-dark" id="gold-story" aria-labelledby="story-title">
      <div className="story-art" aria-hidden="true"></div>
      <div className="container story-content">
        <p className="eyebrow ruled">The Gold story</p>
        <h2 id="story-title" tabIndex={-1}>The enduring value <span>of gold.</span></h2>
        <p className="section-intro">Gold is a tangible, limited and widely valued material. For generations, people have held gold as a lasting store of value and a steady part of a considered plan.</p>
        <ul className="story-points">
          <li>
            <h3>
              <button type="button" aria-pressed="true" data-story="0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8.5 10 10 5h4l1.5 5h-7ZM3 17l1.5-5h4L10 17H3Zm11 0 1.5-5h4l1.5 5h-7Z" /></svg>
                <span>Real Asset</span>
              </button>
            </h3>
            <p>Precious metals with origins in Africa’s leading gold-producing regions.</p>
          </li>
          <li>
            <h3>
              <button type="button" aria-pressed="false" data-story="1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 12c-2-3-3.6-5-6-5a5 5 0 1 0 0 10c2.4 0 4-2 6-5s3.6-5 6-5a5 5 0 1 1 0 10c-2.4 0-4-2-6-5Z" /></svg>
                <span>Lasting Value</span>
              </button>
            </h3>
            <p>Treasured beyond its use as money, gold holds value across generations.</p>
          </li>
          <li>
            <h3>
              <button type="button" aria-pressed="false" data-story="2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 4 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17l9 5 9-5" /></svg>
                <span>Widely Accepted</span>
              </button>
            </h3>
            <p>Recognised globally, connecting people and markets across borders.</p>
          </li>
        </ul>
      </div>
    </section>

    <section className="product" id="product" aria-labelledby="product-title">
      <div className="container">
        <p className="eyebrow ruled">The product</p>
        <h2 id="product-title" tabIndex={-1}>Gold in the <span className="narrow-break">digital world.</span></h2>
        <p className="section-intro">Whether you’re building your own gold holdings or managing them for your business, <strong>Krapa Reserve</strong> gives you one place to make <strong>Gold</strong> work on your terms.</p>
        <img className="gold-line" src="/krapa/gold-line.png" alt="" width={1090} height={230} />
        <ul className="promises">
          <li><img src="/krapa/motif-0.png" alt="" /><div><h3>Gold within reach</h3><p>Get started online and keep track of your gold in one account.</p></div></li>
          <li><img src="/krapa/motif-1.png" alt="" /><div><h3>A simpler way to <span className="no-break">cash out</span></h3><p>Free up cash when your plans change.</p></div></li>
          <li><img src="/krapa/motif-2.png" alt="" /><div><h3>Physical gold, delivered</h3><p>Request delivery when you’re ready to take physical gold.</p><p className="eligibility">Holding minimum and delivery terms apply.</p></div></li>
        </ul>
      </div>
      <div className="invitation">
        <h3>Open your <span className="cta-break">Krapa Gold account.</span></h3>
        <p>Open an account to start holding Krapa Gold digitally.</p>
        <button className="action action-primary" type="button" data-review="Registration">Open an account</button>
      </div>
    </section>
  </main>

  <footer className="footer band-dark">
    <div className="footer-inner">
      <div className="footer-brand"><a className="logo" href="#home" aria-label="Krapa Gold homepage"><img src="/krapa/logo.svg" alt="Krapa Gold" width={118} height={45} /></a><p>A digital asset backed by physical gold.</p></div>
      <details open className="footer-group"><summary>Product</summary><ul><li><a href="#product">Krapa Reserve Gold</a></li><li><a href="#product">How it works</a></li><li><a href="#backing">Backing</a></li><li><button className="plain" type="button" data-review="Fees &amp; eligibility">Fees &amp; eligibility</button></li></ul></details>
      <details open className="footer-group"><summary>Company</summary><ul><li><a href="#gold-story">Gold story</a></li><li><a href="#product">For individuals and businesses</a></li><li><button className="plain" type="button" data-review="Contact">Contact</button></li></ul></details>
      <details open className="footer-group"><summary>Account</summary><ul><li><button className="plain" type="button" data-review="Registration">Open an account</button></li><li><button className="plain" type="button" data-review="Log in">Log in</button></li></ul></details>
      <details open className="footer-group informed"><summary>Stay informed</summary><form id="signup"><label htmlFor="email">Email address <span className="review-tag">Review only</span></label><div className="signup-row"><input id="email" type="email" placeholder="Your email address" aria-describedby="signup-note" autoComplete="off" /><button type="submit" aria-label="Review newsletter signup">→</button></div><p id="signup-note">Signup service and consent wording pending.</p></form></details>
      <div className="footer-base"><p>© 2026 Krapa Reserve Company Limited.</p><ul aria-label="Legal"><li><button className="plain" type="button" data-review="Terms of service">Terms of service</button></li><li><button className="plain" type="button" data-review="Privacy">Privacy</button></li><li><button className="plain" type="button" data-review="Disclosures">Disclosures</button></li></ul></div>
    </div>
  </footer>

  <dialog id="review-dialog" aria-labelledby="review-title" aria-describedby="review-description">
    <p className="eyebrow" id="review-status">Owner review</p>
    <h2 id="review-title"></h2>
    <p id="review-description"></p>
    <div id="backing-evidence" hidden><p>We reconcile our gold reserves against digital assets in circulation.</p><p className="review-note">Before publication, confirm institutional custody records, reconciliation scope, audit frequency, and approved wording, including the Audited Reserves heading. Clear the dated reserve figure and public audit reports together before adding the figure and a View all audits link.</p></div>
    <form method="dialog"><button className="action action-primary" autoFocus>Close</button></form>
  </dialog>
<Script src="/krapa/review.js" strategy="afterInteractive" />
  </>);
}

