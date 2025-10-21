import { ethers } from "hardhat";

async function main() {
  const contractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"; // your deployed address
  const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
  const s = await SimpleStorage.attach(contractAddress);

  console.log("Current value:", (await s.get()).toString());

  const tx = await s.set(888);
  await tx.wait();

  console.log("New value:", (await s.get()).toString());
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
