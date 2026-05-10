import Header from './components/Header';
import Column1 from './components/Column1';
import Column2 from './components/Column2';
import Column3 from './components/Column3';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] p-8">
      <div className="max-w-[1600px] mx-auto bg-white rounded-lg shadow-2xl overflow-hidden">
        {/* Header */}
        <Header />

        {/* Three Column Layout */}
        <div className="grid grid-cols-3 gap-8 p-12">
          <Column1 />
          <Column2 />
          <Column3 />
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
