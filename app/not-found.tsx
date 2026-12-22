import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="page-title">We cannot find that page</h1>
      <p className="my-6">
        The page may have moved. You can find everything from the home page.
      </p>
      <Link href="/" className="button button-main">
        Go to the home page
      </Link>
    </>
  );
}
