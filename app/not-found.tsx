import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>This page is outside the training floor.</h1>
        <p>Return to the product range or send FEITELI an enquiry.</p>
        <div className="hero-actions">
          <Link className="button button-dark" href="/">
            Back to home
          </Link>
          <Link className="button button-outline" href="/products">
            Browse products
          </Link>
        </div>
      </div>
    </main>
  );
}
