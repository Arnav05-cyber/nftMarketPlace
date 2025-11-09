import "../styles/globals.css";
import { NFTMarketplaceProvider } from "../context/NFTMarketplaceContext";
import { AuthProvider } from "../context/AuthContext";
import { Navbar, Footer } from "../components";

function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider>
      <NFTMarketplaceProvider>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
          <Navbar />
          <Component {...pageProps} />
          <Footer />
        </div>
      </NFTMarketplaceProvider>
    </AuthProvider>
  );
}

export default MyApp;
