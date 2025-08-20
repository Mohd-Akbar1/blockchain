const {ethers} = require("ethers");

let infura_apiKey="9c7f0c9d422c41e888826dbfaf794977";
//let provider="https://mainnet.infura.io/v3/9c7f0c9d422c41e888826dbfaf794977"   

const provider=new ethers.JsonRpcProvider("https://eth-mainnet.g.alchemy.com/v2/IdVfnWCIt0VrtCu4whyGr" );


// getting block number
async function getBlockNumber(){
    const blockNumber=await provider.getBlockNumber();
    console.log(blockNumber);
}
// getBlockNumber();


// get balance
async function getBalance(){
    let address="0x742d35Cc6634C0532925a3b844Bc454e4438f44e";
    const balance=await provider.getBalance(address,"latest");
    console.log("balance-->",balance);

    console.log("balance :",ethers.formatEther(balance));
    
    console.log("balance in wei",ethers.parseEther(ethers.formatEther(balance)));
}
getBalance();