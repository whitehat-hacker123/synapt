import Link from "next/link";

export default function NotFound() {
  return (
    <div className="frame py-32">
      <h1 className="heading">Page not found</h1>
      <p className="lead mt-4">The address has changed or was typed incorrectly.</p>
      <Link href="/" className="btn btn-solid mt-8">Go home</Link>
    </div>
  );
}
