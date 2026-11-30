/* eslint-disable @next/next/no-img-element */
export default function Nav() {
  return (
<header className="header" id="home">
    <a className="logo" href="#home" aria-label="Krapa Gold homepage"><img src="/krapa/logo.svg" alt="Krapa Gold" width={150} height={57} /></a>
    <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="header-nav"><span className="visually-hidden">Open menu</span><span className="menu-icon" aria-hidden="true"><i></i><i></i><i></i></span></button>
    <nav className="header-nav" id="header-nav" aria-label="Main navigation">
      <button className="plain" type="button" data-review="FAQ">FAQ</button>
      <div className="header-account">
        <button className="action action-outline" type="button" data-review="Log in">Log in</button>
        <button className="action action-gold" type="button" data-review="Registration">Open an account</button>
      </div>
    </nav>
    <div className="menu-backdrop" hidden aria-hidden="true" />
  </header>
  );
}
