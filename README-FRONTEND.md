# NFT Marketplace Frontend

A full-featured NFT marketplace built with Next.js, supporting images, videos, audio, and 3D models.

## Features

- 🎨 Create and mint NFTs (images, videos, audio, 3D models)
- 🛒 Buy and sell NFTs
- 💼 View your owned NFTs
- 📋 View your listed NFTs
- 🔄 Resell NFTs
- 🔗 MetaMask wallet integration
- 📱 Fully responsive design

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_PINATA_API_KEY=your_pinata_api_key
NEXT_PUBLIC_PINATA_SECRET_KEY=your_pinata_secret_key
NEXT_PUBLIC_CONTRACT_ADDRESS=your_deployed_contract_address
```

#### Get Pinata API Keys:
1. Go to [Pinata.cloud](https://pinata.cloud)
2. Sign up for a free account
3. Go to API Keys section
4. Create a new API key
5. Copy the API Key and Secret Key

#### Deploy Smart Contract:
1. Update `hardhat.config.js` with your network settings
2. Deploy the contract:
   ```bash
   npx hardhat run scripts/deploy.js --network <your-network>
   ```
3. Copy the deployed contract address to `.env.local`

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── components/          # React components
│   ├── Navbar.js       # Navigation bar
│   ├── Footer.js       # Footer component
│   ├── NFTCard.js      # NFT display card
│   ├── Loader.js       # Loading spinner
│   └── index.js        # Component exports
├── context/            # React context
│   └── NFTMarketplaceContext.js  # Blockchain interaction logic
├── pages/              # Next.js pages
│   ├── index.js        # Home/Explore page
│   ├── create-nft.js   # Create NFT page
│   ├── my-nfts.js      # User's NFTs page
│   ├── listed-nfts.js  # User's listed NFTs
│   ├── resell-nft.js   # Resell NFT page
│   └── _app.js         # App wrapper
├── styles/             # CSS styles
│   └── globals.css     # Global styles
└── public/             # Static files

```

## Supported File Types

- **Images**: JPG, JPEG, PNG, GIF
- **Videos**: MP4, WEBM
- **Audio**: MP3, WAV
- **3D Models**: GLB, GLTF

## Technologies Used

- **Next.js** - React framework
- **Ethers.js** - Ethereum library
- **Tailwind CSS** - Styling
- **Pinata** - IPFS file storage
- **MetaMask** - Wallet connection

## Usage

### Connect Wallet
Click "Connect Wallet" in the navbar to connect your MetaMask wallet.

### Create NFT
1. Go to "Create" page
2. Upload your file (image, video, audio, or 3D model)
3. Fill in name, description, and price
4. Click "Create NFT"
5. Approve the transaction in MetaMask

### Buy NFT
1. Browse NFTs on the home page
2. Click "Buy Now" on any NFT
3. Approve the transaction in MetaMask

### Resell NFT
1. Go to "My NFTs" page
2. Click "Resell" on any NFT you own
3. Set a new price
4. Approve the transaction in MetaMask

## Troubleshooting

### MetaMask Not Detected
- Make sure MetaMask extension is installed
- Refresh the page after installing MetaMask

### Transaction Failed
- Check you have enough ETH for gas fees
- Make sure you're on the correct network
- Check the contract address is correct

### Images Not Loading
- Verify Pinata API keys are correct
- Check IPFS gateway is accessible
- Wait a few moments for IPFS propagation

## License

MIT
