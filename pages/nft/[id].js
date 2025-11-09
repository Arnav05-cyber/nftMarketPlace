import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useNFTMarketplace } from "../../context/NFTMarketplaceContext";
import { useNotification } from "../../hooks/useNotification";
import { Loader } from "../../components";
import Notification from "../../components/Notification";

export default function NFTDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { fetchNFTs, buyNFT, currentAccount } = useNFTMarketplace();
  const { notification, showNotification, hideNotification } = useNotification();
  const [nft, setNft] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    days: 18,
    hours: 2,
    mins: 13,
    secs: 0,
  });

  useEffect(() => {
    if (id) {
      fetchNFTs().then((items) => {
        const foundNFT = items.find((item) => item.tokenId === parseInt(id));
        setNft(foundNFT);
        setIsLoading(false);
      });
    }
  }, [id]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) {
          return { ...prev, secs: prev.secs - 1 };
        } else if (prev.mins > 0) {
          return { ...prev, mins: prev.mins - 1, secs: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleBuy = async () => {
    if (!currentAccount) {
      showNotification("Please connect your wallet first", "warning");
      setTimeout(() => router.push("/login"), 2000);
      return;
    }
    try {
      await buyNFT(nft);
      showNotification("NFT purchased successfully!", "success");
    } catch (error) {
      showNotification(error.message || "Failed to purchase NFT", "error");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );
  }

  if (!nft) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">NFT Not Found</h2>
        <button
          onClick={() => router.push("/")}
          className="text-blue-500 hover:text-blue-400"
        >
          Go back to marketplace
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={hideNotification}
        />
      )}
      
      <button
        onClick={() => router.back()}
        className="text-gray-400 hover:text-white mb-8 flex items-center gap-2"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Side - NFT Image */}
        <div className="relative">
          <div className="absolute top-4 right-4 bg-gray-800/80 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
            <span className="text-red-500">❤️</span>
            <span className="text-white font-semibold">22</span>
          </div>
          
          <div className="bg-gradient-to-br from-pink-300 to-pink-200 rounded-3xl overflow-hidden aspect-square flex items-center justify-center">
            {nft.image.match(/\.(jpg|jpeg|png|gif)$/i) ? (
              <img
                src={nft.image}
                alt={nft.name}
                className="w-full h-full object-cover"
              />
            ) : nft.image.match(/\.(mp4|webm)$/i) ? (
              <video
                src={nft.image}
                controls
                className="w-full h-full object-cover"
              />
            ) : nft.image.match(/\.(mp3|wav)$/i) ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-12">
                <div className="w-full h-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl mb-8 flex items-center justify-center">
                  <div className="flex gap-1">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-white rounded-full animate-pulse"
                        style={{
                          height: `${Math.random() * 60 + 20}px`,
                          animationDelay: `${i * 0.1}s`,
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
                <audio src={nft.image} controls className="w-full" />
              </div>
            ) : (
              <img
                src={nft.image}
                alt={nft.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Right Side - NFT Details */}
        <div className="flex flex-col">
          <h1 className="text-5xl font-bold text-white mb-6">{nft.name}</h1>

          <div className="flex items-center gap-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full"></div>
              <div>
                <p className="text-gray-400 text-sm">Creator</p>
                <p className="text-white font-semibold">
                  {nft.seller.slice(0, 6)}...{nft.seller.slice(-4)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full"></div>
              <div>
                <p className="text-gray-400 text-sm">Collection</p>
                <p className="text-white font-semibold">NFT Marketplace</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 mb-6">
            <p className="text-gray-400 text-sm mb-2">Current Bid</p>
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-5xl font-bold text-green-400">
                {nft.price} ETH
              </span>
              <span className="text-gray-400 text-lg">
                (≈ ${(parseFloat(nft.price) * 3221.22).toFixed(2)})
              </span>
            </div>

            <div className="border-t border-gray-700 pt-4">
              <p className="text-gray-400 text-sm mb-3 flex items-center gap-2">
                ⏰ Auction ending in:
              </p>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">
                    {timeLeft.days}
                  </div>
                  <div className="text-gray-400 text-sm">Days</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">
                    {timeLeft.hours}
                  </div>
                  <div className="text-gray-400 text-sm">hours</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">
                    {timeLeft.mins}
                  </div>
                  <div className="text-gray-400 text-sm">mins</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">
                    {timeLeft.secs}
                  </div>
                  <div className="text-gray-400 text-sm">secs</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={handleBuy}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-xl transition duration-300"
            >
              Place a bid
            </button>
            <a
              href={nft.image}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 px-6 rounded-xl transition duration-300 text-center"
            >
              View Item
            </a>
          </div>

          <div className="bg-gray-800/30 rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-3">Description</h3>
            <p className="text-gray-400">{nft.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
