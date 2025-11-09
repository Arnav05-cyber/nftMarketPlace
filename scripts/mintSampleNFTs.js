const hre = require("hardhat");
const { ethers } = require("hardhat");

async function main() {
    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    const NFTMarketplace = await ethers.getContractFactory("NFTMarketplace");
    const marketplace = await NFTMarketplace.attach(contractAddress);

    const listingPrice = await marketplace.getListingPrice();
    console.log("Listing Price:", ethers.utils.formatEther(listingPrice), "ETH");

    // Sample NFT metadata URIs (using local files)
    const sampleNFTs = [
        {
            name: "Cosmic Dreams #1",
            description: "A stunning NFT artwork featuring cosmic elements and vibrant colors",
            image: "http://localhost:3000/nft-image-1.png",
            price: "0.1"
        },
        {
            name: "Digital Masterpiece #2",
            description: "Unique digital art with intricate patterns and bold design",
            image: "http://localhost:3000/nft-image-2.png",
            price: "0.25"
        },
        {
            name: "Abstract Vision #3",
            description: "Modern abstract NFT with mesmerizing visual effects",
            image: "http://localhost:3000/nft-image-3.png",
            price: "0.15"
        },
        {
            name: "Epic Hero NFT",
            description: "Legendary hero character ready for the metaverse",
            image: "http://localhost:3000/hero.png",
            price: "0.3"
        },
        {
            name: "Warzone Audio NFT",
            description: "Exclusive audio NFT with epic gaming soundtrack",
            image: "http://localhost:3000/warzone.mp3",
            price: "0.2"
        }
    ];

    console.log("\nMinting sample NFTs...\n");

    for (let i = 0; i < sampleNFTs.length; i++) {
        const nft = sampleNFTs[i];

        // Create metadata JSON
        const metadata = {
            name: nft.name,
            description: nft.description,
            image: nft.image
        };

        // For demo purposes, we'll use a simple IPFS hash
        // In production, you'd upload this metadata to IPFS
        const tokenURI = `data:application/json;base64,${Buffer.from(JSON.stringify(metadata)).toString('base64')}`;

        const price = ethers.utils.parseEther(nft.price);

        try {
            console.log(`Minting: ${nft.name}`);
            const transaction = await marketplace.createToken(tokenURI, price, {
                value: listingPrice
            });

            await transaction.wait();
            console.log(`✓ Minted ${nft.name} for ${nft.price} ETH`);
            console.log(`  Token URI: ${tokenURI.substring(0, 50)}...`);
            console.log("");
        } catch (error) {
            console.log(`✗ Failed to mint ${nft.name}:`, error.message);
        }
    }

    console.log("\n✅ Sample NFTs minted successfully!");
    console.log("\nYou can now view them at http://localhost:3000");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
