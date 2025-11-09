import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useNFTMarketplace } from "../context/NFTMarketplaceContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { currentAccount, connectWallet } = useNFTMarketplace();
  const { isAuthenticated, user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [showDiscover, setShowDiscover] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const handleDisconnectWallet = async () => {
    try {
      // Clear the current account state by reloading
      // MetaMask doesn't have a direct disconnect method, but we can clear our app's state
      if (window.ethereum) {
        // Request to disconnect (this will prompt user in MetaMask)
        await window.ethereum.request({
          method: "wallet_requestPermissions",
          params: [{ eth_accounts: {} }]
        });
      }
      // Reload to clear state
      window.location.reload();
    } catch (error) {
      // If user cancels, just reload to clear our app state
      window.location.reload();
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const notifications = [
    { id: 1, text: "New NFT listed in your collection", time: "2m ago" },
    { id: 2, text: "Your bid was accepted!", time: "1h ago" },
    { id: 3, text: "Price drop on watched item", time: "3h ago" },
  ];

  return (
    <nav className="bg-gray-900/80 backdrop-blur-md border-b border-gray-800/50 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-sm font-bold">NB</span>
              </div>
              <span className="text-2xl font-bold text-white">NFTbazzar.</span>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            {currentAccount || isAuthenticated ? (
              <form onSubmit={handleSearch} className="relative w-full">
                <input
                  type="text"
                  placeholder="Search items"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-800/50 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-white"
                >
                  🔍
                </button>
              </form>
            ) : (
              <Link href="/login">
                <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 flex items-center justify-center gap-2">
                  <span>🦊</span>
                  Connect Wallet
                </button>
              </Link>
            )}
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Discover Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowDiscover(!showDiscover)}
                className="text-gray-300 hover:text-white cursor-pointer transition flex items-center gap-1"
              >
                Discover
                <span className="text-xs">▼</span>
              </button>
              {showDiscover && (
                <div className="absolute top-full mt-2 bg-gray-800 rounded-lg shadow-xl py-2 w-48 border border-gray-700">
                  <Link href="/">
                    <div className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-gray-300 hover:text-white">
                      All NFTs
                    </div>
                  </Link>
                  <Link href="/my-nfts">
                    <div className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-gray-300 hover:text-white">
                      My NFTs
                    </div>
                  </Link>
                  <Link href="/listed-nfts">
                    <div className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-gray-300 hover:text-white">
                      My Listings
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link href="/help">
              <span className="text-gray-300 hover:text-white cursor-pointer transition">
                Help center
              </span>
            </Link>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="text-gray-300 hover:text-white cursor-pointer transition relative text-xl"
              >
                🔔
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
              </button>
              {showNotifications && (
                <div className="absolute top-full right-0 mt-2 bg-gray-800 rounded-lg shadow-xl py-2 w-80 border border-gray-700">
                  <div className="px-4 py-2 border-b border-gray-700">
                    <h3 className="text-white font-semibold">Notifications</h3>
                  </div>
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="px-4 py-3 hover:bg-gray-700 cursor-pointer border-b border-gray-700/50"
                    >
                      <p className="text-gray-300 text-sm">{notif.text}</p>
                      <p className="text-gray-500 text-xs mt-1">{notif.time}</p>
                    </div>
                  ))}
                  <div className="px-4 py-2 text-center">
                    <button className="text-blue-500 hover:text-blue-400 text-sm">
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            {currentAccount || isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link href="/create-nft">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition">
                    Create
                  </button>
                </Link>
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full cursor-pointer flex items-center justify-center text-white font-bold"
                  >
                    {user?.name ? user.name.charAt(0).toUpperCase() : currentAccount ? currentAccount.slice(0, 2) : "U"}
                  </button>
                  {showUserMenu && (
                    <div className="absolute top-full right-0 mt-2 bg-gray-800 rounded-lg shadow-xl py-2 w-48 border border-gray-700">
                      {user && (
                        <div className="px-4 py-2 border-b border-gray-700">
                          <p className="text-white font-semibold text-sm">{user.name}</p>
                          <p className="text-gray-400 text-xs">{user.email}</p>
                        </div>
                      )}
                      {currentAccount && (
                        <div className="px-4 py-2 border-b border-gray-700">
                          <p className="text-gray-400 text-xs">Wallet</p>
                          <p className="text-white text-sm">{currentAccount.slice(0, 6)}...{currentAccount.slice(-4)}</p>
                        </div>
                      )}
                      <Link href="/my-nfts">
                        <div className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-gray-300 hover:text-white">
                          My NFTs
                        </div>
                      </Link>
                      <Link href="/listed-nfts">
                        <div className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-gray-300 hover:text-white">
                          My Listings
                        </div>
                      </Link>
                      {currentAccount && (
                        <button
                          onClick={handleDisconnectWallet}
                          className="w-full text-left px-4 py-2 hover:bg-gray-700 text-orange-400 hover:text-orange-300 border-t border-gray-700"
                        >
                          🔌 Disconnect Wallet
                        </button>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 hover:bg-gray-700 text-red-400 hover:text-red-300"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <Link href="/login">
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition">
                  Connect Wallet
                </button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <form onSubmit={handleSearch} className="mb-4">
              <input
                type="text"
                placeholder="Search items"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-800/50 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </form>
            <Link href="/">
              <div className="block py-2 text-gray-300 hover:text-white cursor-pointer">
                Discover
              </div>
            </Link>
            <Link href="/create-nft">
              <div className="block py-2 text-gray-300 hover:text-white cursor-pointer">
                Create
              </div>
            </Link>
            <Link href="/my-nfts">
              <div className="block py-2 text-gray-300 hover:text-white cursor-pointer">
                My NFTs
              </div>
            </Link>
            <Link href="/listed-nfts">
              <div className="block py-2 text-gray-300 hover:text-white cursor-pointer">
                Listed
              </div>
            </Link>
            {currentAccount || isAuthenticated ? (
              <div className="mt-2 space-y-2">
                {user && (
                  <div className="bg-gray-800 rounded-lg p-3">
                    <p className="text-white font-semibold">{user.name}</p>
                    <p className="text-gray-400 text-sm">{user.email}</p>
                  </div>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login">
                <button className="mt-2 w-full bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold">
                  Connect Wallet
                </button>
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
