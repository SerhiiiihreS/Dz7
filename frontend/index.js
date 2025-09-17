const web3 = new Web3(window.ethereum);

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 

const contractAbi = [
     {
      "inputs": [],
      "name": "CountDecrement",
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
      "name": "CountIncrement",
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

    document.addEventListener("DOMContentLoaded", async () => {
    const incrementButton = document.getElementById("incrementButton");
    incrementButton.addEventListener("click", incrementCount);
  });

    document.addEventListener("DOMContentLoaded", async () => {
    const decrementButton = document.getElementById("decrementButton");
    decrementButton.addEventListener("click", decrementCount);  
  });

  document.addEventListener("DOMContentLoaded", async () => { 
    const setCountButton = document.getElementById("setCountButton");
    setCountButton.addEventListener("click", setCount);  
  });


  async function incrementCount() {
    if (window.ethereum ) {
        const accounts = await getAccounts();
        console.log(accounts);
        drawAccountInfo(accounts[0]);
        await contract.methods.CountIncrement().send({from: accounts[0]})
        alert("New contract count value: " + await contract.methods.getCount().call());
    }
    else {
        console.log("Please install MetaMask!");
    }
  }
  async function decrementCount() {
    if (window.ethereum ) {
        const accounts = await getAccounts(); 
        console.log(accounts);
        drawAccountInfo(accounts[0]);
        await contract.methods.CountDecrement().send({from: accounts[0]})
        alert("New contract count value: " + await contract.methods.getCount().call());
    }
    else {
        console.log("Please install MetaMask!");
    }
  } 
  async function setCount() {
    if (window.ethereum ) {
        const accounts = await getAccounts();
        console.log(accounts);
        drawAccountInfo(accounts[0]);
        const countValue = document.getElementById("countInput").value;
        await contract.methods.setCount(countValue).send({from: accounts[0]})
        alert("New contract count value: " + await contract.methods.getCount().call());
    }
    else {
        console.log("Please install MetaMask!");
    }
  }
  async function getCount() {
    if (window.ethereum ) {
        const accounts = await getAccounts();
        console.log(accounts);
               drawAccountInfo(accounts[0]);
        alert("Contract count value: " + await contract.methods.getCount().call());
    }
    else {
        console.log("Please install MetaMask!");
    }
}   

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

function CountResult(count) {
    const countResultLabel = document.getElementById("CountResult");
    countResultLabel.textContent = `Count: ${count}`;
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