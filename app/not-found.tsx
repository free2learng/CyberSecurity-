import Link from 'next/link';
export default function NotFound() {
  return (<div className="labhead"><h2>Page not found</h2><p>That page does not exist.</p><Link className="btn pri" href="/">Go to the course overview</Link></div>);
}
