/*require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  defaultNetwork: "localhost",
  networks: {
    localhost: {
      url: process.env.RPC_URL,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
  solidity: {
    version: "0.8.20",
  },
};*/
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  defaultNetwork: "localhost",
  networks: {
    localhost: {
      url: process.env.RPC_URL || "http://127.0.0.1:8545/",
      // Only set accounts if PRIVATE_KEY is defined; otherwise leave undefined so Hardhat
      // will use its built-in local accounts when running `npx hardhat node`
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : undefined,
    },
  },
  solidity: {
    version: "0.8.20",
  },
};
