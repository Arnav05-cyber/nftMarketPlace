# NFT Marketplace - Complete Setup Guide

## 🚀 Quick Start

### Step 1: Install Frontend Dependencies

```bash
npm install
```

### Step 2: Get Pinata API Keys

1. Go to [https://pinata.cloud](https://pinata.cloud)
2. Sign up for a free account
3. Navigate to "API Keys" in the dashboard
4. Click "New Key"
5. Give it admin permissions
6. Copy the API Key and API Secret

### Step 3: Create Environment File

Create a file named `.env.local` in the root directory:

```env
NEXT_PUBLIC_PINATA_API_KEY=your_api_key_here
NEXT_PUBLIC_PINATA_SECRET_KEY=your_secret_key_here
NEXT_PUBLIC_CONTRACT_ADDRESS=will_add_after_deployment
```

### Step 4: Deploy Smart Contract

#### Option A: Deploy to Local Hardhat Network

1. Start local blockchain:
```bash
npx hardhat node
```

2. In a new terminal, deploy contract:
```bash
npx hardhat run scripts/deploy.js --network localhost
```

3. Copy the deployed contract address and add it to `.env.local`

4. Import one of the test accounts into MetaMask:
   - Network: Localhost 8545
   - Chain ID: 31337
   - Copy a private key from the hardhat node output

#### Option B: Deploy to Testnet (Sepolia)

1. Get test ETH from [Sepolia Faucet](https://sepoliafaucet.com/)

2. Update `hardhat.config.js`:
```javascript
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      url: "https://eth-sepolia.g.alchemy.com/v2/YOUR-API-KEY",
      accounts: ["YOUR-PRIVATE-KEY"]
    }
  }
};
```

3. Deploy:
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

4. Copy the contract address to `.env.local`

### Step 5: Run the Frontend

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📋 Features

### ✅ What Works

- **Create NFTs**: Upload images, videos, audio files, or 3D models
- **Buy NFTs**: Purchase NFTs listed on the marketplace
- **View NFTs**: See all available NFTs on the marketplace
- **My NFTs**: View NFTs you own
- **Listed NFTs**: View NFTs you've listed for sale
- **Resell**: List your owned NFTs for resale
- **Wallet Integration**: Connect with MetaMask

### 🎨 Supported File Types

- Images: `.jpg`, `.jpeg`, `.png`, `.gif`
- Videos: `.mp4`, `.webm`
- Audio: `.mp3`, `.wav`
- 3D Models: `.glb`, `.gltf`

## 🔧 Configuration

### MetaMask Setup

1. Install [MetaMask](https://metamask.io/)
2. Create or import a wallet
3. Add network (if using testnet or localhost)
4. Get test ETH from faucet

### Network Configuration

For localhost:
- RPC URL: `http://127.0.0.1:8545`
- Chain ID: `31337`
- Currency: `ETH`

For Sepolia testnet:
- RPC URL: `https://sepolia.infura.io/v3/YOUR-KEY`
- Chain ID: `11155111`
- Currency: `SepoliaETH`

## 📁 Project Structure

```
nftMarketplace/
├── contracts/              # Smart contracts
│   └── NFTMarketplace.sol
├── scripts/               # Deployment scripts
│   └── deploy.js
├── components/            # React components
│   ├── Navbar.js
│   ├── Footer.js
│   ├── NFTCard.js
│   └── Loader.js
├── context/              # React context
│   └── NFTMarketplaceContext.js
├── pages/                # Next.js pages
│   ├── index.js         # Home page
│   ├── create-nft.js    # Create NFT
│   ├── my-nfts.js       # User's NFTs
│   ├── listed-nfts.js   # Listed NFTs
│   └── resell-nft.js    # Resell page
├── styles/              # CSS styles
│   └── globals.css
├── hardhat.config.js    # Hardhat configuration
├── package.json         # Dependencies
└── .env.local          # Environment variables
```

## 🎯 Usage Guide

### Creating an NFT

1. Click "Create" in the navbar
2. Upload your file (image, video, audio, or 3D model)
3. Enter NFT name
4. Enter description
5. Set price in ETH
6. Click "Create NFT"
7. Approve transaction in MetaMask
8. Wait for confirmation

### Buying an NFT

1. Browse NFTs on home page
2. Click "Buy Now" on desired NFT
3. Approve transaction in MetaMask
4. NFT will appear in "My NFTs"

### Reselling an NFT

1. Go to "My NFTs"
2. Click "Resell" on NFT you own
3. Set new price
4. Approve transaction
5. NFT will appear in "Listed NFTs"

## 🐛 Troubleshooting

### "Please install MetaMask"
- Install MetaMask browser extension
- Refresh the page

### "Transaction Failed"
- Check you have enough ETH for gas
- Verify you're on correct network
- Check contract address in `.env.local`

### "Images not loading"
- Verify Pinata API keys
- Check internet connection
- Wait for IPFS propagation (can take 1-2 minutes)

### "Contract not deployed"
- Run deployment script
- Copy contract address to `.env.local`
- Restart dev server

## 💡 Tips

1. **Gas Fees**: Always keep extra ETH for gas fees
2. **IPFS**: Files uploaded to IPFS are permanent
3. **Testing**: Use testnet before mainnet
4. **Pricing**: Set reasonable prices for your NFTs
5. **Metadata**: Write clear descriptions for better sales

## 🔐 Security Notes

- Never share your private keys
- Never commit `.env.local` to git
- Use testnet for development
- Audit contracts before mainnet deployment

## 📞 Support

If you encounter issues:
1. Check this guide
2. Review error messages
3. Check MetaMask console
4. Verify all environment variables

## 🎉 You're Ready!

Your NFT marketplace is now set up and ready to use. Start creating and trading NFTs!
