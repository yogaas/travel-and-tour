import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';

// Placeholder Pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="pt-32 pb-20 container mx-auto px-4 text-center min-h-[60vh] flex flex-col items-center justify-center">
    <h1 className="text-4xl font-bold text-slate-900 mb-4">{title}</h1>
    <p className="text-slate-500">This page is under construction.</p>
  </div>
);

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="packages" element={<PlaceholderPage title="Our Packages" />} />
        <Route path="destinations" element={<PlaceholderPage title="Destinations" />} />
        <Route path="blog" element={<PlaceholderPage title="Travel Blog" />} />
        <Route path="about" element={<PlaceholderPage title="About Us" />} />
        <Route path="contact" element={<PlaceholderPage title="Contact Us" />} />
        <Route path="login" element={<PlaceholderPage title="Sign In" />} />
      </Route>
    </Routes>
  );
}
