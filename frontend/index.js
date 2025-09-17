const web3 = new Web3(window.ethereum);

const contractAddress = "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9"; 

const contractAbi = [
     {
      "inputs": [],
      "name": "Count",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_count",
          "type": "uint256"
        }
      ],
      "name": "setCount",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ]

const contract = new web3.eth.Contract(contractAbi, contractAddress);

  document.addEventListener("DOMContentLoaded", async () => {
    const connectButton = document.getElementById("connectButton");
    connectButton.addEventListener("click", connectWallet);
  });

async function getAccounts() {
    const accounts = await window.ethereum.request({ 
      "method": "eth_requestAccounts",
      "params": []
     }).catch((err) => {
        if (err.code === 4001) {
            console.log("User rejected the request.");
        }
        else {
            console.error(err);
        }
    });
    return accounts;
}

function drawAccountInfo(account) {
    const accountInfoLabel = document.getElementById("accountInfoLabel");
    accountInfoLabel.textContent = `Connected account: ${account}`;
    accountInfoLabel.style.color = "green";
}

async function connectWallet() {
    if (window.ethereum ) {
        const accounts = await getAccounts();
        console.log(accounts);
        drawAccountInfo(accounts[0]);

        const contractCount = await contract.methods.getCount().call();
        console.log("Contract count value: ", contractCount);
        alert("Contract count value: " + contractCount);

        await contract.methods.setCount(100).send({from: accounts[0]})

        alert("New contract count value: " + await contract.methods.getCount().call());

    }

    else {
        console.log("Please install MetaMask!");
    }
}  