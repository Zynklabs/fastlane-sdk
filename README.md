# Fastlane SDK

TypeScript gRPC client for for interacting with the **Fastlane gRPC service**.

Built with [nice-grpc](https://github.com/deeplay-io/nice-grpc) — modern, type-safe, promise-based gRPC.

---

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Quick Start](#quick-start)
- [SDK Structure](#sdk-structure)
- [Supported Tokens](#supported-tokens)
- [Available Signers](#available-signers)
- [Usage Examples](#usage-examples)
- [Protobuf Reference](#protobuf-reference)
- [Development](#development)

---

### Features

- Promise-based API (no callbacks)
- Full TypeScript types from protobuf definitions
- Ed25519 verifiable instruction support
- Metadata & request tracking across order lifecycle
<!-- - Clean error handling with gRPC status codes -->

### Installation

```bash
# Installation from git repo
npm i git@github.com:Zynklabs/fastlane-sdk.git

# Regenerate protobuf TS types (if .proto files change)
npm run proto:gen
```

### Getting Started

Import and instantiate the SDK using your gRPC endpoint:

```js
import Fastlane from "@zynk/fastlane";

const fastlane = Fastlane(<endpoint>);
```

The returned object exposes these primary namespaces:

- fastlane.base: for general blockchain operations, token management, and transaction utilities.
- fastlane.core: for zynk-core operations like creating orders, replenishing orders, closing order and one-time transfers (transient orders), along with other peripherals.
- fastlane.orbit: for zynk-orbit operations like pulling funds from LPs, transferring funds from fiat user PDA to wallets, enabling yield and principal withdrawals.
- fastlane.kamino: for kamino operations like borrowing funds, repaying funds, depositing collateral and withdrawing collateral, along with other peripherals.
- fastlane.evm: for Atmos diamond calls on EVM: chain and token lookup, beneficiary and partner whitelists, CCTP recipient updates, user registration, wallet updates, orders, borrow, repay, pledge, disburse, deposit, and withdraw.
- fastlane.tr: for zynk-tr operations like creating pools and anchoring batch merkle roots, along with reading pools and batches.
- fastlane.mantle: for zynk-mantle operations like initializing a partner's mvault and executing splits to its PDVs, along with the partner's withdrawal timelock, proposals of the admin's updates and reads.

### Quick Start

```js
import Fastlane from "@zynk/fastlane";

const fastlane = Fastlane(<endpoint>);

try {
    const status = await fastlane.base.getTxStatus({
        signature: "5ujeMEWV9PZCSEepZCHUec8QtckwunRgic3YgKXGixP9HpZbLoQmYbtfGrBTsUaxBikeRwhH49F1pHezHn9sgVaY",
    });
    const txCost = await fastlane.base.getTxCost({
        signature: "5ujeMEWV9PZCSEepZCHUec8QtckwunRgic3YgKXGixP9HpZbLoQmYbtfGrBTsUaxBikeRwhH49F1pHezHn9sgVaY",
        denom: fastlane.Denom.SOL
    });

    console.log("Status  :", status.status);
    console.log("Tx cost :", txCost);
} catch (err) {
    console.error("Error:", err.code, err.message, err.details);
}
```

### SDK Structure

```
Fastlane(<endpoint>)
├─ core
│   ├─ domainSeparator()
│   ├─ getPdv()
│   ├─ generateOrderId()
│   ├─ deriveOrderTracker()
│   ├─ readOrderTrackerByAddress()
│   ├─ readOrderTrackerByIds()
│   ├─ createOrder()
│   ├─ replenish()
│   ├─ recordOrder()
│   ├─ transfer()
│   ├─ attestOrder()
│   ├─ decodeEvent()
│   ├─ pause()
│   ├─ requestUnpause()
│   └─ unpause()
├─ orbit
│   ├─ domainSeparator()
│   ├─ getUserPda()
│   ├─ cctp()
│   ├─ pullFromLp()
│   ├─ transferToLp()
│   ├─ transferFromPdaToWallet()
│   ├─ addOvaultCctpRecipient()
│   └─ removeOvaultCctpRecipient()
├─ kamino
│   ├─ refreshStats()
│   ├─ getStats()
│   ├─ getBorrowCapacity()
│   ├─ getCumulativeBorrowRate()
│   ├─ estimateYield()
│   ├─ borrow()
│   ├─ repay()
│   ├─ withdraw()
│   ├─ deposit()
│   └─ depositCollateral()
├─ evm
│   ├─ getChainByName()
│   ├─ getChainById()
│   ├─ getTokenDetails()
│   ├─ getAllChains()
│   ├─ getAllTokens()
│   ├─ verifyBeneficiary()
│   ├─ whitelistBeneficiary()
│   ├─ toggleBeneficiary()
│   ├─ revokeBeneficiary()
│   ├─ whitelistedMints()
│   ├─ updateWhitelistedTokenMint()
│   ├─ updatePartnerWhitelist()
│   ├─ requestCctpRecipientUpdate()
│   ├─ approveCctpRecipientUpdate()
│   ├─ rejectCctpRecipientUpdate()
│   ├─ getCctpRecipientUpdate()
│   ├─ addOvaultCctpRecipient()
│   ├─ removeOvaultCctpRecipient()
│   ├─ createOrder()
│   ├─ replenishOrder()
│   ├─ closeOrder()
│   ├─ transfer()
│   ├─ deposit()
│   ├─ borrow()
│   ├─ repay()
│   ├─ requestWithdraw()
│   ├─ approveWithdraw()
│   ├─ rejectWithdraw()
│   ├─ readWithdrawRequestPda()
│   ├─ getUserPda()
│   ├─ getVaultPda()
│   ├─ getPdv()
│   ├─ verifyUser()
│   ├─ decodeEvent()
│   ├─ getTxCost()
│   ├─ registerUser()
│   ├─ revokeUser()
│   ├─ updateMaxPrincipal()
│   ├─ updateCliffPeriod()
│   ├─ approveCliffPeriod()
│   ├─ rejectCliffPeriod()
│   ├─ requestWalletUpdate()
│   ├─ approveWalletUpdate()
│   ├─ rejectWalletUpdate()
│   ├─ walletUpdateRequest()
│   ├─ walletUpdateRequestHash()
│   ├─ pledge()
│   ├─ disburse()
│   └─ cctp()
├─ tr
│   ├─ createPool()
│   ├─ readPool()
│   ├─ anchorBatch()
│   └─ readBatch()
├─ mantle
│   ├─ initialize()
│   ├─ readMvault()
│   ├─ execute()
│   ├─ requestTimelock()
│   ├─ revokeTimelock()
│   ├─ proposeWalletsUpdate()
│   ├─ proposeSuffixesUpdate()
│   ├─ proposeTimelockDurationUpdate()
│   ├─ readProposals()
│   └─ decodeEvent()
└─ base
    ├─ generateHashedArray()
    ├─ buildEd25519Ix()
    ├─ getBalance()
    ├─ getBalances()
    ├─ getAddress()
    ├─ getTokenAddress()
    ├─ getAccountInfo()
    ├─ getOwner()
    ├─ getTokenAccountOwner()
    ├─ getAtaAddress()
    ├─ getAta()
    ├─ getAtaByMint()
    ├─ getOrCreateAta()
    ├─ executeTx()
    ├─ getTxStatus()
    ├─ getTxDetails()
    └─ getTxCost()
```

### Supported Tokens

```proto
enum Token {
  USDC  = 0;
  USDT  = 1;
  PYUSD = 2;
  USD1  = 3;
  RLUSD = 4;
}

enum Denom {
  LAMPORTS = 0;
  SOL      = 1;
}
```

### Available Signers

```ts
type KmsSignerKey =
  | "ZOW"
  | "MANAGER"
  | "ZOW_PREPROD" // Available only for Preprod
  | "MANAGER_PREPROD" // Available only for Preprod
  | "ORBIT"
  | "GSW"
  | "KAMINO"
  | "PPAMA"; // PARTNER_PAYMENTS_ACCOUNT_MINT_AUTHORITY
```

### Usage Examples

- [Addresses](./examples/address.ts)
- [Tokens/Assets](./examples/assets.ts)
- [SOL balance - single owner](./examples/solBalance__singleOwner.ts)
- [Token balance - single owner](./examples/tokenBalance__singleOwner.ts)
- [All balances - multiple owners](./examples/allBalances__multiOwners.ts)
- [Create order](./examples/core/createOrder.ts)
- [Replenish order](./examples/core/replenishOrder.ts)
- [Record order](./examples/core/recordOrder.ts)
- [Transfer - ZOW => Beneficiary (incl. PDVs) - transient order](./examples/core/transfers/zowToBeneficiary__transient.ts)
- [Transfer - PDV => Beneficiary (incl. PDVs) - multi asset swapr](./examples/core/transfers/pdvToBeneficiary__multiAsset.ts)
- [Attest order - Solana ZOW => Arbitrum Beneficiary](./examples/attestations/zowToBeneficiary.ts)
- [Read TR pool and batch](./examples/tr/readPoolAndBatch.ts)
- [Read mantle mvault and proposals](./examples/mantle/readMvaultAndProposals.ts)
- [Arbitrary transaction/instructions requiring Zynk signers](./examples/arbitrary.ts)
- [Tx details](./examples/txDetails.ts)

## Protobuf Reference

The SDK is based on the following proto services:

- Base Service ([proto/base.proto](./proto/base.proto)): Account utilities, token account management, transaction execution, and status queries.
- Core Service ([proto/core.proto](./proto/core.proto)): Orders management, replenishment, transfers, attestation, and pause / unpause.
- Orbit Service ([proto/orbit.proto](./proto/orbit.proto)): LP funds management and yield/principal disbursals
- Kamino Service ([proto/kamino.proto](./proto/kamino.proto)): Kamino borrows, repayments, deposits and withdrawals.
- EVM Service ([proto/evm.proto](./proto/evm.proto)): Atmos chain lookup, whitelists, user registration, wallet updates, orders, borrow, repay, pledge, disburse, deposit, withdraw, event decoding, and transaction cost.
- Tr Service ([proto/tr.proto](./proto/tr.proto)): TR pools and batch merkle root anchoring.
- Mantle Service ([proto/mantle.proto](./proto/mantle.proto)): Partner mvaults, splits to PDVs, withdrawal timelocks and proposals of the admin's updates.

## Development

```bash
# Install
npm install

# Regenerate protobuf TS types (if .proto files change)
npm run proto:gen
```
