export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
              NFT Marketplace
            </h3>
            <p className="text-gray-400">
              The world's first and largest digital marketplace for crypto
              collectibles and non-fungible tokens (NFTs).
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Marketplace</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-white transition">
                  Explore
                </a>
              </li>
              <li>
                <a
                  href="/create-nft"
                  className="text-gray-400 hover:text-white transition"
                >
                  Create
                </a>
              </li>
              <li>
                <a
                  href="/my-nfts"
                  className="text-gray-400 hover:text-white transition"
                >
                  My NFTs
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 NFT Marketplace. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
