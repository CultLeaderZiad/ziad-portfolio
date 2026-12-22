import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="lost">
      <h1>This page does not exist.</h1>
      <p lang="ar" dir="rtl">
        الصفحة دي مش موجودة.
      </p>
      <Link className="btn" href="/">
        Go to the home page
      </Link>
    </div>
  );
}
