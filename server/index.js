// --- Step 1: Import the necessary libraries ---
const express = require('express');
const { ethers } = require('ethers');
const app = express();
const port = 3000;

app.use(express.json());

// --- Step 2: Define your API Endpoint ---
app.get('/KosumoApiTest', async (req, res) => {
    console.log('API endpoint /KosumoApiTestUSDC was hit.');

    try {
        // --- Step 3: Connect to the Smart Contract ---
        // We are using the Polygon network.
        const provider = new ethers.JsonRpcProvider('https://polygon-rpc.com/');

        // Define the address of the USDT smart contract on Polygon.
        // This contract address has been verified.
        const contractAddress = '0xc2132D05D31c914a87C6611C10748AEb04B58e8F'; // USDT contract address on Polygon
        const contractAbi = [
            // Simplified ABI
            "function name() view returns (string)",
            "function symbol() view returns (string)",
            "function totalSupply() view returns (uint256)",
            "function decimals() view returns (uint8)"
        ];

        // Create a contract instance.
        const contract = new ethers.Contract(contractAddress, contractAbi, provider);

        // --- Step 4: Fetch Information from the Smart Contract ---
        // Call the 'read' functions on the contract.
        const name = await contract.name();
        const symbol = await contract.symbol();
        const totalSupply = await contract.totalSupply();
        const decimals = await contract.decimals();

        // Format the totalSupply to be more readable.
        const formattedTotalSupply = ethers.formatUnits(totalSupply, decimals);

        // --- Step 5: Log the Results to the Console ---
        console.log('Fetched Smart Contract Data (USDT):');
        console.log(`Name: ${name}`);
        console.log(`Symbol: ${symbol}`);
        console.log(`Total Supply: ${formattedTotalSupply}`);

        // Send the results back as a JSON response.
        res.status(200).json({
            status: 'success',
            message: 'Successfully fetched data from USDT smart contract.',
            data: {
                name,
                symbol,
                totalSupply: formattedTotalSupply
            }
        });

    } catch (error) {
        console.error('Error fetching USDT smart contract data:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch data from USDT smart contract.',
            error: error.message
        });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
