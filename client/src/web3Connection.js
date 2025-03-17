import Web3 from 'web3';

const web3Connection = async () => {
  if (window.ethereum) {
    try{
    const web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    return web3;}
    catch(error){
      alert("action performs failed")
    }
  } else {
    console.error('MetaMask not detected');
    return null;
  }
};

export default web3Connection;
