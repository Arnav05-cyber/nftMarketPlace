import { useState } from "react";
import { useRouter } from "next/router";
import { useNFTMarketplace } from "../context/NFTMarketplaceContext";

export default function NFTCard({ nft, onProfilePage }) {
  const { buyNFT } = useNFTMarketplace();
  const router = useRouter();
  const [likes, setLikes] = useState(22);
  const [isLiked, setIsLiked] = useState(false);

  const handleBuy = async () => {
    await buyNFT(nft);
  };

  const handleResell = () => {
    router.push({
      pathname: "/resell-nft",
      query: { id: nft.tokenId, tokenURI: nft.tokenURI },
    });
  };

  const handleCardClick = () => {
    router.push(`/nft/${nft.tokenId}`);
  };

  const handleLike = (e) => {
    e.stopPropagation();
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  return (
    <div
      className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-gray-700/50"
      onClick={handleCardClick}
    >
      <div className="relative h-72 bg-gradient-to-br from-gray-700 to-gray-800">
        {/* Like Button */}
        <button
          onClick={handleLike}
          className="absolute top-3 right-3 bg-gray-900/80 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5 z-10 hover:bg-gray-900 transition"
        >
          <span className={isLiked ? "text-red-500" : "text-gray-400"}>
            {isLiked ? "❤️" : "🤍"}
          </span>
          <span className="text-white text-sm font-semibold">{likes}</span>
        </button>

        {/* Stock Badge */}
        <div className="absolute bottom-3 right-3 bg-gray-900/80 backdrop-blur-sm rounded-lg px-3 py-1.5 z-10">
          <span className="text-white text-xs font-semibold">
            {Math.floor(Math.random() * 50) + 10} in stock
          </span>
        </div>

        {/* Media Content */}
        {nft.image.match(/\.(jpg|jpeg|png|gif)$/i) ? (
          <img
            src={nft.image}
            alt={nft.name}
            className="w-full h-full object-cover"
          />
        ) : nft.image.match(/\.(mp4|webm)$/i) ? (
          <video
            src={nft.image}
            className="w-full h-full object-cover"
            muted
            loop
            autoPlay
          />
        ) : nft.image.match(/\.(mp3|wav)$/i) ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
            <div className="flex gap-1 mb-4">
              {[...Array(15)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-white rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 40 + 20}px`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                ></div>
              ))}
            </div>
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <span className="text-3xl">▶️</span>
            </div>
          </div>
        ) : (
          <img
            src={nft.image}
            alt={nft.name}
            className="w-full h-full object-cover"
          />
        )}

        {/* Countdown Timer Overlay */}
        <div className="absolute top-3 left-3 bg-gray-900/80 backdrop-blur-sm rounded-lg px-3 py-1.5">
          <p className="text-gray-400 text-xs mb-0.5">Remaining time</p>
          <p className="text-white text-sm font-semibold">3h : 15m : 20s</p>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-3">{nft.name}</h3>

        <div className="mb-4">
          <p className="text-gray-500 text-xs mb-1">
            {onProfilePage ? "Your Price" : "Current Bid"}
          </p>
          <p className="text-green-400 font-bold text-2xl">{nft.price} ETH</p>
        </div>

        {onProfilePage ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleResell();
            }}
            className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold py-3 px-4 rounded-xl hover:from-green-600 hover:to-teal-600 transition"
          >
            Resell NFT
          </button>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleBuy();
            }}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 px-4 rounded-xl hover:from-blue-600 hover:to-purple-600 transition"
          >
            Place Bid
          </button>
        )}
      </div>
    </div>
  );
}
