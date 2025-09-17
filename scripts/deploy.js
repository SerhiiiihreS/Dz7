const { ethers } = require("hardhat")

async function deploy() {
    const Factory = await ethers.getContractFactory("Counter");
    const contract = await Factory.deploy();
    await contract.waitForDeployment();

    console.log("Counter deployed to:", await contract.getAddress());
}

deploy().catch((error) => {
    console.error(error);
    process.exitCode = -1;
});
