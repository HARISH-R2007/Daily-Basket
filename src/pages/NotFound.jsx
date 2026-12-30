import { Link } from 'react-router-dom';
import PageHeading from '../components/PageHeading';

export default function NotFound() {
  return <section className="shop-section not-found"><span className="not-found-art">🧺</span><PageHeading title="This aisle is empty" description="We couldn't find the page you were looking for. Let's get you back to the good stuff." /><Link className="shop-link" to="/">Return to the home page</Link></section>;
}
