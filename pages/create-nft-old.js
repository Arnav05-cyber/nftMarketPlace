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
    try {
      const url = await uploadToIPFS(file);
      setFileUrl(url);
    } catch (error) {
      console.log("Error uploading file", error);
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
      showNotification("Please fill all fields", "warning");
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
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={hideNotification}
        />
      )}

      <h1 className="text-4xl font-bold text-white mb-8 text-center">
        Create New NFT
      </h1>

      {/* Wallet Connection Warning for Email Users */}
      {isAuthenticated && !currentAccount && (
        <div className="mb-6 bg-yellow-900/30 border border-yellow-500/50 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div className="flex-1">
              <h4 className="text-white font-semibold mb-2">Wallet Required</h4>
              <p className="text-gray-300 text-sm mb-3">
                To create and mint NFTs, you need to connect your MetaMask wallet.
                This is required for blockchain transactions.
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
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition"
              >
                🦊 Connect MetaMask
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-800 rounded-lg p-8 shadow-xl">
        <div className="mb-6">
          <label className="block text-white text-sm font-bold mb-2">
            Upload File (Image, Video, Audio, or 3D Model)
          </label>
          <input
            type="file"
            accept="image/*,video/*,audio/*,.glb,.gltf"
            onChange={onChangeFile}
            className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {fileUrl && (
          <div className="mb-6">
            <label className="block text-white text-sm font-bold mb-2">
              Preview
            </label>
            <div className="bg-gray-700 rounded-lg p-4">
              {fileUrl.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                <img src={fileUrl} alt="NFT" className="w-full rounded-lg" />
              ) : fileUrl.match(/\.(mp4|webm)$/i) ? (
                <video src={fileUrl} controls className="w-full rounded-lg" />
              ) : fileUrl.match(/\.(mp3|wav)$/i) ? (
                <audio src={fileUrl} controls className="w-full" />
              ) : (
                <p className="text-gray-400">File uploaded successfully</p>
              )}
            </div>
          </div>
        )}

        <div className="mb-6">
          <label className="block text-white text-sm font-bold mb-2">
            NFT Name
          </label>
          <input
            type="text"
            placeholder="Enter NFT name"
            onChange={(e) =>
              setFormInput({ ...formInput, name: e.target.value })
            }
            className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-white text-sm font-bold mb-2">
            Description
          </label>
          <textarea
            placeholder="Enter NFT description"
            rows="4"
            onChange={(e) =>
              setFormInput({ ...formInput, description: e.target.value })
            }
            className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-white text-sm font-bold mb-2">
            Price (ETH)
          </label>
          <input
            type="number"
            step="0.001"
            placeholder="Enter price in ETH"
            onChange={(e) =>
              setFormInput({ ...formInput, price: e.target.value })
            }
            className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Listing Fee Info */}
        <div className="mb-6 bg-blue-900/30 border border-blue-500/50 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">ℹ️</span>
            <div className="flex-1">
              <h4 className="text-white font-semibold mb-2">Platform Listing Fee</h4>
              <p className="text-gray-300 text-sm mb-3">
                A one-time listing fee is required to create and list your NFT on the marketplace.
              </p>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400 text-sm">Listing Fee:</span>
                  <span className="text-green-400 font-bold">{listingPrice} ETH</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Your NFT Price:</span>
                  <span className="text-white font-bold">
                    {formInput.price || "0"} ETH
                  </span>
                </div>
                <div className="border-t border-gray-700 mt-2 pt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-semibold">Total Cost:</span>
                    <span className="text-yellow-400 font-bold text-lg">
                      {(parseFloat(listingPrice) + parseFloat(formInput.price || 0)).toFixed(4)} ETH
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-xs mt-2">
                💡 The listing fee goes to the platform. You'll receive the full NFT price when it sells.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={createMarket}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-6 rounded-lg hover:from-purple-600 hover:to-pink-600 transition duration-300"
        >
          Create NFT & Pay {listingPrice} ETH Fee
        </button>
      </div>
    </div>
  );
}
