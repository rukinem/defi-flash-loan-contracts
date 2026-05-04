const { ethers } = require("hardhat");
async function main() {
  const C = await ethers.getContractFactory("DefiFlashLoanContracts");
  const c = await C.deploy();
  await c.waitForDeployment();
  console.log("DefiFlashLoanContracts deployed to:", await c.getAddress());
}
main().catch(e => { console.error(e); process.exitCode = 1; });
