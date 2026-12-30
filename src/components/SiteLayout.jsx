import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function SiteLayout() {
  return <div className="app"><Navbar /><main className="page-content"><Outlet /></main><Footer /></div>;
}
