import { BinaryWriter, BinaryReader } from '@bufbuild/protobuf/wire';
import { CallOptions, CallContext } from 'nice-grpc-common';
import { Token, Balance, TxIx, DecodeEventRequest, EventData } from './base.mjs';

declare const protobufPackage = "mantle";
/**
 * Suffixes name the partner's PDVs: "" for ALM, "::onramp" and "::offramp".
 * `timelock_duration` is required: the seconds a partner waits between
 * requesting a timelock and withdrawing, 0 for no wait. The mvault's admin is
 * the program's upgrade authority.
 */
interface InitializeRequest {
    partnerId: string;
    wallets: string[];
    suffixes: string[];
    timelockDuration?: number | undefined;
}
declare const InitializeRequest: MessageFns<InitializeRequest>;
interface ReadMvaultRequest {
    partnerId: string;
}
declare const ReadMvaultRequest: MessageFns<ReadMvaultRequest>;
/** `amount` is a UI amount of `token`. */
interface Obligation {
    suffix: string;
    token: Token;
    amount: string;
}
declare const Obligation: MessageFns<Obligation>;
interface TokenAccount {
    token: Token;
    address: string;
}
declare const TokenAccount: MessageFns<TokenAccount>;
interface MvaultData {
    programId: string;
    address: string;
    wallets: string[];
    suffixes: string[];
    lastExecutedAt: number;
    /** 64 hex characters. */
    lastMerkleRoot: string;
    /** What is still owed, per suffix and token. */
    state: Obligation[];
    /** The mvault's token account per token, where the partner deposits. */
    tokenAccounts: TokenAccount[];
    balances: Balance[];
    /** The PDV of each allowed suffix. */
    pdvs: {
        [key: string]: string;
    };
    /** The creating transaction, answered by Initialize. */
    signature?: string | undefined;
    timelockDuration: number;
    /** The partner's scheduled withdrawal, if a wallet requested one. */
    timelock?: Timelock | undefined;
    /** Who updates `wallets`, `suffixes` and `timelock_duration`, directly. */
    admin: string;
    /** A new admin, if one is requested. */
    adminChange?: AdminChange | undefined;
}
declare const MvaultData: MessageFns<MvaultData>;
interface MvaultData_PdvsEntry {
    key: string;
    value: string;
}
declare const MvaultData_PdvsEntry: MessageFns<MvaultData_PdvsEntry>;
/**
 * A whitelisted wallet's request to withdraw, which it may do from `eta`, a
 * unix time. A manager run closes it, matured or not.
 */
interface Timelock {
    address: string;
    eta: number;
    authority: string;
}
declare const Timelock: MessageFns<Timelock>;
/**
 * A request to replace the admin with `new_admin`. It can be executed from
 * `eta`, a unix time, or before it once acknowledged.
 */
interface AdminChange {
    address: string;
    newAdmin: string;
    eta: number;
    requestedBy: string;
    acknowledgedBy?: string | undefined;
}
declare const AdminChange: MessageFns<AdminChange>;
/**
 * `upgrade_authority` is the program's, which Initialize makes the mvault's
 * admin. It is unset for a program that cannot be upgraded.
 */
interface ReadMvaultResponse {
    mvault?: MvaultData | undefined;
    upgradeAuthority?: string | undefined;
}
declare const ReadMvaultResponse: MessageFns<ReadMvaultResponse>;
interface ExecuteRequest {
    partnerId: string;
    requestId: string;
    /**
     * 64 hex characters. The program refuses the mvault's last root, so a repeat
     * of it is answered with the run that wrote it.
     */
    merkleRoot: string;
    /**
     * Each listed pair's full outstanding amount: it replaces what the mvault
     * holds for the pair, and 0 clears it. Pairs not listed keep theirs.
     */
    obligations: Obligation[];
    /**
     * A whitelisted wallet that receives what is left of each token in the run:
     * one the mvault still owes in, or listed, even with 0. The mvault keeps it
     * when unset.
     */
    surplusTo?: string | undefined;
}
declare const ExecuteRequest: MessageFns<ExecuteRequest>;
/**
 * UI amounts of `token`, for each pair the run changed: paid, set or cleared.
 * `obligation` is what the pair was owed before the run paid: the amount sent,
 * or what it carried when not listed.
 */
interface Settlement {
    suffix: string;
    token: Token;
    obligation: string;
    transferred: string;
    remaining: string;
}
declare const Settlement: MessageFns<Settlement>;
interface ExecuteResponse {
    signature: string;
    merkleRoot: string;
    executedAt: number;
    settlements: Settlement[];
}
declare const ExecuteResponse: MessageFns<ExecuteResponse>;
/**
 * With `wallet`, a whitelisted wallet acts for the partner and the instruction
 * comes back unsigned for it. Only a wallet requests a timelock; without one,
 * the manager revokes it.
 */
interface TimelockRequest {
    partnerId: string;
    wallet?: string | undefined;
}
declare const TimelockRequest: MessageFns<TimelockRequest>;
/**
 * `status` is "unsigned" for an instruction the wallet signs (`ix`) and
 * "revoked" for a timelock the manager revoked (`signature`). `address` is the
 * timelock's.
 */
interface TimelockState {
    status: string;
    address: string;
    ix?: TxIx | undefined;
    signature?: string | undefined;
}
declare const TimelockState: MessageFns<TimelockState>;
/**
 * The manager proposes the admin's update in the admin's Squads multisig,
 * whose members approve and execute it there.
 */
interface WalletsUpdateRequest {
    partnerId: string;
    wallets: string[];
    memo?: string | undefined;
}
declare const WalletsUpdateRequest: MessageFns<WalletsUpdateRequest>;
interface SuffixesUpdateRequest {
    partnerId: string;
    suffixes: string[];
    memo?: string | undefined;
}
declare const SuffixesUpdateRequest: MessageFns<SuffixesUpdateRequest>;
/** `timelock_duration` is required, as in InitializeRequest. */
interface TimelockDurationUpdateRequest {
    partnerId: string;
    timelockDuration?: number | undefined;
    memo?: string | undefined;
}
declare const TimelockDurationUpdateRequest: MessageFns<TimelockDurationUpdateRequest>;
interface ReadProposalsRequest {
    partnerId: string;
}
declare const ReadProposalsRequest: MessageFns<ReadProposalsRequest>;
/**
 * An open proposal of the admin's Squads multisig. `kind` is WALLETS, SUFFIXES
 * or TIMELOCK_DURATION, and the field of that kind holds the new value.
 * `status` is ACTIVE until enough members approve it, then APPROVED.
 */
interface ProposalData {
    txPda: string;
    kind: string;
    wallets: string[];
    suffixes: string[];
    timelockDuration?: number | undefined;
    status: string;
}
declare const ProposalData: MessageFns<ProposalData>;
/** `multisig` is the admin's Squads multisig, unset for a partner without one. */
interface ReadProposalsResponse {
    proposals: ProposalData[];
    multisig?: string | undefined;
}
declare const ReadProposalsResponse: MessageFns<ReadProposalsResponse>;
type MantleDefinition = typeof MantleDefinition;
declare const MantleDefinition: {
    readonly name: "Mantle";
    readonly fullName: "mantle.Mantle";
    readonly methods: {
        readonly initialize: {
            readonly name: "Initialize";
            readonly requestType: typeof InitializeRequest;
            readonly requestStream: false;
            readonly responseType: typeof MvaultData;
            readonly responseStream: false;
            readonly options: {};
        };
        readonly readMvault: {
            readonly name: "ReadMvault";
            readonly requestType: typeof ReadMvaultRequest;
            readonly requestStream: false;
            readonly responseType: typeof ReadMvaultResponse;
            readonly responseStream: false;
            readonly options: {};
        };
        readonly execute: {
            readonly name: "Execute";
            readonly requestType: typeof ExecuteRequest;
            readonly requestStream: false;
            readonly responseType: typeof ExecuteResponse;
            readonly responseStream: false;
            readonly options: {};
        };
        readonly requestTimelock: {
            readonly name: "RequestTimelock";
            readonly requestType: typeof TimelockRequest;
            readonly requestStream: false;
            readonly responseType: typeof TimelockState;
            readonly responseStream: false;
            readonly options: {};
        };
        readonly revokeTimelock: {
            readonly name: "RevokeTimelock";
            readonly requestType: typeof TimelockRequest;
            readonly requestStream: false;
            readonly responseType: typeof TimelockState;
            readonly responseStream: false;
            readonly options: {};
        };
        readonly proposeWalletsUpdate: {
            readonly name: "ProposeWalletsUpdate";
            readonly requestType: typeof WalletsUpdateRequest;
            readonly requestStream: false;
            readonly responseType: typeof ProposalData;
            readonly responseStream: false;
            readonly options: {};
        };
        readonly proposeSuffixesUpdate: {
            readonly name: "ProposeSuffixesUpdate";
            readonly requestType: typeof SuffixesUpdateRequest;
            readonly requestStream: false;
            readonly responseType: typeof ProposalData;
            readonly responseStream: false;
            readonly options: {};
        };
        readonly proposeTimelockDurationUpdate: {
            readonly name: "ProposeTimelockDurationUpdate";
            readonly requestType: typeof TimelockDurationUpdateRequest;
            readonly requestStream: false;
            readonly responseType: typeof ProposalData;
            readonly responseStream: false;
            readonly options: {};
        };
        readonly readProposals: {
            readonly name: "ReadProposals";
            readonly requestType: typeof ReadProposalsRequest;
            readonly requestStream: false;
            readonly responseType: typeof ReadProposalsResponse;
            readonly responseStream: false;
            readonly options: {};
        };
        readonly decodeEvent: {
            readonly name: "DecodeEvent";
            readonly requestType: typeof DecodeEventRequest;
            readonly requestStream: false;
            readonly responseType: typeof EventData;
            readonly responseStream: false;
            readonly options: {};
        };
    };
};
interface MantleServiceImplementation<CallContextExt = {}> {
    initialize(request: InitializeRequest, context: CallContext & CallContextExt): Promise<DeepPartial<MvaultData>>;
    readMvault(request: ReadMvaultRequest, context: CallContext & CallContextExt): Promise<DeepPartial<ReadMvaultResponse>>;
    execute(request: ExecuteRequest, context: CallContext & CallContextExt): Promise<DeepPartial<ExecuteResponse>>;
    requestTimelock(request: TimelockRequest, context: CallContext & CallContextExt): Promise<DeepPartial<TimelockState>>;
    revokeTimelock(request: TimelockRequest, context: CallContext & CallContextExt): Promise<DeepPartial<TimelockState>>;
    proposeWalletsUpdate(request: WalletsUpdateRequest, context: CallContext & CallContextExt): Promise<DeepPartial<ProposalData>>;
    proposeSuffixesUpdate(request: SuffixesUpdateRequest, context: CallContext & CallContextExt): Promise<DeepPartial<ProposalData>>;
    proposeTimelockDurationUpdate(request: TimelockDurationUpdateRequest, context: CallContext & CallContextExt): Promise<DeepPartial<ProposalData>>;
    readProposals(request: ReadProposalsRequest, context: CallContext & CallContextExt): Promise<DeepPartial<ReadProposalsResponse>>;
    decodeEvent(request: DecodeEventRequest, context: CallContext & CallContextExt): Promise<DeepPartial<EventData>>;
}
interface MantleClient<CallOptionsExt = {}> {
    initialize(request: DeepPartial<InitializeRequest>, options?: CallOptions & CallOptionsExt): Promise<MvaultData>;
    readMvault(request: DeepPartial<ReadMvaultRequest>, options?: CallOptions & CallOptionsExt): Promise<ReadMvaultResponse>;
    execute(request: DeepPartial<ExecuteRequest>, options?: CallOptions & CallOptionsExt): Promise<ExecuteResponse>;
    requestTimelock(request: DeepPartial<TimelockRequest>, options?: CallOptions & CallOptionsExt): Promise<TimelockState>;
    revokeTimelock(request: DeepPartial<TimelockRequest>, options?: CallOptions & CallOptionsExt): Promise<TimelockState>;
    proposeWalletsUpdate(request: DeepPartial<WalletsUpdateRequest>, options?: CallOptions & CallOptionsExt): Promise<ProposalData>;
    proposeSuffixesUpdate(request: DeepPartial<SuffixesUpdateRequest>, options?: CallOptions & CallOptionsExt): Promise<ProposalData>;
    proposeTimelockDurationUpdate(request: DeepPartial<TimelockDurationUpdateRequest>, options?: CallOptions & CallOptionsExt): Promise<ProposalData>;
    readProposals(request: DeepPartial<ReadProposalsRequest>, options?: CallOptions & CallOptionsExt): Promise<ReadProposalsResponse>;
    decodeEvent(request: DeepPartial<DecodeEventRequest>, options?: CallOptions & CallOptionsExt): Promise<EventData>;
}
type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;
type DeepPartial<T> = T extends Builtin ? T : T extends globalThis.Array<infer U> ? globalThis.Array<DeepPartial<U>> : T extends ReadonlyArray<infer U> ? ReadonlyArray<DeepPartial<U>> : T extends {} ? {
    [K in keyof T]?: DeepPartial<T[K]>;
} : Partial<T>;
type KeysOfUnion<T> = T extends T ? keyof T : never;
type Exact<P, I extends P> = P extends Builtin ? P : P & {
    [K in keyof P]: Exact<P[K], I[K]>;
} & {
    [K in Exclude<keyof I, KeysOfUnion<P>>]: never;
};
interface MessageFns<T> {
    encode(message: T, writer?: BinaryWriter): BinaryWriter;
    decode(input: BinaryReader | Uint8Array, length?: number): T;
    fromJSON(object: any): T;
    toJSON(message: T): unknown;
    create<I extends Exact<DeepPartial<T>, I>>(base?: I): T;
    fromPartial<I extends Exact<DeepPartial<T>, I>>(object: I): T;
}

export { AdminChange, type DeepPartial, type Exact, ExecuteRequest, ExecuteResponse, InitializeRequest, type MantleClient, MantleDefinition, type MantleServiceImplementation, type MessageFns, MvaultData, MvaultData_PdvsEntry, Obligation, ProposalData, ReadMvaultRequest, ReadMvaultResponse, ReadProposalsRequest, ReadProposalsResponse, Settlement, SuffixesUpdateRequest, Timelock, TimelockDurationUpdateRequest, TimelockRequest, TimelockState, TokenAccount, WalletsUpdateRequest, protobufPackage };
