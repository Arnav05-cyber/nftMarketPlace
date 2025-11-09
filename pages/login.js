import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { useNFTMarketplace } from "../context/NFTMarketplaceContext";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../hooks/useNotification";
import Notification from "../components/Notification";
import axios from "axios";

export default function Login() {
  const { currentAccount, connectWallet } = useNFTMarketplace();
  const { isAuthenticated, login } = useAuth();
  const { notification, showNotification, hideNotification } = useNotification();
  const router = useRouter();
  const [isConnecting, setIsConnecting] = useState(false);
  const [loginMethod, setLoginMethod] = useState("wallet"); // 'wallet' or 'email'
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (currentAccount || isAuthenticated) {
      router.push("/");
    }
  }, [currentAccount, isAuthenticated]);

  const handleConnect = async () => {
    if (!window.ethereum) {
      showNotification(
        "MetaMask is not installed. Please install MetaMask to continue.",
        "error"
      );
      setTimeout(() => {
        window.open("https://metamask.io/download/", "_blank");
      }, 2000);
      return;
    }

    setIsConnecting(true);
    try {
      const account = await connectWallet();
      
      // Update wallet address in database if user is logged in
      const token = localStorage.getItem("authToken");
      if (token) {
        await axios.post(
          "/api/auth/update-wallet",
          { walletAddress: account },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      
      showNotification("Wallet connected successfully!", "success");
      setTimeout(() => {
        router.push("/");
      }, 1500);
    } catch (error) {
      showNotification("Failed to connect wallet. Please try again.", "error");
      setIsConnecting(false);
    }
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      showNotification("Please fill in all fields", "warning");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post("/api/auth/login", formData);
      
      // Use auth context to set authentication state
      login(response.data.user, response.data.token);
      
      showNotification("Login successful!", "success");
      
      // If user has wallet address, try to connect
      if (response.data.user.walletAddress && window.ethereum) {
        setTimeout(() => {
          handleConnect();
        }, 1000);
      } else {
        setTimeout(() => {
          router.push("/");
        }, 1500);
      }
    } catch (error) {
      showNotification(
        error.response?.data?.message || "Login failed. Please try again.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={hideNotification}
        />
      )}

      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
              <span className="text-white text-3xl font-bold">NB</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            Welcome to NFTbazzar
          </h1>
          <p className="text-gray-300 text-lg">
            Connect your wallet to start exploring, creating, and trading NFTs
          </p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
          {/* Login Method Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setLoginMethod("wallet")}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
                loginMethod === "wallet"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-700 text-gray-400 hover:bg-gray-600"
              }`}
            >
              🦊 Wallet
            </button>
            <button
              onClick={() => setLoginMethod("email")}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
                loginMethod === "email"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-700 text-gray-400 hover:bg-gray-600"
              }`}
            >
              📧 Email
            </button>
          </div>

          {loginMethod === "wallet" ? (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Connect Wallet
                </h2>
                <p className="text-gray-400 mb-6">
                  Connect your MetaMask wallet to start trading NFTs
                </p>
              </div>

              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-600 hover:to-purple-600 transition duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnecting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Connecting...
                  </>
                ) : (
                  <>
                    <span className="text-2xl">🦊</span>
                    Connect MetaMask Wallet
                  </>
                )}
              </button>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <h3 className="text-white font-semibold mb-3">Why MetaMask?</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li className="flex items-start gap-2">
                    <span>🔒</span>
                    <span>Secure and encrypted wallet</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>💰</span>
                    <span>Buy, sell, and trade NFTs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🌐</span>
                    <span>Access to Web3 applications</span>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Email Login
                </h2>
                <p className="text-gray-400 mb-6">
                  Sign in with your email and password
                </p>
              </div>

              <form onSubmit={handleEmailLogin} className="space-y-4">
                <div>
                  <label className="block text-white text-sm font-bold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-bold mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-600 hover:to-purple-600 transition duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-400 text-sm">
                  Don't have an account?{" "}
                  <Link href="/register">
                    <span className="text-blue-500 hover:text-blue-400 cursor-pointer">
                      Register here
                    </span>
                  </Link>
                </p>
              </div>
            </>
          )}
        </div>

        {loginMethod === "wallet" && (
          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Don't have MetaMask?{" "}
              <a
                href="https://metamask.io/download/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-400"
              >
                Download it here
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
