import Link from "next/link";

export default function NotFound() {
  return <section className="section empty-state">
    <span className="eyebrow">404 ERROR</span>
    <h1>Page not found</h1>
    <p>Sorry, we could not find the page you requested.</p>
    <Link className="button button-primary" href="/">Back to Home</Link>
  </section>;
}
