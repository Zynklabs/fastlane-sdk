import Fastlane from "@zynk/fastlane";
const fastlane = Fastlane("34.73.11.238:50051");

import { TxCost, TxDetails, TxStatus } from "@zynk/fastlane";

const txDetails: TxDetails = await fastlane.base.getTxDetails({
  signature:
    "5ujeMEWV9PZCSEepZCHUec8QtckwunRgic3YgKXGixP9HpZbLoQmYbtfGrBTsUaxBikeRwhH49F1pHezHn9sgVaY",
});
// EVM: pass the chain id. Unset, 101, and 103 stay on Solana.
// const evmDetails = await fastlane.base.getTxDetails({
//   signature: "0x…",
//   chainId: 42161,
// });
const txStatus: TxStatus = await fastlane.base.getTxStatus({
  signature:
    "5ujeMEWV9PZCSEepZCHUec8QtckwunRgic3YgKXGixP9HpZbLoQmYbtfGrBTsUaxBikeRwhH49F1pHezHn9sgVaY",
});
const txCost: TxCost = await fastlane.base.getTxCost({
  signature:
    "5ujeMEWV9PZCSEepZCHUec8QtckwunRgic3YgKXGixP9HpZbLoQmYbtfGrBTsUaxBikeRwhH49F1pHezHn9sgVaY",
  denom: fastlane.Denom.SOL,
});

console.log("Tx Details:", {
  isValid: txDetails.isValid,
  sender: txDetails.sender,
  receiver: txDetails.receiver,
  tokenAddress: txDetails.tokenAddress,
  transactionAmount: txDetails.transactionAmount,
  error: txDetails.error,
});
console.log("Tx raw     :", txDetails.stringified);
console.log("Tx Status :", txStatus.status);
console.log("Tx Cost   :", txCost.txCost, txCost.denom);
