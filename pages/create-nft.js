import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { ethers } from "ethers";
import { useNFTMarketplace } from "../context/NFTMarketplaceContext";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../hooks/useNotification";
import { Loader } from "../components";
import Notification from "../components/Notification";

export default function CreateNFT() {
  const { uploadToIPFS, createNFT, isLoadingNFT, currentAccount } = useNFTMarketplace();
  const { isAuthenticated } = useAuth();
  const { notification, showNotification, hideNotification } = useNotification();
  const [fileUrl, setFileUrl] = useState(null);
  const [listingPrice, setListingPrice] = useState("0.0015");
  const [formInput, setFormInput] = useState({
    price: "",
    name: "",
    description: "",
    website: "",
    royalties: "",
    category: "",
  });
  const router = useRouter();

  useEffect(() => {
    if (!currentAccount && !isAuthenticated) {
      router.push("/login");
    }
  }, [currentAccount, isAuthenticated]);

  useEffect(() => {
    fetchListingPrice();
  }, []);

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

  const onChangeFile = async (e) => {
    const file = e.target.files[0];
    if (file && file.size > 100 * 1024 * 1024) {
      showNotification("File size must be less than 100MB", "error");
      return;
    }
    try {
      const url = await uploadToIPFS(file);
      setFileUrl(url);
    } catch (error) {
      console.log("Error uploading file", error);
      showNotification("Error uploading file", "error");
    }
  };

  const createMarket = async () => {
    if (!currentAccount) {
      showNotification("Please connect your wallet first", "warning");
      setTimeout(() => router.push("/login"), 2000);
      return;
    }

    const { name, description, price } = formInput;
    if (!name || !description || !price || !fileUrl) {
      showNotification("Please fill all required fields", "warning");
      return;
    }

    try {
      await createNFT(name, price, fileUrl, description, router);
      showNotification("NFT created successfully!", "success");
    } catch (error) {
      showNotification(error.message || "Failed to create NFT", "error");
    }
  };

  if (isLoadingNFT) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={hideNotification}
        />
      )}

      <h1 className="text-5xl font-bold text-yellow-400 mb-2 text-center">
        Image, Video, Audio, or 3D Model
      </h1>
      <p className="text-gray-400 text-center mb-12">
        File types supported: JPG, PNG, GIF, SVG, MP4, WEBM, MP3, WAV, OGG, GLB, GLTF. Max size: 100 MB
      </p>

      {/* Wallet Connection Warning */}
      {isAuthenticated && !currentAccount && (
        <div className="mb-8 bg-yellow-900/30 border-2 border-yellow-500/50 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <span className="text-3xl">⚠️</span>
            <div className="flex-1">
              <h4 className="text-white font-bold text-lg mb-2">Wallet Required</h4>
              <p className="text-gray-300 mb-4">
                To create and mint NFTs, you need to connect your MetaMask wallet for blockchain transactions.
              </p>
              <button
                onClick={async () => {
                  try {
                    await window.ethereum.request({ method: "eth_requestAccounts" });
                    window.location.reload();
                  } catch (error) {
                    showNotification("Failed to connect wallet", "error");
                  }
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                🦊 Connect MetaMask
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Upload Area */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800/50 border-4 border-dashed border-yellow-500/30 rounded-2xl p-8 text-center hover:border-yellow-500/60 transition">
            <input
              type="file"
              id="file-upload"
              accept="image/*,video/*,audio/*,.glb,.gltf"
              onChange={onChangeFile}
              className="hidden"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              {fileUrl ? (
                <div className="space-y-4">
                  {fileUrl.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                    <img src={fileUrl} alt="Preview" className="w-full rounded-lg" />
                  ) : fileUrl.match(/\.(mp4|webm)$/i) ? (
                    <video src={fileUrl} controls className="w-full rounded-lg" />
                  ) : fileUrl.match(/\.(mp3|wav)$/i) ? (
                    <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-8">
                      <span className="text-6xl">🎵</span>
                      <audio src={fileUrl} controls className="w-full mt-4" />
                    </div>
                  ) : (
                    <div className="bg-gray-700 rounded-lg p-8">
                      <span className="text-6xl">📄</span>
                      <p className="text-white mt-4">File uploaded</p>
                    </div>
                  )}
                  <p className="text-yellow-400 text-sm">Click to change file</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-24 h-24 mx-auto bg-gray-700 rounded-2xl flex items-center justify-center">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-yellow-400 font-semibold">JPG, PNG, WEBM, MAX 100MB</p>
                  <p className="text-gray-400 text-sm">Drag & drop file</p>
                  <p className="text-gray-400 text-sm">or Browse media on your device</p>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Right Column - Form Fields */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gray-800/50 border-2 border-yellow-500/30 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* NFT Name */}
              <div>
                <label className="block text-yellow-400 font-bold mb-2">
                  NFT Name: <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formInput.name}
                  onChange={(e) => setFormInput({ ...formInput, name: e.target.value })}
                  placeholder="Enter NFT name"
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-yellow-500"
                />
              </div>

              {/* Website */}
              <div>
                <label className="block text-yellow-400 font-bold mb-2">
                  Website:
                </label>
                <input
                  type="url"
                  value={formInput.website}
                  onChange={(e) => setFormInput({ ...formInput, website: e.target.value })}
                  placeholder="https://yourwebsite.com"
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-yellow-500"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-yellow-400 font-bold mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formInput.description}
                  onChange={(e) => setFormInput({ ...formInput, description: e.target.value })}
                  placeholder="Describe your NFT"
                  rows="4"
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-yellow-500"
                />
              </div>

              {/* Royalties */}
              <div>
                <label className="block text-yellow-400 font-bold mb-2">
                  Royalties:
                </label>
                <input
                  type="number"
                  value={formInput.royalties}
                  onChange={(e) => setFormInput({ ...formInput, royalties: e.target.value })}
                  placeholder="10%"
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-yellow-500"
                />
              </div>

              {/* File Size (Display only) */}
              <div>
                <label className="block text-yellow-400 font-bold mb-2">
                  FileSize:
                </label>
                <input
                  type="text"
                  value={fileUrl ? "File uploaded" : "No file"}
                  disabled
                  className="w-full px-4 py-3 bg-gray-900 text-gray-500 rounded-lg border border-gray-700"
                />
              </div>

              {/* Properties */}
              <div>
                <label className="block text-yellow-400 font-bold mb-2">
                  Properties:
                </label>
                <input
                  type="text"
                  placeholder="e.g., Rare, Limited Edition"
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-yellow-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-yellow-400 font-bold mb-2">
                  Category:
                </label>
                <select
                  value={formInput.category}
                  onChange={(e) => setFormInput({ ...formInput, category: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-yellow-500"
                >
                  <option value="">Select category</option>
                  <option value="art">Art</option>
                  <option value="music">Music</option>
                  <option value="gaming">Gaming</option>
                  <option value="photography">Photography</option>
                  <option value="sports">Sports</option>
                </select>
              </div>

              {/* Price */}
              <div className="md:col-span-2">
                <label className="block text-yellow-400 font-bold mb-2">
                  Price (ETH) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="0.001"
                  value={formInput.price}
                  onChange={(e) => setFormInput({ ...formInput, price: e.target.value })}
                  placeholder="0.1"
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-yellow-500"
                />
              </div>
            </div>

            {/* Listing Fee Info */}
            <div className="mt-6 bg-blue-900/30 border border-blue-500/50 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Platform Listing Fee:</span>
                <span className="text-yellow-400 font-bold">{listingPrice} ETH</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-white font-semibold">Total Cost:</span>
                <span className="text-green-400 font-bold text-lg">
                  {(parseFloat(listingPrice) + parseFloat(formInput.price || 0)).toFixed(4)} ETH
                </span>
              </div>
            </div>

            {/* Create Button */}
            <button
              onClick={createMarket}
              className="w-full mt-6 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold py-4 px-6 rounded-xl text-lg transition duration-300"
            >
              Create NFT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
