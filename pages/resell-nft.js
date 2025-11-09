import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { ethers } from "ethers";
import { useNFTMarketplace } from "../context/NFTMarketplaceContext";
import { Loader } from "../components";

export default function ResellNFT() {
  const { createSale, isLoadingNFT } = useNFTMarketplace();
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [listingPrice, setListingPrice] = useState("0.0015");
  const router = useRouter();
  const { id, tokenURI } = router.query;

  const fetchListingPrice = async () => {
    try {
      if (window.ethereum) {
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS;
        const contractABI = [
          {
            inputs: [],
            name: "getListingPrice",
            outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
            stateMutability: "view",
            type: "function",
          },
        ];
        const contract = new ethers.Contract(
          contractAddress,
          contractABI,
          provider
        );
        const price = await contract.getListingPrice();
        setListingPrice(ethers.utils.formatEther(price));
      }
    } catch (error) {
      console.log("Error fetching listing price:", error);
    }
  };

  const fetchNFT = async () => {
    if (!tokenURI) return;

    const { data } = await axios.get(tokenURI);
    setImage(data.image);
  };

  useEffect(() => {
    fetchNFT();
    fetchListingPrice();
  }, [tokenURI]);

  const resell = async () => {
    await createSale(tokenURI, price, true, id);
    router.push("/");
  };

  if (isLoadingNFT) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-4xl font-bold text-white mb-8 text-center">
        Resell NFT
      </h1>

      <div className="bg-gray-800 rounded-lg p-8 shadow-xl">
        {image && (
          <div className="mb-6">
            <label className="block text-white text-sm font-bold mb-2">
              NFT Preview
            </label>
            <div className="bg-gray-700 rounded-lg p-4">
              {image.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                <img src={image} alt="NFT" className="w-full rounded-lg" />
              ) : image.match(/\.(mp4|webm)$/i) ? (
                <video src={image} controls className="w-full rounded-lg" />
              ) : image.match(/\.(mp3|wav)$/i) ? (
                <audio src={image} controls className="w-full" />
              ) : (
                <img src={image} alt="NFT" className="w-full rounded-lg" />
              )}
            </div>
          </div>
        )}

        <div className="mb-6">
          <label className="block text-white text-sm font-bold mb-2">
            Price (ETH)
          </label>
          <input
            type="number"
            step="0.001"
            placeholder="Enter price in ETH"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Listing Fee Info */}
        <div className="mb-6 bg-blue-900/30 border border-blue-500/50 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">ℹ️</span>
            <div className="flex-1">
              <h4 className="text-white font-semibold mb-2">Relisting Fee</h4>
              <p className="text-gray-300 text-sm mb-3">
                A listing fee is required to relist your NFT on the marketplace.
              </p>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Listing Fee:</span>
                  <span className="text-yellow-400 font-bold">{listingPrice} ETH</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={resell}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-6 rounded-lg hover:from-purple-600 hover:to-pink-600 transition duration-300"
        >
          List NFT & Pay {listingPrice} ETH Fee
        </button>
      </div>
    </div>
  );
}
