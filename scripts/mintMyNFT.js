const hre = require("hardhat");
const { ethers } = require("hardhat");

async function main() {
    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    const NFTMarketplace = await ethers.getContractFactory("NFTMarketplace");
    const marketplace = await NFTMarketplace.attach(contractAddress);

    const listingPrice = await marketplace.getListingPrice();
    console.log("Listing Price:", ethers.utils.formatEther(listingPrice), "ETH");

    // Your custom NFT
    const myNFT = {
        name: "My First NFT",
        description: "This is my awesome first NFT created on NFTbazzar!",
        image: "http://localhost:3000/hero.png",
        price: "0.05"
    };

    console.log("\n🎨 Creating your NFT...\n");

    // Create metadata JSON
    const metadata = {
        name: myNFT.name,
        description: myNFT.description,
        image: myNFT.image
    };

    const tokenURI = `data:application/json;base64,${Buffer.from(JSON.stringify(metadata)).toString('base64')}`;
    const price = ethers.utils.parseEther(myNFT.price);

    try {
        console.log(`Creating: ${myNFT.name}`);
        console.log(`Price: ${myNFT.price} ETH`);
        console.log(`Description: ${myNFT.description}`);

        const transaction = await marketplace.createToken(tokenURI, price, {
            value: listingPrice
        });

        await transaction.wait();

        console.log(`\n✅ SUCCESS! Your NFT has been created!`);
        console.log(`\n📝 Details:`);
        console.log(`   Name: ${myNFT.name}`);
        console.log(`   Price: ${myNFT.price} ETH`);
        console.log(`   Listing Fee Paid: ${ethers.utils.formatEther(listingPrice)} ETH`);
        console.log(`\n🌐 View it at: http://localhost:3000`);
        console.log(`\n💡 You can now:`);
        console.log(`   - See it on the homepage`);
        console.log(`   - View it in "My NFTs"`);
        console.log(`   - See it in "Listed NFTs"`);
        console.log(`   - Buy it with another account`);

    } catch (error) {
        console.log(`\n❌ Failed to create NFT:`, error.message);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
