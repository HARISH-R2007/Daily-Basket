import { Route, Routes } from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import Home from './pages/Home';
import Products from './pages/Products';
import Search from './pages/Search';
import CategoryPage from './pages/CategoryPage';
import Vegetables from './pages/Vegetables';
import Fruits from './pages/Fruits';
import DairyProducts from './pages/DairyProducts';
import Grocery from './pages/Grocery';
import Snacks from './pages/Snacks';
import Beverages from './pages/Beverages';
import Bakery from './pages/Bakery';
import MeatAndSeafood from './pages/MeatAndSeafood';
import PersonalCare from './pages/PersonalCare';
import HouseholdEssentials from './pages/HouseholdEssentials';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Address from './pages/Address';
import OrderSummary from './pages/OrderSummary';
import OrderConfirmation from './pages/OrderConfirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/search" element={<Search />} />
        <Route path="/category/:categorySlug" element={<CategoryPage />} />
        <Route path="/vegetables" element={<Vegetables />} />
        <Route path="/fruits" element={<Fruits />} />
        <Route path="/dairy-products" element={<DairyProducts />} />
        <Route path="/grocery" element={<Grocery />} />
        <Route path="/snacks" element={<Snacks />} />
        <Route path="/beverages" element={<Beverages />} />
        <Route path="/bakery" element={<Bakery />} />
        <Route path="/meat-seafood" element={<MeatAndSeafood />} />
        <Route path="/personal-care" element={<PersonalCare />} />
        <Route path="/household-essentials" element={<HouseholdEssentials />} />
        <Route path="/product/:productId" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/address" element={<Address />} />
        <Route path="/checkout" element={<Address />} />
        <Route path="/summary" element={<OrderSummary />} />
        <Route path="/order-summary" element={<OrderSummary />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
