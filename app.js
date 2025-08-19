const ethers=require("ethers");

// wallet creations (Random Wallet)
// const wallet =ethers.Wallet.createRandom();
// console.log(wallet);
// console.log("privateKey",wallet.privateKey);
// console.log("publicKey", wallet.publicKey);
// console.log("address", wallet.address);

// wallet  from private key

// const privateWallet=new ethers.Wallet("0xc0eaeead273bf99f5474437846f9c53bc101a13ab31fff8ad3bbd3d71b6121c8");
// console.log(privateWallet.address);



(async () => {
  const rpcUrl = "https://testnet-rpc.monad.xyz";
  const chainId = 10143;

  const provider = new ethers.JsonRpcProvider(rpcUrl, chainId);

//   const wallet = ethers.Wallet.createRandom();
//   console.log("Address:", wallet.address);
//   console.log("Private Key (keep it safe!):", wallet.privateKey);

  const connectedWallet = new ethers.Wallet("0xc0eaeead273bf99f5474437846f9c53bc101a13ab31fff8ad3bbd3d71b6121c8", provider);

  console.log("Address:", connectedWallet.address);

  const balance = await provider.getBalance(connectedWallet.address);
  console.log("Balance:", ethers.formatEther(balance), "MON");


})();
