import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty">
        <h1>Page not found</h1>
        <p style={{ margin: "12px 0 22px" }}>That listing may have been sold or removed.</p>
        <Link className="btn btn-red" href="/">Back to home</Link>
      </div>
    </section>
  );
}
