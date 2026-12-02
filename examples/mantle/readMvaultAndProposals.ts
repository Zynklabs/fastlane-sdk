import Fastlane from "@zynk/fastlane";
const fastlane = Fastlane("34.73.11.238:50051");

// 1. Read the partner's mvault //

import { ReadMvaultRequest, ReadMvaultResponse } from "@zynk/fastlane";

const readMvaultRequest: ReadMvaultRequest = {
  partnerId: "zp_472935", // a partner with a zynk-mantle program
};

const readMvaultResponse: ReadMvaultResponse =
  await fastlane.mantle.readMvault(readMvaultRequest);

// the program's upgrade authority, which initialize makes the mvault's admin
console.log("Upgrade auth  :", readMvaultResponse.upgradeAuthority);

// mvault is undefined until the partner's mvault is initialized
console.log("Mvault        :", readMvaultResponse.mvault?.address);
console.log("Admin         :", readMvaultResponse.mvault?.admin); // updates wallets, suffixes and timelock duration
console.log("Admin change  :", readMvaultResponse.mvault?.adminChange); // a requested new admin, if any
console.log("Wallets       :", readMvaultResponse.mvault?.wallets);
console.log("Suffixes      :", readMvaultResponse.mvault?.suffixes);
console.log("Owed          :", readMvaultResponse.mvault?.state); // per suffix and token, UI amounts
console.log("Deposit to    :", readMvaultResponse.mvault?.tokenAccounts);
console.log("Last root     :", readMvaultResponse.mvault?.lastMerkleRoot);
console.log("Timelock      :", readMvaultResponse.mvault?.timelockDuration); // seconds a partner waits to withdraw
console.log("Withdrawal    :", readMvaultResponse.mvault?.timelock); // a wallet's scheduled withdrawal, if any

/***************************************************************/

// 2. Read the open proposals of the admin's updates //

import { ReadProposalsRequest, ReadProposalsResponse } from "@zynk/fastlane";

const readProposalsRequest: ReadProposalsRequest = {
  partnerId: "zp_472935",
};

const readProposalsResponse: ReadProposalsResponse =
  await fastlane.mantle.readProposals(readProposalsRequest);

// the admin's Squads multisig, whose members approve and execute proposals
console.log("Multisig         :", readProposalsResponse.multisig);
// one per kind at most: WALLETS, SUFFIXES or TIMELOCK_DURATION, each with the
// new value
console.log("Open proposals   :", readProposalsResponse.proposals);
