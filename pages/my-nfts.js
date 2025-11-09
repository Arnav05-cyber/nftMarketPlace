import { useState, useEffect } from "react";
import { useNFTMarketplace } from "../context/NFTMarketplaceContext";
import { NFTCard, Loader } from "../components";
import ProtectedRoute from "../components/ProtectedRoute";

function MyNFTsContent() {
  const { fetchMyNFTsOrListedNFTs, currentAccount } = useNFTMarketplace();
  const [nfts, setNfts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (currentAccount) {
      fetchMyNFTsOrListedNFTs("fetchMyNft")
        .then((items) => {
          setNfts(items || []);
          setIsLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching NFTs:", error);
          setNfts([]);
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, [currentAccount]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4">My NFTs</h1>
        <p className="text-gray-300 text-lg">Your collected NFTs</p>
      </div>

      {!nfts || nfts.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-3xl font-semibold text-white mb-4">
            No NFTs Owned
          </h2>
          <p className="text-gray-400">
            You don't own any NFTs yet. Start collecting!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {nfts.map((nft, index) => (
            <NFTCard key={index} nft={nft} onProfilePage />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MyNFTs() {
  return (
    <ProtectedRoute>
      <MyNFTsContent />
    </ProtectedRoute>
  );
}
