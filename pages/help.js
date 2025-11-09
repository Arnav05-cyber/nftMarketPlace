import { useState } from "react";
import Link from "next/link";

export default function HelpCenter() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          q: "How do I connect my wallet?",
          a: "Click the 'Connect Wallet' button in the navbar. You'll need MetaMask installed. If you don't have it, we'll guide you to download it. For local testing, make sure you're connected to the Localhost 8545 network (Chain ID: 31337)."
        },
        {
          q: "What is MetaMask?",
          a: "MetaMask is a cryptocurrency wallet that allows you to interact with blockchain applications. It's a browser extension that stores your digital assets and enables you to buy, sell, and trade NFTs securely."
        },
        {
          q: "Can I use NFTbazzar without a wallet?",
          a: "You can browse NFTs without a wallet, but to create, buy, or sell NFTs, you need to connect a MetaMask wallet. This is required for blockchain transactions."
        }
      ]
    },
    {
      category: "Creating NFTs",
      questions: [
        {
          q: "What file types can I upload?",
          a: "We support images (JPG, PNG, GIF, SVG), videos (MP4, WEBM), audio files (MP3, WAV, OGG), and 3D models (GLB, GLTF). Maximum file size is 100 MB."
        },
        {
          q: "What is the listing fee?",
          a: "There's a platform listing fee of 0.0015 ETH to create and list your NFT. This fee goes to the platform to maintain the marketplace. You'll receive the full sale price when your NFT sells."
        },
        {
          q: "How long does it take to create an NFT?",
          a: "Creating an NFT typically takes 1-2 minutes. The process includes uploading your file to IPFS, creating the metadata, and minting the NFT on the blockchain. You'll need to approve the transaction in MetaMask."
        },
        {
          q: "Can I edit my NFT after creating it?",
          a: "Once an NFT is minted on the blockchain, its metadata (name, description, image) cannot be changed. However, you can change the price by relisting it from your 'My NFTs' page."
        }
      ]
    },
    {
      category: "Buying & Selling",
      questions: [
        {
          q: "How do I buy an NFT?",
          a: "Browse the marketplace, click on an NFT you like, and click 'Place Bid' or 'Buy Now'. You'll need to approve the transaction in MetaMask and have enough ETH to cover the price plus gas fees."
        },
        {
          q: "How do I sell my NFT?",
          a: "Go to 'My NFTs', find the NFT you want to sell, and click 'Resell'. Set your desired price and pay the listing fee. Your NFT will then appear on the marketplace for others to buy."
        },
        {
          q: "What are gas fees?",
          a: "Gas fees are transaction fees paid to blockchain miners for processing your transaction. These fees vary based on network congestion. On the local test network, gas fees are minimal."
        },
        {
          q: "Can I cancel a listing?",
          a: "Once an NFT is listed, it remains on the marketplace until sold. However, you can buy it back yourself or wait for it to sell, then relist it at a different price."
        }
      ]
    },
    {
      category: "Account & Security",
      questions: [
        {
          q: "How do I create an account?",
          a: "Click 'Sign Up' on the homepage. You can register with email and password, or connect directly with your MetaMask wallet. Both methods are secure and give you full access to the marketplace."
        },
        {
          q: "Is my wallet safe?",
          a: "Your wallet is controlled by you through MetaMask. We never have access to your private keys or funds. Always keep your seed phrase secure and never share it with anyone."
        },
        {
          q: "What if I lose access to my wallet?",
          a: "If you lose access to your MetaMask wallet, you'll need your seed phrase to recover it. We cannot recover your wallet for you. Always backup your seed phrase in a secure location."
        },
        {
          q: "Can I use multiple wallets?",
          a: "Yes! You can connect different wallets by disconnecting your current wallet (click your profile → Disconnect Wallet) and connecting a new one."
        }
      ]
    },
    {
      category: "Troubleshooting",
      questions: [
        {
          q: "My transaction failed. What should I do?",
          a: "Common reasons: insufficient ETH for gas fees, wrong network selected, or transaction rejected in MetaMask. Check your ETH balance, ensure you're on the correct network (Localhost 8545 for testing), and try again."
        },
        {
          q: "I can't see my NFT after creating it",
          a: "Wait a few moments and refresh the page. If it still doesn't appear, check 'My NFTs' page. The NFT might take a minute to appear due to blockchain confirmation times."
        },
        {
          q: "Images are not loading",
          a: "This could be due to IPFS gateway delays. Wait a few moments and refresh. If using local images, ensure the development server is running at http://localhost:3000."
        },
        {
          q: "MetaMask is not connecting",
          a: "Make sure MetaMask is installed and unlocked. Check that you're on the correct network (Localhost 8545 for local testing). Try refreshing the page or restarting your browser."
        }
      ]
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4">Help Center</h1>
        <p className="text-gray-300 text-lg">
          Find answers to common questions about NFTbazzar
        </p>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Link href="/create-nft">
          <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl p-6 cursor-pointer hover:scale-105 transition">
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="text-white font-bold text-xl mb-2">Create NFT</h3>
            <p className="text-gray-200 text-sm">Start creating your first NFT</p>
          </div>
        </Link>
        <Link href="/">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 cursor-pointer hover:scale-105 transition">
            <div className="text-4xl mb-3">🛒</div>
            <h3 className="text-white font-bold text-xl mb-2">Browse NFTs</h3>
            <p className="text-gray-200 text-sm">Explore the marketplace</p>
          </div>
        </Link>
        <Link href="/my-nfts">
          <div className="bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl p-6 cursor-pointer hover:scale-105 transition">
            <div className="text-4xl mb-3">💼</div>
            <h3 className="text-white font-bold text-xl mb-2">My NFTs</h3>
            <p className="text-gray-200 text-sm">View your collection</p>
          </div>
        </Link>
      </div>

      {/* FAQ Sections */}
      <div className="space-y-8">
        {faqs.map((category, categoryIndex) => (
          <div key={categoryIndex}>
            <h2 className="text-3xl font-bold text-yellow-400 mb-6">
              {category.category}
            </h2>
            <div className="space-y-4">
              {category.questions.map((faq, faqIndex) => {
                const globalIndex = `${categoryIndex}-${faqIndex}`;
                const isOpen = openFAQ === globalIndex;
                
                return (
                  <div
                    key={faqIndex}
                    className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFAQ(globalIndex)}
                      className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-700/30 transition"
                    >
                      <span className="text-white font-semibold text-left">
                        {faq.q}
                      </span>
                      <span className="text-2xl text-blue-400">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 py-4 bg-gray-900/50 border-t border-gray-700">
                        <p className="text-gray-300 leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="mt-16 bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-500/30 rounded-2xl p-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Still need help?
        </h2>
        <p className="text-gray-300 mb-6">
          Can't find the answer you're looking for? We're here to help!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://discord.gg/nftbazzar"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Join Discord
          </a>
          <a
            href="https://twitter.com/nftbazzar"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Follow on Twitter
          </a>
        </div>
      </div>
    </div>
  );
}
