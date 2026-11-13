import Link from "next/link";
export default function NotFound() {
  return (
    <section className="not-found">
      <span className="eyebrow">A LITTLE OFF THE PATH</span>
      <h1>Let’s find your way back.</h1>
      <p>This page could not be found.</p>
      <Link href="/" className="btn btn-gold">
        Back to the resort
      </Link>
    </section>
  );
}
