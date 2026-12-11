import { SITE } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>
          © {new Date().getFullYear()} {SITE.name} · {SITE.location}
        </p>
        <p>
          <a href="#top">Back to top ↑</a>
        </p>
      </div>
    </footer>
  );
}
