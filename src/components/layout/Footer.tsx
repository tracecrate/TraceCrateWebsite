import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className={`tc-footer `}>
      <style>{`
        .tc-footer { background:black; color:#f7f7f7; overflow:hidden }
        .tc-footer .frame { width:93%; max-width:1316px; margin:auto; position:relative; box-sizing:border-box; padding:clamp(32px,8.5vw,48px) 3% 0 }
        .tc-footer :is(p,nav) { margin:0 }
        .tc-footer .footer-heading { font-size:clamp(21px,7vw,42px); font-weight:700; line-height:1; letter-spacing:0 }
        .tc-footer a { color:inherit; text-decoration:none }
        .tc-footer a:hover { text-decoration:underline; text-underline-offset:4px }
        .tc-footer .row { display:grid; gap:32px; font-size:clamp(16px,5.1vw,22px); line-height:1.25; font-weight:600 }
        .tc-footer .contacts { margin-top:52px }
        .tc-footer .label { color:#999; font-size:.9em; font-weight:500; margin-bottom:10px }
        .tc-footer .social { margin:0 }
        .tc-footer .email { overflow-wrap:anywhere }
        .tc-footer .rule { height:1px; background:#aaa; position:relative; margin:46px 0 38px }
        .tc-footer .rule::before,.tc-footer .rule::after { content:""; position:absolute; top:-2px; width:5px; height:5px; background:white; transform:rotate(45deg) }
        .tc-footer .rule::before { left:0 }
        .tc-footer .rule::after { right:0 }
        .tc-footer .links { font-size:clamp(16px,4.6vw,20px); font-weight:500; gap:28px }
        .tc-footer .menu-line { display:flex; gap:clamp(12px,4vw,24px); align-items:center; flex-wrap:wrap }
        .tc-footer .menu-line + .menu-line { margin-top:12px; gap:1.5em }
        .tc-footer .home { position:relative; padding-bottom:12px }
        .tc-footer .home::after { content:""; position:absolute; left:50%; bottom:0; transform:translateX(-50%); background:white; width:6px; height:6px; border-radius:50% }
        .tc-footer .legal a { display:block; width:fit-content }
        .tc-footer .legal a + a { margin-top:10px }
        .tc-footer .copy { font-size:13px; font-weight:400; margin-top:14px }
        .tc-footer .word { display:block; width:100%; margin:32px 0 3px; fill:currentColor; overflow:visible }
        @media(min-width:768px) {
          .tc-footer .frame { width:91.4%; padding:clamp(44px,5.7vw,82px) min(3vw,43px) 0 }
          .tc-footer .footer-heading { font-size:clamp(36px,4.17vw,60px) }
          .tc-footer .contacts { margin-top:min(3.8vw,55px) }
          .tc-footer .row { grid-template-columns:39% 40% 21%; gap:0; font-size:clamp(14px,1.53vw,22px) }
          .tc-footer .label { margin-bottom:14px }
          .tc-footer .rule { margin:min(3.6vw,52px) 0 min(2.8vw,40px) }
          .tc-footer .menu-line { gap:1em }
          .tc-footer .menu-line + .menu-line { margin-top:8px; gap:1em }
          .tc-footer .copy { align-self:center; margin-top:1.5em; text-align:right; font-size:clamp(12px,1.46vw,21px) }
          .tc-footer .word { width:101%; margin:min(9.5vw,137px) 0 -0.4% -0.5% }
        }
      `}</style>

      <div className="frame">
        <p className="footer-heading">
          Let’s Start
          <br />
          the journey together.
        </p>
        <div className="row contacts">
          <div>
            <p className="label">Email</p>
            <a className="email" href="mailto:connect@tracecrate.com">
              connect@tracecrate.com
            </a>
          </div>
          <div>
            <p className="label">Call Us</p>
            <Link href="/contact">Book Now</Link>
          </div>
          <div><p className="label social">Share TraceCrate</p>
          <div className="flex gap-3 mt-3">
          {[
            ['LinkedIn','in','https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Ftracecrate.com'],
            ['Facebook','f','https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Ftracecrate.com'],
            ['X','𝕏','https://x.com/intent/tweet?url=https%3A%2F%2Ftracecrate.com']
          ].map(([name,icon,url])=><a key={name} aria-label={'Share on '+name} className="grid size-10 place-items-center border border-white/50 rounded-full hover:bg-teal-700" href={url} target="_blank" rel="noopener noreferrer">{icon}</a>)}
          </div></div>
        </div>
        <div className="rule" aria-hidden="true" />
        <div className="row links">
          <nav aria-label="Footer menu">
            <p className="label">Menu</p>
            <div className="menu-line">
              <Link className="home" href="/">
                Home
              </Link>
              <Link href="/services">Service</Link>
              <Link href="/about">About Us</Link>
            </div>
            <div className="menu-line">
              <Link href="/blog">Blog</Link>
              <Link href="/case-studies">Case Studies</Link>
              <Link href="/career">Career</Link>
            </div>
          </nav>
          <nav className="legal" aria-label="Legal">
            <p className="label">Legal</p>
            <Link href="/terms-of-service">Terms of Services</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </nav>
          <p className="copy">© {new Date().getFullYear()} TraceCrate</p>
        </div>
        <svg className="word" viewBox="0 0 1000 106" aria-hidden="true">
          <text
            x="0"
            y="104"
            fontSize="147"
            fontWeight="700"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
          >
            TRACECRATE
          </text>
        </svg>
      </div>
    </footer>
  );
}
