import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section center"><div className="container">
      <h1>Rasta bhatak gaye? 🛵</h1>
      <p className="lead">This page doesn&apos;t exist. Let&apos;s get you back on the road.</p>
      <Link className="btn btn-primary" href="/">Go home</Link>
    </div></section>
  );
}
