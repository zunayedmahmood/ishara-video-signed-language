import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer-editorial">
      <div className="footer-top">
        <div className="footer-wordmark">
          Ishara<span>.</span>
        </div>
        <div className="footer-links">
          <Link href="/">Overview</Link>
          <Link href="/systems">Systems Design</Link>
          <Link href="/youtube">YT Live</Link>
          <Link href="/zoom">Zoom Demo</Link>
          <Link href="/studio">Custom Video</Link>
          <Link href="/#pricing">Pricing</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Ishara — Built for Deaf-Accessible Education &amp; Live Communication</span>
        <span>ASL First • More Sign Languages Next</span>
      </div>
    </footer>
  );
}
