import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useNFTMarketplace } from "../context/NFTMarketplaceContext";
import { useAuth } from "../context/AuthContext";
import { NFTCard, Loader } from "../components";

export default function Home() {
  const { fetchNFTs, currentAccount } = useNFTMarketplace();
  const { isAuthenticated } = useAuth();
  const [nfts, setNfts] = useState([]);
  const [filteredNfts, setFilteredNfts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { search } = router.query;

  useEffect(() => {
    fetchNFTs().then((items) => {
      setNfts(items);
      setFilteredNfts(items);
      setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    if (search && nfts.length > 0) {
      const filtered = nfts.filter(
        (nft) =>
          nft.name.toLowerCase().includes(search.toLowerCase()) ||
          nft.description.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredNfts(filtered);
    } else {
      setFilteredNfts(nfts);
    }
  }, [search, nfts]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2">
            <h1 className="text-6xl font-bold text-white mb-6">
              Discover, collect,
              <br />
              and sell NFTs 🖼️
            </h1>
            <p className="text-gray-300 text-xl mb-8">
              Discover the most outstanding NFTs in all topics of life.
              <br />
              Creative your NFTs and sell them
            </p>
            {currentAccount || isAuthenticated ? (
              <div className="flex flex-col gap-4">
                <Link href="/create-nft">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-full text-lg transition duration-300">
                    Start your search 🔍
                  </button>
                </Link>
                {isAuthenticated && !currentAccount && (
                  <button
                    onClick={async () => {
                      try {
                        if (!window.ethereum) {
                          alert("Please install MetaMask");
                          window.open("https://metamask.io/download/", "_blank");
                          return;
                        }
                        await window.ethereum.request({ method: "eth_requestAccounts" });
                        window.location.reload();
                      } catch (error) {
                        console.error("Failed to connect wallet:", error);
                      }
                    }}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-6 rounded-full text-base transition duration-300 flex items-center justify-center gap-2"
                  >
                    <span>🦊</span>
                    Connect Wallet for Trading
                  </button>
                )}
              </div>
            ) : (
              <div className="flex gap-4">
                <Link href="/login">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-full text-lg transition duration-300">
                    Login 🔐
                  </button>
                </Link>
                <Link href="/register">
                  <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-full text-lg transition duration-300">
                    Sign Up ✨
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl h-48"></div>
              <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl h-64"></div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl h-80"></div>
            </div>
          </div>
        </div>
      </div>

      {/* NFT Grid Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-bold text-white">
            {search ? `Search results for "${search}"` : "Explore NFTs"}
          </h2>
          <div className="text-gray-400">
            {filteredNfts?.length || 0} items available
          </div>
        </div>

        {!filteredNfts || filteredNfts.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-3xl font-semibold text-white mb-4">
              {search ? "No NFTs found" : "No NFTs Listed Yet"}
            </h2>
            <p className="text-gray-400">
              {search
                ? "Try searching with different keywords"
                : "Be the first to create and list an NFT!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredNfts.map((nft, index) => (
              <NFTCard key={index} nft={nft} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
