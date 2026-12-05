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
    <div className="opening-screen"><Banner />

    <What />

  </div><div className="story-scroll"><section className="editorial-story band-dark" id="gold-story" data-chapter="0" aria-labelledby="story-heading">
    <header className="intro">
      <p className="eyebrow">The Gold Story</p>
      <h2 id="story-heading" tabIndex={-1}>The enduring value <span>of gold.</span></h2>
      <p className="intro-copy">Gold is a tangible, limited and widely valued material. For generations, people have held gold as a lasting store of value and a steady part of a considered plan.</p>
    </header>
    <figure className="chapter" aria-label="Gold story slides">
      <div className="scene">
        <img id="chapter-image" src="/krapa/story-0-desktop.webp" alt="A hand holding gold granules above a tray" />
      </div>
      <figcaption className="caption">
        <div className="chapter-copy" aria-live="polite" aria-atomic="true">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path id="chapter-icon" d="M8.5 10 10 5h4l1.5 5h-7ZM3 17l1.5-5h4L10 17H3Zm11 0 1.5-5h4l1.5 5h-7Z"/></svg>
          <h3 id="chapter-title">Real Asset</h3>
          <p id="chapter-description">Precious metals with origins in Africa’s leading gold-producing regions.</p>
        </div>
        <div className="chapter-controls" role="group" aria-label="Change Gold story chapter">
          <button type="button" data-step="-1" aria-label="Previous chapter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg></button>
          <button type="button" data-step="1" aria-label="Next chapter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg></button>
        </div>
      </figcaption>
    </figure>
  </section>

    </div><section className="product" id="product" aria-labelledby="product-title">
      <div className="container">
        <p className="eyebrow ruled">The product</p>
        <h2 id="product-title" tabIndex={-1}>Gold in the <span className="narrow-break">digital world.</span></h2>
        <p className="section-intro">Whether you’re building your own gold holdings or managing them for your business, <strong>Krapa Reserve</strong> gives you one place to make <strong>Gold</strong> work on your terms.</p>
        <img className="gold-line" src="/krapa/gold-line.png" alt="" width="1090" height="230" />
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

  <div className="closing-screen"><section className="ecosystem band-dark" aria-labelledby="ecosystem-title">
<div className="container">
<p className="eyebrow ruled">The ecosystem</p>
<h2 id="ecosystem-title">The people behind the process.</h2>
<p className="section-intro">Custody, reserve checks and delivery each have a distinct role.</p>
<ul className="ecosystem-roles">
<li><h3>Institutional custody</h3><p>Holding physical gold securely.</p><span>Custodian · confirmation pending</span></li>
<li><h3>Reserve reconciliation</h3><p>Checking reserves against digital assets in circulation.</p><span>Review provider · confirmation pending</span></li>
<li><h3>Physical delivery</h3><p>Arranging eligible deliveries of physical gold.</p><span>Delivery partner · confirmation pending</span></li>
</ul>
</div></section>
<footer className="footer band-dark">
    <div className="footer-inner">
      <div className="footer-brand"><a className="logo" href="#home" aria-label="Krapa Gold homepage"><img src="/krapa/logo.svg" alt="Krapa Gold" width="118" height="45" /></a><p>A digital asset backed by physical gold.</p></div>
      <details open className="footer-group"><summary>Product</summary><ul><li><a href="#product">Krapa Reserve Gold</a></li><li><a href="#product">How it works</a></li><li><a href="#backing">Backing</a></li><li><button className="plain" type="button" data-review="Fees &amp; eligibility">Fees &amp; eligibility</button></li></ul></details>
      <details open className="footer-group"><summary>Company</summary><ul><li><a href="#gold-story">Gold story</a></li><li><a href="#product">For individuals and businesses</a></li><li><button className="plain" type="button" data-review="Contact">Contact</button></li></ul></details>
      <details open className="footer-group"><summary>Account</summary><ul><li><button className="plain" type="button" data-review="Registration">Open an account</button></li><li><button className="plain" type="button" data-review="Log in">Log in</button></li></ul></details>
      <details open className="footer-group informed"><summary>Stay informed</summary><form id="signup"><label htmlFor="email">Email address <span className="review-tag">Review only</span></label><div className="signup-row"><input id="email" type="email" placeholder="Your email address" aria-describedby="signup-note" autoComplete="off" /><button type="submit" aria-label="Review newsletter signup">→</button></div><p id="signup-note">Signup service and consent wording pending.</p></form></details>
      <div className="footer-base"><p>© 2026 Krapa Reserve Company Limited.</p><ul aria-label="Legal"><li><button className="plain" type="button" data-review="Terms of service">Terms of service</button></li><li><button className="plain" type="button" data-review="Privacy">Privacy</button></li><li><button className="plain" type="button" data-review="Disclosures">Disclosures</button></li></ul></div>
    </div>
  </footer></div>

  <dialog id="review-dialog" aria-labelledby="review-title" aria-describedby="review-description">
    <p className="eyebrow" id="review-status">Owner review</p>
    <h2 id="review-title"></h2>
    <p id="review-description"></p>
    <div id="backing-evidence" hidden>
      <p>Krapa Gold connects digital ownership to something tangible. For every digital asset we issue, we hold real gold in reserve.</p>
      <ul className="detail-points">
      <li>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8.5 12 3l9 5.5H3Zm2.5 0V21m13-12.5V21M3 21h18M9.5 21v-7a2.5 2.5 0 0 1 5 0v7" />
        </svg>
        <div>
          <h3>Vault Custody</h3>
          <p>The physical gold is held securely by a licensed institutional custodian.</p>
        </div>
      </li>
      <li>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 21s8-3 8-9V6l-8-3-8 3v6c0 6 8 9 8 9Z" />
          <path d="m8.5 11.5 2.4 2.4 4.6-4.6" />
        </svg>
        <div>
          <h3>Audited Reserves</h3>
          <p>We reconcile our gold reserves against digital assets in circulation.</p>
        </div>
      </li>
    </ul>
      <details className="detail-review">
        <summary>Publication notes</summary>
        <p className="review-note">Before publication, confirm institutional custody records, reconciliation scope, audit frequency, and approved wording, including the Audited Reserves heading. Clear the dated reserve figure and public audit reports together before adding the figure and a View all audits link.</p>
      </details>
    </div>
    <form method="dialog"><button className="action action-primary" autoFocus>Close</button></form>
  </dialog>
<Script src="/krapa/review.js" strategy="afterInteractive" />
  </>);
}
