"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../up/ordpool-space_ordpool-parser/src/index.ts
var index_exports = {};
__export(index_exports, {
  ALKANES_GENESIS_HEIGHT: () => ALKANES_GENESIS_HEIGHT,
  ALKANES_PROTOCOL_TAG: () => ALKANES_PROTOCOL_TAG,
  ALKANE_SELECTOR_COLLECT_FEES: () => ALKANE_SELECTOR_COLLECT_FEES,
  ALKANE_SELECTOR_INITIALIZE: () => ALKANE_SELECTOR_INITIALIZE,
  ALKANE_SELECTOR_LABELS: () => ALKANE_SELECTOR_LABELS,
  ALKANE_SELECTOR_MINT: () => ALKANE_SELECTOR_MINT,
  ALKANE_SELECTOR_NAME: () => ALKANE_SELECTOR_NAME,
  ALKANE_SELECTOR_SYMBOL: () => ALKANE_SELECTOR_SYMBOL,
  ALKANE_SELECTOR_TOTAL_SUPPLY: () => ALKANE_SELECTOR_TOTAL_SUPPLY,
  ALKANE_SELECTOR_UPGRADE: () => ALKANE_SELECTOR_UPGRADE,
  ATOMICALS_ACTIVATION_HEIGHT: () => ATOMICALS_ACTIVATION_HEIGHT,
  ATOMICAL_OPERATION_LABELS: () => ATOMICAL_OPERATION_LABELS,
  AlkanesParserService: () => AlkanesParserService,
  Arc4: () => Arc4,
  AtomicalParserService: () => AtomicalParserService,
  BRC20_FIRST_HEIGHT: () => BRC20_FIRST_HEIGHT,
  BRC20_PROG_PHASE_ONE_HEIGHT: () => BRC20_PROG_PHASE_ONE_HEIGHT,
  BRC20_SELF_MINT_HEIGHT: () => BRC20_SELF_MINT_HEIGHT,
  BTC_SRC101_IMG_OPTIONAL_BLOCK: () => BTC_SRC101_IMG_OPTIONAL_BLOCK,
  BURN_END_MAINNET: () => BURN_END_MAINNET,
  BURN_START_MAINNET: () => BURN_START_MAINNET,
  CATEGORIES: () => CATEGORIES,
  CATEGORY_RANGES: () => CATEGORY_RANGES,
  CBOR: () => CBOR,
  CP_CORRECT_TRANSACTION_FEE_BLOCK: () => CP_CORRECT_TRANSACTION_FEE_BLOCK,
  CP_MULTISIG_ADDRESSES_BLOCK: () => CP_MULTISIG_ADDRESSES_BLOCK,
  CP_P2SH_ADDRESSES_BLOCK: () => CP_P2SH_ADDRESSES_BLOCK,
  CP_P2SH_DISABLED_BLOCK: () => CP_P2SH_DISABLED_BLOCK,
  CP_P2SH_ENCODING_BLOCK: () => CP_P2SH_ENCODING_BLOCK,
  CP_SEGWIT_BLOCK: () => CP_SEGWIT_BLOCK,
  CP_TAPROOT_SUPPORT_BLOCK: () => CP_TAPROOT_SUPPORT_BLOCK,
  Cat21ParserService: () => Cat21ParserService,
  CounterpartyParserService: () => CounterpartyParserService,
  DEFAULT_OTS_CALENDARS: () => DEFAULT_OTS_CALENDARS,
  DigitalArtifactAnalyserService: () => DigitalArtifactAnalyserService,
  DigitalArtifactType: () => DigitalArtifactType,
  DigitalArtifactsParserService: () => DigitalArtifactsParserService,
  HSLToRGB: () => HSLToRGB,
  Hash: () => Hash,
  INVALID_BTC_STAMP_SUFFIX: () => INVALID_BTC_STAMP_SUFFIX,
  INVALID_COMPRESSED_DATA_MESSAGE: () => INVALID_COMPRESSED_DATA_MESSAGE,
  InscriptionParserService: () => InscriptionParserService,
  InscriptionPreviewService: () => InscriptionPreviewService,
  LABITBU_FIRST_HEIGHT: () => LABITBU_FIRST_HEIGHT,
  LabitbuParserService: () => LabitbuParserService,
  MAX_DECOMPRESSED_SIZE: () => MAX_DECOMPRESSED_SIZE,
  MAX_DECOMPRESSED_SIZE_MESSAGE: () => MAX_DECOMPRESSED_SIZE_MESSAGE,
  MondrianLayout: () => MondrianLayout,
  MooncatParser: () => MooncatParser,
  NULL_VALUE: () => NULL_VALUE,
  OPS_BY_NAME: () => OPS_BY_NAME,
  OP_0: () => OP_0,
  OP_1NEGATE: () => OP_1NEGATE,
  OP_ENDIF: () => OP_ENDIF,
  OP_FALSE: () => OP_FALSE,
  OP_IF: () => OP_IF,
  OP_PUSHBYTES_3: () => OP_PUSHBYTES_3,
  OP_PUSHBYTES_4: () => OP_PUSHBYTES_4,
  OP_PUSHDATA1: () => OP_PUSHDATA1,
  OP_PUSHDATA2: () => OP_PUSHDATA2,
  OP_PUSHDATA4: () => OP_PUSHDATA4,
  OP_PUSHNUM_1: () => OP_PUSHNUM_1,
  OP_PUSHNUM_10: () => OP_PUSHNUM_10,
  OP_PUSHNUM_11: () => OP_PUSHNUM_11,
  OP_PUSHNUM_12: () => OP_PUSHNUM_12,
  OP_PUSHNUM_13: () => OP_PUSHNUM_13,
  OP_PUSHNUM_14: () => OP_PUSHNUM_14,
  OP_PUSHNUM_15: () => OP_PUSHNUM_15,
  OP_PUSHNUM_16: () => OP_PUSHNUM_16,
  OP_PUSHNUM_2: () => OP_PUSHNUM_2,
  OP_PUSHNUM_3: () => OP_PUSHNUM_3,
  OP_PUSHNUM_4: () => OP_PUSHNUM_4,
  OP_PUSHNUM_5: () => OP_PUSHNUM_5,
  OP_PUSHNUM_6: () => OP_PUSHNUM_6,
  OP_PUSHNUM_7: () => OP_PUSHNUM_7,
  OP_PUSHNUM_8: () => OP_PUSHNUM_8,
  OP_PUSHNUM_9: () => OP_PUSHNUM_9,
  OP_RESERVED: () => OP_RESERVED,
  OP_RETURN: () => OP_RETURN2,
  ORDPOOL_FLAG_WINDOWS: () => ORDPOOL_FLAG_WINDOWS,
  OTS_HEADER_MAGIC: () => OTS_HEADER_MAGIC,
  OrdpoolTransactionFlags: () => OrdpoolTransactionFlags,
  PROTOCOL_ID_HEX: () => PROTOCOL_ID_HEX,
  RGBToHSL: () => RGBToHSL,
  RGBToHex: () => RGBToHex,
  RuneFlaw: () => RuneFlaw,
  RuneParserService: () => RuneParserService,
  STAMP_BURNKEYS: () => STAMP_BURNKEYS,
  STAMP_HEIGHTS: () => STAMP_HEIGHTS,
  STAMP_MIME_HEIGHTS: () => STAMP_MIME_HEIGHTS,
  Src20ParserService: () => Src20ParserService,
  StampParserService: () => StampParserService,
  TRAIT_COUNT_ATTR: () => TRAIT_COUNT_ATTR,
  UNSPENDABLE_MAINNET_SCRIPTPUBKEY: () => UNSPENDABLE_MAINNET_SCRIPTPUBKEY,
  asmToHex: () => asmToHex,
  assembleOtsFile: () => assembleOtsFile,
  assertEsploraShape: () => assertEsploraShape,
  bigEndianBytesToNumber: () => bigEndianBytesToNumber,
  binaryStringToBase64: () => binaryStringToBase64,
  brc20DeployAttemptsToCompact: () => brc20DeployAttemptsToCompact,
  brotliDecode: () => brotliDecode,
  brotliDecodeUint8Array: () => brotliDecodeUint8Array,
  bytesToBase64: () => bytesToBase64,
  bytesToBinaryString: () => bytesToBinaryString,
  bytesToDataUri: () => bytesToDataUri,
  bytesToHex: () => bytesToHex,
  bytesToStrictUnicodeString: () => bytesToStrictUnicodeString,
  bytesToUnicodeString: () => bytesToUnicodeString,
  classifyStamp: () => classifyStamp,
  classifyStampMime: () => classifyStampMime,
  collectBitcoinAttestations: () => collectBitcoinAttestations,
  commitmentHasAtLeast6Confirmations: () => commitmentHasAtLeast6Confirmations,
  compactColorsToTraits: () => compactColorsToTraits,
  compactToBrc20DeployAttempts: () => compactToBrc20DeployAttempts,
  compactToMinimalCat21Mints: () => compactToMinimalCat21Mints,
  compactToMintActivity: () => compactToMintActivity,
  compactToRuneEtchAttempts: () => compactToRuneEtchAttempts,
  compactToSrc20DeployAttempts: () => compactToSrc20DeployAttempts,
  computeMerkleMath: () => computeMerkleMath,
  concatUint8Arrays: () => concatUint8Arrays,
  concatenateMultisigPubkeys: () => concatenateMultisigPubkeys,
  constructCat21Mint: () => constructCat21Mint,
  contructRuneEtchAttempt: () => contructRuneEtchAttempt,
  convertToActivities: () => convertToActivities,
  convertVerboseBlockToSimplePlus: () => convertVerboseBlockToSimplePlus,
  counterpartyAssetName: () => counterpartyAssetName,
  createCatHash: () => createCatHash,
  createHash: () => createHash,
  decodeCellpack: () => decodeCellpack,
  decodeDataURI: () => decodeDataURI,
  decodeProtostoneU128Stream: () => decodeProtostoneU128Stream,
  decodeProtostones: () => decodeProtostones,
  decryptStampMultisig: () => decryptStampMultisig,
  deriveCategory: () => deriveCategory,
  deriveDarkPalette: () => deriveDarkPalette,
  derivePalette: () => derivePalette,
  detectMimeType: () => detectMimeType,
  detectStampFileType: () => detectStampFileType,
  detectTransactionShape: () => detectTransactionShape,
  errString: () => errString,
  estimatedBatchSize: () => estimatedBatchSize,
  extractAtomicalEnvelope: () => extractAtomicalEnvelope,
  extractAtomicalEnvelopeFromWitness: () => extractAtomicalEnvelopeFromWitness,
  extractAtomicalOperation: () => extractAtomicalOperation,
  extractAtomicalOperationFromWitness: () => extractAtomicalOperationFromWitness,
  extractInscriptionId: () => extractInscriptionId,
  extractLabitbuImage: () => extractLabitbuImage,
  extractPointer: () => extractPointer,
  extractPubkeys: () => extractPubkeys,
  extractPubkeysRaw: () => extractPubkeysRaw,
  extractSrcOlgaData: () => extractSrcOlgaData,
  feeRateToColor: () => feeRateToColor,
  findEnvelopeMarks: () => findEnvelopeMarks,
  formatJSON: () => formatJSON,
  generativeColorPalette: () => generativeColorPalette,
  getArtifactTypeMap: () => getArtifactTypeMap,
  getBrc20Flaws: () => getBrc20Flaws,
  getCatColorCategory: () => getCatColorCategory,
  getDecodedContent: () => getDecodedContent,
  getEmptyInscriptionSizeAggregate: () => getEmptyInscriptionSizeAggregate,
  getEmptyStats: () => getEmptyStats,
  getFirstInscriptionHeight: () => getFirstInscriptionHeight,
  getKnownFieldValue: () => getKnownFieldValue,
  getKnownFieldValues: () => getKnownFieldValues,
  getNextAtomicalMark: () => getNextAtomicalMark,
  getPreviewKind: () => getPreviewKind,
  getSrc101Flaws: () => getSrc101Flaws,
  getSrc20Flaws: () => getSrc20Flaws,
  getSrc721Flaws: () => getSrc721Flaws,
  getTapscriptElement: () => getTapscriptElement,
  getUnlockedRuneNameRange: () => getUnlockedRuneNameRange,
  gzipDecode: () => gzipDecode,
  hasAlkanesProtostone: () => hasAlkanesProtostone,
  hasAtomical: () => hasAtomical,
  hasInscription: () => hasInscription,
  hasKeyBurn: () => hasKeyBurn,
  hasLabitbu: () => hasLabitbu,
  hexToBytes: () => hexToBytes,
  hueToColorCategory: () => hueToColorCategory,
  isActiveAt: () => isActiveAt,
  isAlkanesActive: () => isAlkanesActive,
  isBrc20ContentType: () => isBrc20ContentType,
  isDecodeFailureSentinel: () => isDecodeFailureSentinel,
  isFlagSet: () => isFlagSet,
  isFlagSetOnTransaction: () => isFlagSetOnTransaction,
  isImageContentType: () => isImageContentType,
  isLabitbuRange: () => isLabitbuRange,
  isLegitimateHtml: () => isLegitimateHtml,
  isOrdpoolFlagShownAt: () => isOrdpoolFlagShownAt,
  isReservedRuneName: () => isReservedRuneName,
  isRuneNameUnlocked: () => isRuneNameUnlocked,
  isRunestone: () => isRunestone,
  isStampJavascript: () => isStampJavascript,
  isStringInArrayOfStrings: () => isStringInArrayOfStrings,
  isTaprootPrevoutType: () => isTaprootPrevoutType,
  isUncommonGoodsMint: () => isUncommonGoodsMint,
  isValidBrc20Amount: () => isValidBrc20Amount,
  isValidInscriptionId: () => isValidInscriptionId,
  isValidRuneName: () => isValidRuneName,
  isValidTxid: () => isValidTxid,
  knownFields: () => knownFields,
  knownKeyBurnAddresses: () => knownKeyBurnAddresses,
  littleEndianBytesToBigInt: () => littleEndianBytesToBigInt,
  littleEndianBytesToNumber: () => littleEndianBytesToNumber,
  logTxSize: () => logTxSize,
  looksLikeOts: () => looksLikeOts,
  map: () => map,
  mapMessageType: () => mapMessageType,
  measureInscriptionSize: () => measureInscriptionSize,
  minimalCat21MintsToCompact: () => minimalCat21MintsToCompact,
  mintActivityToCompact: () => mintActivityToCompact,
  ordpoolFlagsShownAt: () => ordpoolFlagsShownAt,
  parseAndCollectBitcoinAttestations: () => parseAndCollectBitcoinAttestations,
  parseBitmapHeight: () => parseBitmapHeight,
  parseBrc20Content: () => parseBrc20Content,
  parseBrc20Inscription: () => parseBrc20Inscription,
  parseCounterpartyOutputs: () => parseCounterpartyOutputs,
  parseJsonObject: () => parseJsonObject,
  parseOtsFile: () => parseOtsFile,
  parseScript: () => parseScript,
  parseSrc101Content: () => parseSrc101Content,
  parseSrc20Content: () => parseSrc20Content,
  parseSrc721Content: () => parseSrc721Content,
  parseVout: () => parseVout,
  protocolFieldToBytes: () => protocolFieldToBytes,
  protostoneProtocolTags: () => protostoneProtocolTags,
  pythonJsonLoads: () => pythonJsonLoads,
  pythonLstrip: () => pythonLstrip,
  pythonStrip: () => pythonStrip,
  pythonUtf8Decode: () => pythonUtf8Decode,
  pythonUtf8DecodeIgnore: () => pythonUtf8DecodeIgnore,
  readBytes: () => readBytes,
  readCpIssuanceOutputs: () => readCpIssuanceOutputs,
  readInstruction: () => readInstruction,
  readPushdata: () => readPushdata,
  removeSpacers: () => removeSpacers,
  renderBitmapSvg: () => renderBitmapSvg,
  rendersDirectly: () => rendersDirectly,
  runeEtchAttemptsToCompact: () => runeEtchAttemptsToCompact,
  sanitizeU128: () => sanitizeU128,
  sanitizeU64: () => sanitizeU64,
  sanitizeU8: () => sanitizeU8,
  scoreAndRank: () => scoreAndRank,
  sha256Hash: () => sha256Hash,
  sha256Stream: () => sha256Stream,
  sha256StreamFromIterable: () => sha256StreamFromIterable,
  sliceOpsBeforeAttestation: () => sliceOpsBeforeAttestation,
  someVinWitness: () => someVinWitness,
  src20DeployAttemptsToCompact: () => src20DeployAttemptsToCompact,
  traitsToCompactColors: () => traitsToCompactColors,
  translateScriptPubKeyType: () => translateScriptPubKeyType,
  tryDecodeRunestone: () => tryDecodeRunestone,
  tryDetectBurn: () => tryDetectBurn,
  txSatsToSizes: () => txSatsToSizes,
  unicodeStringToBytes: () => unicodeStringToBytes,
  validateJson: () => validateJson,
  validateRuneEtchingSpec: () => validateRuneEtchingSpec,
  walkProtostones: () => walkProtostones
});
module.exports = __toCommonJS(index_exports);

// ../../up/ordpool-space_ordpool-parser/src/lib/conversions.ts
function binaryStringToBase64(binaryStr) {
  if (typeof window !== "undefined" && window.btoa) {
    return window.btoa(binaryStr);
  } else if (typeof Buffer !== "undefined") {
    return Buffer.from(binaryStr, "binary").toString("base64");
  } else {
    throw new Error("No suitable environment found for Base64 encoding!");
  }
}
function unicodeStringToBytes(str) {
  const encoder = new TextEncoder();
  return encoder.encode(str);
}
function bytesToStrictUnicodeString(bytes) {
  try {
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    return void 0;
  }
}
function bytesToUnicodeString(bytes) {
  const decoder = new TextDecoder("utf-8");
  return decoder.decode(bytes);
}
function bytesToBinaryString(bytes) {
  let resultStr = "";
  for (let i = 0; i < bytes.length; i++) {
    resultStr += String.fromCharCode(bytes[i]);
  }
  return resultStr;
}
function bytesToBase64(bytes) {
  return binaryStringToBase64(bytesToBinaryString(bytes));
}
function bytesToDataUri(bytes, contentType) {
  return `data:${contentType};base64,${bytesToBase64(bytes)}`;
}
function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0, j = 0; i < hex.length; i += 2, j++) {
    bytes[j] = parseInt(hex.slice(i, i + 2), 16);
  }
  return bytes;
}
function bytesToHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function littleEndianBytesToNumber(byteArray) {
  let number = 0;
  for (let i = 0; i < byteArray.length; i++) {
    number |= byteArray[i] << 8 * i;
  }
  return number;
}
function littleEndianBytesToBigInt(byteArray) {
  let value = 0n;
  for (let i = byteArray.length - 1; i >= 0; i--) {
    value = value << 8n | BigInt(byteArray[i]);
  }
  return value;
}
function bigEndianBytesToNumber(byteArray) {
  let number = 0;
  for (let i = 0; i < byteArray.length; i++) {
    number = number << 8 | byteArray[i];
  }
  return number;
}
function isStringInArrayOfStrings(stringToFind, arrayOfStrings) {
  for (let i = 0; i < arrayOfStrings.length; i++) {
    if (arrayOfStrings[i].includes(stringToFind)) {
      return true;
    }
  }
  return false;
}
function concatUint8Arrays(arrays) {
  if (arrays.length === 0) {
    return new Uint8Array();
  }
  const totalLength = arrays.reduce((sum, arr) => sum + arr.length, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;
  for (const array of arrays) {
    result.set(array, offset);
    offset += array.length;
  }
  return result;
}
function getFirstInscriptionHeight(network) {
  switch (network) {
    case "mainnet":
      return 767430;
    case "signet":
      return 112402;
    case "testnet":
      return 2413343;
    default:
      return 0;
  }
}

// ../../up/ordpool-space_ordpool-parser/src/rune/src/monads.ts
var OptionType = {
  Some: /* @__PURE__ */ Symbol(":some"),
  None: /* @__PURE__ */ Symbol(":none")
};
var SomeImpl = class {
  constructor(val) {
    this.val = val;
  }
  get type() {
    return OptionType.Some;
  }
  isSome() {
    return true;
  }
  isNone() {
    return false;
  }
  match(fn) {
    return fn.some(this.val);
  }
  map(fn) {
    return Some(fn(this.val));
  }
  inspect(fn) {
    fn(this.val);
    return this;
  }
  andThen(fn) {
    return fn(this.val);
  }
  or(_optb) {
    return this;
  }
  orElse(optb) {
    return this;
  }
  and(optb) {
    return optb;
  }
  unwrapOr(_def) {
    return this.val;
  }
  unwrap() {
    return this.val;
  }
};
var NoneImpl = class _NoneImpl {
  get type() {
    return OptionType.None;
  }
  isSome() {
    return false;
  }
  isNone() {
    return true;
  }
  match({ none }) {
    if (typeof none === "function") {
      return none();
    }
    return none;
  }
  map(_fn) {
    return new _NoneImpl();
  }
  inspect(fn) {
    return this;
  }
  andThen(_fn) {
    return new _NoneImpl();
  }
  or(optb) {
    return optb;
  }
  orElse(optb) {
    return optb();
  }
  and(_optb) {
    return new _NoneImpl();
  }
  unwrapOr(def) {
    return def;
  }
  unwrap() {
    throw new ReferenceError("Trying to unwrap None.");
  }
};
function Some(val) {
  return new SomeImpl(val);
}
var None = new NoneImpl();

// ../../up/ordpool-space_ordpool-parser/src/rune/src/cenotaph.ts
var Cenotaph = class {
  constructor(flaws, etching = None, mint = None) {
    this.flaws = flaws;
    this.etching = etching;
    this.mint = mint;
  }
  type = "cenotaph";
};

// ../../up/ordpool-space_ordpool-parser/src/rune/src/integer/u8.ts
var U8_MAX_BIGINT = 0xffn;
function u8(num) {
  if (typeof num == "bigint") {
    if (num < 0n || num > U8_MAX_BIGINT) {
      throw new Error("num is out of range");
    }
  } else {
    if (!Number.isSafeInteger(num) || num < 0) {
      throw new Error("num is not a valid integer");
    }
  }
  return BigInt(num);
}
((u84) => {
  u84.MAX = u84(U8_MAX_BIGINT);
  function checkedAdd(x, y) {
    const result = x + y;
    if (result > u84.MAX) {
      return None;
    }
    return Some(u84(result));
  }
  u84.checkedAdd = checkedAdd;
  function checkedSub(x, y) {
    const result = x - y;
    if (result < 0n) {
      return None;
    }
    return Some(u84(result));
  }
  u84.checkedSub = checkedSub;
})(u8 || (u8 = {}));

// ../../up/ordpool-space_ordpool-parser/src/rune/src/integer/u32.ts
var U32_MAX_BIGINT = 0xffffffffn;
function u32(num) {
  if (typeof num == "bigint") {
    if (num < 0n || num > U32_MAX_BIGINT) {
      throw new Error("num is out of range");
    }
  } else {
    if (!Number.isSafeInteger(num) || num < 0) {
      throw new Error("num is not a valid integer");
    }
  }
  return BigInt(num);
}
((u325) => {
  u325.MAX = u325(U32_MAX_BIGINT);
  function checkedAdd(x, y) {
    const result = x + y;
    if (result > u325.MAX) {
      return None;
    }
    return Some(u325(result));
  }
  u325.checkedAdd = checkedAdd;
  function checkedSub(x, y) {
    const result = x - y;
    if (result < 0n) {
      return None;
    }
    return Some(u325(result));
  }
  u325.checkedSub = checkedSub;
})(u32 || (u32 = {}));

// ../../up/ordpool-space_ordpool-parser/src/rune/src/integer/u64.ts
var U64_MAX_BIGINT = 0xffffffffffffffffn;
function u64(num) {
  if (typeof num == "bigint") {
    if (num < 0n || num > U64_MAX_BIGINT) {
      throw new Error("num is out of range");
    }
  } else {
    if (!Number.isSafeInteger(num) || num < 0) {
      throw new Error("num is not a valid integer");
    }
  }
  return BigInt(num);
}
((u643) => {
  u643.MAX = u643(U64_MAX_BIGINT);
  function checkedAdd(x, y) {
    const result = x + y;
    if (result > u643.MAX) {
      return None;
    }
    return Some(u643(result));
  }
  u643.checkedAdd = checkedAdd;
  function checkedSub(x, y) {
    const result = x - y;
    if (result < 0n) {
      return None;
    }
    return Some(u643(result));
  }
  u643.checkedSub = checkedSub;
})(u64 || (u64 = {}));

// ../../up/ordpool-space_ordpool-parser/src/rune/src/seekarray.ts
var SeekArray = class {
  /**
   * Constructs a SeekArray instance.
   *
   * @param array - The Uint8Array from which data will be read.
   */
  constructor(array) {
    this.array = array;
    this.dataView = new DataView(array.buffer, array.byteOffset, array.byteLength);
  }
  seekIndex = 0;
  dataView;
  /**
   * Reads an unsigned 8-bit integer from the current position and advances the seek index by 1 byte.
   *
   * @returns The read value or undefined if reading beyond the end of the array.
   */
  readUInt8() {
    if (this.isFinished()) {
      return void 0;
    }
    const value = this.dataView.getUint8(this.seekIndex);
    this.seekIndex += 1;
    return value;
  }
  /**
   * Checks if the seek index has reached or surpassed the length of the underlying array.
   *
   * @returns true if there are no more bytes to read, false otherwise.
   */
  isFinished() {
    return this.seekIndex >= this.array.length;
  }
};

// ../../up/ordpool-space_ordpool-parser/src/rune/src/integer/u128.ts
var U128_MAX_BIGINT = 0xffffffffffffffffffffffffffffffffn;
function u128(num) {
  if (typeof num == "bigint") {
    if (num < 0n || num > U128_MAX_BIGINT) {
      throw new Error("num is out of range");
    }
  } else {
    if (!Number.isSafeInteger(num) || num < 0) {
      throw new Error("num is not a valid integer");
    }
  }
  return BigInt(num);
}
((u1282) => {
  u1282.MAX = u1282(U128_MAX_BIGINT);
  function checkedAdd(x, y) {
    const result = x + y;
    if (result > u1282.MAX) {
      return None;
    }
    return Some(u1282(result));
  }
  u1282.checkedAdd = checkedAdd;
  function checkedAddThrow(x, y) {
    const option = u1282.checkedAdd(x, y);
    if (option.isNone()) {
      throw new Error("checked add overflow");
    }
    return option.unwrap();
  }
  u1282.checkedAddThrow = checkedAddThrow;
  function checkedSub(x, y) {
    const result = x - y;
    if (result < 0n) {
      return None;
    }
    return Some(u1282(result));
  }
  u1282.checkedSub = checkedSub;
  function checkedSubThrow(x, y) {
    const option = u1282.checkedSub(x, y);
    if (option.isNone()) {
      throw new Error("checked sub overflow");
    }
    return option.unwrap();
  }
  u1282.checkedSubThrow = checkedSubThrow;
  function checkedMultiply(x, y) {
    const result = x * y;
    if (result > u1282.MAX) {
      return None;
    }
    return Some(u1282(result));
  }
  u1282.checkedMultiply = checkedMultiply;
  function saturatingAdd(x, y) {
    const result = x + y;
    return result > u1282.MAX ? u1282.MAX : u1282(result);
  }
  u1282.saturatingAdd = saturatingAdd;
  function saturatingMultiply(x, y) {
    const result = x * y;
    return result > u1282.MAX ? u1282.MAX : u1282(result);
  }
  u1282.saturatingMultiply = saturatingMultiply;
  function saturatingSub(x, y) {
    return u1282(x < y ? 0 : x - y);
  }
  u1282.saturatingSub = saturatingSub;
  function decodeVarInt(seekArray) {
    try {
      return Some(tryDecodeVarInt(seekArray));
    } catch (e) {
      return None;
    }
  }
  u1282.decodeVarInt = decodeVarInt;
  function tryDecodeVarInt(seekArray) {
    let result = u1282(0);
    for (let i = 0; i <= 18; i++) {
      const byte = seekArray.readUInt8();
      if (byte === void 0) throw new Error("Unterminated or invalid data");
      const byteBigint = BigInt(byte);
      const value = u1282(byteBigint & 0x7Fn);
      if (i === 18 && (value & 0x7Cn) !== 0n) throw new Error("Overflow");
      result = u1282(result + (value << 7n * BigInt(i)));
      if ((byte & 128) === 0) return result;
    }
    throw new Error("Overlong encoding");
  }
  u1282.tryDecodeVarInt = tryDecodeVarInt;
  function encodeVarInt(value) {
    const bytes = [];
    while (value >> 7n > 0n) {
      bytes.push(Number(value & 0x7Fn) | 128);
      value = u1282(value >> 7n);
    }
    bytes.push(Number(value & 0x7Fn));
    return new Uint8Array(bytes);
  }
  u1282.encodeVarInt = encodeVarInt;
  function tryIntoU64(n) {
    return n > u64.MAX ? None : Some(u64(n));
  }
  u1282.tryIntoU64 = tryIntoU64;
  function tryIntoU32(n) {
    return n > u32.MAX ? None : Some(u32(n));
  }
  u1282.tryIntoU32 = tryIntoU32;
  function tryIntoU8(n) {
    return n > u8.MAX ? None : Some(u8(n));
  }
  u1282.tryIntoU8 = tryIntoU8;
})(u128 || (u128 = {}));

// ../../up/ordpool-space_ordpool-parser/src/rune/src/script.ts
var pushdata;
((pushdata2) => {
  function encodingLength(i) {
    return i < OPS.OP_PUSHDATA1 ? 1 : i <= 255 ? 2 : i <= 65535 ? 3 : 5;
  }
  pushdata2.encodingLength = encodingLength;
  function decode2(array, offset) {
    const dataView = new DataView(array.buffer, array.byteOffset, array.byteLength);
    const opcode = dataView.getUint8(offset);
    let num;
    let size;
    if (opcode < OPS.OP_PUSHDATA1) {
      num = opcode;
      size = 1;
    } else if (opcode === OPS.OP_PUSHDATA1) {
      if (offset + 2 > array.length) return null;
      num = dataView.getUint8(offset + 1);
      size = 2;
    } else if (opcode === OPS.OP_PUSHDATA2) {
      if (offset + 3 > array.length) return null;
      num = dataView.getUint16(offset + 1, true);
      size = 3;
    } else {
      if (offset + 5 > array.length) return null;
      if (opcode !== OPS.OP_PUSHDATA4) throw new Error("Unexpected opcode");
      num = dataView.getUint32(offset + 1, true);
      size = 5;
    }
    return {
      opcode,
      number: num,
      size
    };
  }
  pushdata2.decode = decode2;
})(pushdata || (pushdata = {}));
var OPS = {
  OP_FALSE: 0,
  OP_0: 0,
  OP_PUSHDATA1: 76,
  OP_PUSHDATA2: 77,
  OP_PUSHDATA4: 78,
  OP_1NEGATE: 79,
  OP_RESERVED: 80,
  OP_TRUE: 81,
  OP_1: 81,
  OP_2: 82,
  OP_3: 83,
  OP_4: 84,
  OP_5: 85,
  OP_6: 86,
  OP_7: 87,
  OP_8: 88,
  OP_9: 89,
  OP_10: 90,
  OP_11: 91,
  OP_12: 92,
  OP_13: 93,
  OP_14: 94,
  OP_15: 95,
  OP_16: 96,
  OP_NOP: 97,
  OP_VER: 98,
  OP_IF: 99,
  OP_NOTIF: 100,
  OP_VERIF: 101,
  OP_VERNOTIF: 102,
  OP_ELSE: 103,
  OP_ENDIF: 104,
  OP_VERIFY: 105,
  OP_RETURN: 106,
  OP_TOALTSTACK: 107,
  OP_FROMALTSTACK: 108,
  OP_2DROP: 109,
  OP_2DUP: 110,
  OP_3DUP: 111,
  OP_2OVER: 112,
  OP_2ROT: 113,
  OP_2SWAP: 114,
  OP_IFDUP: 115,
  OP_DEPTH: 116,
  OP_DROP: 117,
  OP_DUP: 118,
  OP_NIP: 119,
  OP_OVER: 120,
  OP_PICK: 121,
  OP_ROLL: 122,
  OP_ROT: 123,
  OP_SWAP: 124,
  OP_TUCK: 125,
  OP_CAT: 126,
  OP_SUBSTR: 127,
  OP_LEFT: 128,
  OP_RIGHT: 129,
  OP_SIZE: 130,
  OP_INVERT: 131,
  OP_AND: 132,
  OP_OR: 133,
  OP_XOR: 134,
  OP_EQUAL: 135,
  OP_EQUALVERIFY: 136,
  OP_RESERVED1: 137,
  OP_RESERVED2: 138,
  OP_1ADD: 139,
  OP_1SUB: 140,
  OP_2MUL: 141,
  OP_2DIV: 142,
  OP_NEGATE: 143,
  OP_ABS: 144,
  OP_NOT: 145,
  OP_0NOTEQUAL: 146,
  OP_ADD: 147,
  OP_SUB: 148,
  OP_MUL: 149,
  OP_DIV: 150,
  OP_MOD: 151,
  OP_LSHIFT: 152,
  OP_RSHIFT: 153,
  OP_BOOLAND: 154,
  OP_BOOLOR: 155,
  OP_NUMEQUAL: 156,
  OP_NUMEQUALVERIFY: 157,
  OP_NUMNOTEQUAL: 158,
  OP_LESSTHAN: 159,
  OP_GREATERTHAN: 160,
  OP_LESSTHANOREQUAL: 161,
  OP_GREATERTHANOREQUAL: 162,
  OP_MIN: 163,
  OP_MAX: 164,
  OP_WITHIN: 165,
  OP_RIPEMD160: 166,
  OP_SHA1: 167,
  OP_SHA256: 168,
  OP_HASH160: 169,
  OP_HASH256: 170,
  OP_CODESEPARATOR: 171,
  OP_CHECKSIG: 172,
  OP_CHECKSIGVERIFY: 173,
  OP_CHECKMULTISIG: 174,
  OP_CHECKMULTISIGVERIFY: 175,
  OP_NOP1: 176,
  OP_NOP2: 177,
  OP_CHECKLOCKTIMEVERIFY: 177,
  OP_NOP3: 178,
  OP_CHECKSEQUENCEVERIFY: 178,
  OP_NOP4: 179,
  OP_NOP5: 180,
  OP_NOP6: 181,
  OP_NOP7: 182,
  OP_NOP8: 183,
  OP_NOP9: 184,
  OP_NOP10: 185,
  OP_CHECKSIGADD: 186,
  OP_PUBKEYHASH: 253,
  OP_PUBKEY: 254,
  OP_INVALIDOPCODE: 255
};
var opcodes = OPS;
var script;
((script2) => {
  function* decompile(array) {
    let i = 0;
    while (i < array.length) {
      const opcode = array[i];
      if (opcode >= OPS.OP_0 && opcode <= OPS.OP_PUSHDATA4) {
        const d = pushdata.decode(array, i);
        if (d === null) return false;
        i += d.size;
        if (i + d.number > array.length) return false;
        const data2 = array.subarray(i, i + d.number);
        i += d.number;
        yield data2;
      } else {
        yield opcode;
        i += 1;
      }
    }
    return true;
  }
  script2.decompile = decompile;
})(script || (script = {}));

// ../../up/ordpool-space_ordpool-parser/src/rune/src/constants.ts
var MAX_DIVISIBILITY = u8(38);
var RESERVED = u128(6402364363415443603228541259936211926n);
var SUBSIDY_HALVING_INTERVAL = 21e4;
var OP_RETURN = opcodes.OP_RETURN;
var MAGIC_NUMBER = opcodes.OP_13;

// ../../up/ordpool-space_ordpool-parser/src/rune/src/etching.ts
var Etching = class {
  constructor(divisibility, rune, spacers, symbol, terms, premine, turbo) {
    this.divisibility = divisibility;
    this.rune = rune;
    this.spacers = spacers;
    this.terms = terms;
    this.premine = premine;
    this.turbo = turbo;
    this.symbol = symbol.andThen((value) => {
      const codePoint = value.codePointAt(0);
      return codePoint !== void 0 ? Some(String.fromCodePoint(codePoint)) : None;
    });
  }
  symbol;
  get supply() {
    const premine = this.premine.unwrapOr(u128(0));
    const cap = this.terms.andThen((terms) => terms.cap).unwrapOr(u128(0));
    const amount = this.terms.andThen((terms) => terms.amount).unwrapOr(u128(0));
    return u128.checkedMultiply(cap, amount).andThen((multiplyResult) => u128.checkedAdd(premine, multiplyResult));
  }
};

// ../../up/ordpool-space_ordpool-parser/src/rune/src/flag.ts
var Flag = /* @__PURE__ */ ((Flag2) => {
  Flag2[Flag2["ETCHING"] = 0] = "ETCHING";
  Flag2[Flag2["TERMS"] = 1] = "TERMS";
  Flag2[Flag2["TURBO"] = 2] = "TURBO";
  Flag2[Flag2["CENOTAPH"] = 127] = "CENOTAPH";
  return Flag2;
})(Flag || {});
((Flag2) => {
  function mask(flag) {
    return u128(1n << BigInt(flag));
  }
  Flag2.mask = mask;
  function take(flags, flag) {
    const mask2 = Flag2.mask(flag);
    const set = (flags & mask2) !== 0n;
    return { set, flags: set ? u128(flags - mask2) : flags };
  }
  Flag2.take = take;
})(Flag || (Flag = {}));

// ../../up/ordpool-space_ordpool-parser/src/rune/src/edict.ts
var Edict;
((Edict2) => {
  function fromIntegers(numOutputs, id, amount, output) {
    if (id.block === 0n && id.tx > 0n) {
      return None;
    }
    const optionOutputU32 = u128.tryIntoU32(output);
    if (optionOutputU32.isNone()) {
      return None;
    }
    const outputU32 = optionOutputU32.unwrap();
    if (outputU32 > numOutputs) {
      return None;
    }
    return Some({ id, amount, output: outputU32 });
  }
  Edict2.fromIntegers = fromIntegers;
})(Edict || (Edict = {}));

// ../../up/ordpool-space_ordpool-parser/src/rune/src/runeid.ts
var RuneId = class _RuneId {
  constructor(block, tx) {
    this.block = block;
    this.tx = tx;
  }
  static new(block, tx) {
    const id = new _RuneId(block, tx);
    if (id.block === 0n && id.tx > 0) {
      return None;
    }
    return Some(id);
  }
  static sort(runeIds) {
    return [...runeIds].sort((x, y) => Number(x.block - y.block || x.tx - y.tx));
  }
  delta(next) {
    const optionBlock = u64.checkedSub(next.block, this.block);
    if (optionBlock.isNone()) {
      return None;
    }
    const block = optionBlock.unwrap();
    let tx;
    if (block === 0n) {
      const optionTx = u32.checkedSub(next.tx, this.tx);
      if (optionTx.isNone()) {
        return None;
      }
      tx = optionTx.unwrap();
    } else {
      tx = next.tx;
    }
    return Some([u128(block), u128(tx)]);
  }
  next(block, tx) {
    const optionBlock = u128.tryIntoU64(block);
    const optionTx = u128.tryIntoU32(tx);
    if (optionBlock.isNone() || optionTx.isNone()) {
      return None;
    }
    const blockU64 = optionBlock.unwrap();
    const txU32 = optionTx.unwrap();
    const nextBlock = u64.checkedAdd(this.block, blockU64);
    if (nextBlock.isNone()) {
      return None;
    }
    let nextTx;
    if (blockU64 === 0n) {
      const optionAdd = u32.checkedAdd(this.tx, txU32);
      if (optionAdd.isNone()) {
        return None;
      }
      nextTx = optionAdd.unwrap();
    } else {
      nextTx = txU32;
    }
    return _RuneId.new(nextBlock.unwrap(), nextTx);
  }
  toString() {
    return `${this.block}:${this.tx}`;
  }
  static fromString(s) {
    const parts = s.split(":");
    if (parts.length !== 2) {
      throw new Error(`invalid rune ID: ${s}`);
    }
    const [block, tx] = parts;
    if (!/^\d+$/.test(block) || !/^\d+$/.test(tx)) {
      throw new Error(`invalid rune ID: ${s}`);
    }
    return new _RuneId(u64(BigInt(block)), u32(BigInt(tx)));
  }
};

// ../../up/ordpool-space_ordpool-parser/src/rune/src/tag.ts
var Tag = /* @__PURE__ */ ((Tag2) => {
  Tag2[Tag2["BODY"] = 0] = "BODY";
  Tag2[Tag2["FLAGS"] = 2] = "FLAGS";
  Tag2[Tag2["RUNE"] = 4] = "RUNE";
  Tag2[Tag2["PREMINE"] = 6] = "PREMINE";
  Tag2[Tag2["CAP"] = 8] = "CAP";
  Tag2[Tag2["AMOUNT"] = 10] = "AMOUNT";
  Tag2[Tag2["HEIGHT_START"] = 12] = "HEIGHT_START";
  Tag2[Tag2["HEIGHT_END"] = 14] = "HEIGHT_END";
  Tag2[Tag2["OFFSET_START"] = 16] = "OFFSET_START";
  Tag2[Tag2["OFFSET_END"] = 18] = "OFFSET_END";
  Tag2[Tag2["MINT"] = 20] = "MINT";
  Tag2[Tag2["POINTER"] = 22] = "POINTER";
  Tag2[Tag2["CENOTAPH"] = 126] = "CENOTAPH";
  Tag2[Tag2["DIVISIBILITY"] = 1] = "DIVISIBILITY";
  Tag2[Tag2["SPACERS"] = 3] = "SPACERS";
  Tag2[Tag2["SYMBOL"] = 5] = "SYMBOL";
  Tag2[Tag2["PROTOCOL"] = 16383] = "PROTOCOL";
  Tag2[Tag2["NOP"] = 127] = "NOP";
  return Tag2;
})(Tag || {});
((Tag2) => {
  function take(tag, fields, n, withFn) {
    const field = fields.get(u128(tag));
    if (field === void 0) {
      return None;
    }
    const values = [];
    for (const i of [...Array(n).keys()]) {
      if (field[i] === void 0) {
        return None;
      }
      values[i] = field[i];
    }
    const optionValue = withFn(values);
    if (optionValue.isNone()) {
      return None;
    }
    field.splice(0, n);
    if (field.length === 0) {
      fields.delete(u128(tag));
    }
    return Some(optionValue.unwrap());
  }
  Tag2.take = take;
  function takeAll(tag, fields) {
    const field = fields.get(u128(tag));
    if (field === void 0 || field.length === 0) {
      return [];
    }
    const values = field.slice();
    fields.delete(u128(tag));
    return values;
  }
  Tag2.takeAll = takeAll;
})(Tag || (Tag = {}));

// ../../up/ordpool-space_ordpool-parser/src/rune/src/message.ts
var Message = class _Message {
  constructor(flaws, edicts, fields) {
    this.flaws = flaws;
    this.edicts = edicts;
    this.fields = fields;
  }
  static fromIntegers(numOutputs, payload) {
    const edicts = [];
    const fields = /* @__PURE__ */ new Map();
    const flaws = [];
    for (const i of [...Array(Math.ceil(payload.length / 2)).keys()].map((n) => n * 2)) {
      const tag = payload[i];
      if (u128(0 /* BODY */) === tag) {
        let id = new RuneId(u64(0), u32(0));
        const chunkSize = 4;
        const body = payload.slice(i + 1);
        for (let j = 0; j < body.length; j += chunkSize) {
          const chunk = body.slice(j, j + chunkSize);
          if (chunk.length !== chunkSize) {
            flaws.push(5 /* TRAILING_INTEGERS */);
            break;
          }
          const optionNext = id.next(chunk[0], chunk[1]);
          if (optionNext.isNone()) {
            flaws.push(1 /* EDICT_RUNE_ID */);
            break;
          }
          const next = optionNext.unwrap();
          const optionEdict = Edict.fromIntegers(numOutputs, next, chunk[2], chunk[3]);
          if (optionEdict.isNone()) {
            flaws.push(0 /* EDICT_OUTPUT */);
            break;
          }
          const edict = optionEdict.unwrap();
          id = next;
          edicts.push(edict);
        }
        break;
      }
      const value = payload[i + 1];
      if (value === void 0) {
        flaws.push(6 /* TRUNCATED_FIELD */);
        break;
      }
      const values = fields.get(tag) ?? [];
      values.push(value);
      fields.set(tag, values);
    }
    return new _Message(flaws, edicts, fields);
  }
};

// ../../up/ordpool-space_ordpool-parser/src/rune/src/network.ts
var Network = /* @__PURE__ */ ((Network2) => {
  Network2[Network2["MAINNET"] = 0] = "MAINNET";
  Network2[Network2["SIGNET"] = 1] = "SIGNET";
  Network2[Network2["TESTNET"] = 2] = "TESTNET";
  Network2[Network2["REGTEST"] = 3] = "REGTEST";
  Network2[Network2["FRACTAL"] = 4] = "FRACTAL";
  return Network2;
})(Network || {});
((Network2) => {
  function getFirstRuneHeight(chain) {
    switch (chain) {
      case 0 /* MAINNET */:
        return SUBSIDY_HALVING_INTERVAL * 4;
      case 3 /* REGTEST */:
        return SUBSIDY_HALVING_INTERVAL * 0;
      case 1 /* SIGNET */:
        return SUBSIDY_HALVING_INTERVAL * 0;
      case 2 /* TESTNET */:
        return SUBSIDY_HALVING_INTERVAL * 12;
      case 4 /* FRACTAL */:
        return SUBSIDY_HALVING_INTERVAL / 10;
    }
  }
  Network2.getFirstRuneHeight = getFirstRuneHeight;
})(Network || (Network = {}));

// ../../up/ordpool-space_ordpool-parser/src/rune/src/rune.ts
var Rune = class _Rune {
  constructor(value) {
    this.value = value;
  }
  static STEPS = [
    u128(0n),
    u128(26n),
    u128(702n),
    u128(18278n),
    u128(475254n),
    u128(12356630n),
    u128(321272406n),
    u128(8353082582n),
    u128(217180147158n),
    u128(5646683826134n),
    u128(146813779479510n),
    u128(3817158266467286n),
    u128(99246114928149462n),
    u128(2580398988131886038n),
    u128(67090373691429037014n),
    u128(1744349715977154962390n),
    u128(45353092615406029022166n),
    u128(1179180408000556754576342n),
    u128(30658690608014475618984918n),
    u128(797125955808376366093607894n),
    u128(20725274851017785518433805270n),
    u128(538857146126462423479278937046n),
    u128(14010285799288023010461252363222n),
    u128(364267430781488598271992561443798n),
    u128(9470953200318703555071806597538774n),
    u128(246244783208286292431866971536008150n),
    u128(6402364363415443603228541259936211926n),
    u128(166461473448801533683942072758341510102n)
  ];
  static getMinimumAtHeight(chain, height) {
    let offset = u128.saturatingAdd(height, u128(1));
    const INTERVAL = u128(SUBSIDY_HALVING_INTERVAL / 12);
    let startSubsidyInterval = u128(Network.getFirstRuneHeight(chain));
    let endSubsidyInterval = u128.saturatingAdd(
      startSubsidyInterval,
      u128(SUBSIDY_HALVING_INTERVAL)
    );
    if (offset < startSubsidyInterval) {
      return new _Rune(_Rune.STEPS[12]);
    }
    if (offset >= endSubsidyInterval) {
      return new _Rune(u128(0));
    }
    let progress = u128.saturatingSub(offset, startSubsidyInterval);
    let length = u128.saturatingSub(u128(12n), u128(progress / INTERVAL));
    let lengthNumber = Number(length & u128(u32.MAX));
    let endStepInterval = _Rune.STEPS[lengthNumber];
    let startStepInterval = _Rune.STEPS[lengthNumber - 1];
    let remainder = u128(progress % INTERVAL);
    return new _Rune(
      u128(endStepInterval - (endStepInterval - startStepInterval) * remainder / INTERVAL)
    );
  }
  get reserved() {
    return this.value >= RESERVED;
  }
  toString() {
    let n = this.value;
    if (n === u128.MAX) {
      return "BCGDENLQRQWDSLRUGSNLBTMFIJAV";
    }
    n = u128(n + 1n);
    let symbol = "";
    while (n > 0) {
      symbol = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Number((n - 1n) % 26n)] + symbol;
      n = u128((n - 1n) / 26n);
    }
    return symbol;
  }
  static fromString(s) {
    let x = u128(0);
    for (const i of [...Array(s.length).keys()]) {
      const c = s[i];
      if (i > 0) {
        x = u128(x + 1n);
      }
      x = u128.checkedMultiply(x, u128(26)).unwrap();
      if ("A" <= c && c <= "Z") {
        x = u128.checkedAdd(x, u128(c.charCodeAt(0) - "A".charCodeAt(0))).unwrap();
      } else {
        throw new Error(`invalid character in rune name: ${c}`);
      }
    }
    return new _Rune(x);
  }
  get commitment() {
    const bytes = new Uint8Array(16);
    const view = new DataView(bytes.buffer);
    view.setBigUint64(0, 0xffffffffffffffffn & this.value, true);
    view.setBigUint64(8, this.value >> 64n, true);
    let end = bytes.length;
    while (end > 0 && bytes.at(end - 1) === 0) {
      end--;
    }
    return bytes.subarray(0, end);
  }
};

// ../../up/ordpool-space_ordpool-parser/src/rune/src/runestone.ts
var MAX_SPACERS = 134217727;
function symbolFromCodePoint(codePoint) {
  if (codePoint >= 55296 && codePoint <= 57343) {
    return None;
  }
  try {
    return Some(String.fromCodePoint(codePoint));
  } catch (e) {
    return None;
  }
}
var Runestone = class _Runestone {
  constructor(mint, pointer, edicts, etching, protocol = []) {
    this.mint = mint;
    this.pointer = pointer;
    this.edicts = edicts;
    this.etching = etching;
    this.protocol = protocol;
  }
  type = "runestone";
  static decipher(transaction) {
    const optionPayload = _Runestone.payload(transaction);
    if (optionPayload.isNone()) {
      return None;
    }
    const payload = optionPayload.unwrap();
    if (!ArrayBuffer.isView(payload)) {
      return Some(new Cenotaph([payload]));
    }
    const optionIntegers = _Runestone.integers(payload);
    if (optionIntegers.isNone()) {
      return Some(new Cenotaph([9 /* VARINT */]));
    }
    const { flaws, edicts, fields } = Message.fromIntegers(
      transaction.vout.length,
      optionIntegers.unwrap()
    );
    let flags = Tag.take(2 /* FLAGS */, fields, 1, ([value]) => Some(value)).unwrapOr(u128(0));
    const etchingResult = Flag.take(flags, 0 /* ETCHING */);
    const etchingFlag = etchingResult.set;
    flags = etchingResult.flags;
    const etching = etchingFlag ? (() => {
      const divisibility = Tag.take(
        1 /* DIVISIBILITY */,
        fields,
        1,
        ([value]) => u128.tryIntoU8(value).andThen((value2) => value2 <= MAX_DIVISIBILITY ? Some(value2) : None)
      );
      const rune = Tag.take(4 /* RUNE */, fields, 1, ([value]) => Some(new Rune(value)));
      const spacers = Tag.take(
        3 /* SPACERS */,
        fields,
        1,
        ([value]) => u128.tryIntoU32(value).andThen((value2) => value2 <= MAX_SPACERS ? Some(value2) : None)
      );
      const symbol = Tag.take(
        5 /* SYMBOL */,
        fields,
        1,
        ([value]) => u128.tryIntoU32(value).andThen((value2) => symbolFromCodePoint(Number(value2)))
      );
      const termsResult = Flag.take(flags, 1 /* TERMS */);
      const termsFlag = termsResult.set;
      flags = termsResult.flags;
      const terms = termsFlag ? (() => {
        const amount = Tag.take(10 /* AMOUNT */, fields, 1, ([value]) => Some(value));
        const cap = Tag.take(8 /* CAP */, fields, 1, ([value]) => Some(value));
        const offset = [
          Tag.take(16 /* OFFSET_START */, fields, 1, ([value]) => u128.tryIntoU64(value)),
          Tag.take(18 /* OFFSET_END */, fields, 1, ([value]) => u128.tryIntoU64(value))
        ];
        const height = [
          Tag.take(12 /* HEIGHT_START */, fields, 1, ([value]) => u128.tryIntoU64(value)),
          Tag.take(14 /* HEIGHT_END */, fields, 1, ([value]) => u128.tryIntoU64(value))
        ];
        return Some({ amount, cap, offset, height });
      })() : None;
      const premine = Tag.take(6 /* PREMINE */, fields, 1, ([value]) => Some(value));
      const turboResult = Flag.take(flags, 2 /* TURBO */);
      const turbo = turboResult.set;
      flags = turboResult.flags;
      return Some(new Etching(divisibility, rune, spacers, symbol, terms, premine, turbo));
    })() : None;
    const mint = Tag.take(20 /* MINT */, fields, 2, ([block, tx]) => {
      const optionBlockU64 = u128.tryIntoU64(block);
      const optionTxU32 = u128.tryIntoU32(tx);
      if (optionBlockU64.isNone() || optionTxU32.isNone()) {
        return None;
      }
      return RuneId.new(optionBlockU64.unwrap(), optionTxU32.unwrap());
    });
    const pointer = Tag.take(
      22 /* POINTER */,
      fields,
      1,
      ([value]) => u128.tryIntoU32(value).andThen((value2) => value2 < transaction.vout.length ? Some(value2) : None)
    );
    if (etching.map((etching2) => etching2.supply.isNone()).unwrapOr(false)) {
      flaws.push(4 /* SUPPLY_OVERFLOW */);
    }
    if (flags !== 0n) {
      flaws.push(8 /* UNRECOGNIZED_FLAG */);
    }
    const protocol = Tag.takeAll(16383 /* PROTOCOL */, fields);
    if ([...fields.keys()].find((tag) => tag % 2n === 0n) !== void 0) {
      flaws.push(7 /* UNRECOGNIZED_EVEN_TAG */);
    }
    if (flaws.length !== 0) {
      return Some(
        new Cenotaph(
          flaws,
          etching.andThen((etching2) => etching2.rune),
          mint
        )
      );
    }
    return Some(new _Runestone(mint, pointer, edicts, etching, protocol));
  }
  static payload(transaction) {
    for (const output of transaction.vout) {
      const instructions2 = script.decompile(hexToBytes(output.scriptpubkey));
      if (instructions2 === null) {
        throw new Error("unable to decompile");
      }
      let nextInstructionResult = instructions2.next();
      if (nextInstructionResult.done || nextInstructionResult.value !== OP_RETURN) {
        continue;
      }
      nextInstructionResult = instructions2.next();
      if (nextInstructionResult.done || ArrayBuffer.isView(nextInstructionResult.value) || nextInstructionResult.value !== MAGIC_NUMBER) {
        continue;
      }
      let payloads = [];
      do {
        nextInstructionResult = instructions2.next();
        if (nextInstructionResult.done) {
          const decodedSuccessfully = nextInstructionResult.value;
          if (!decodedSuccessfully) {
            return Some(2 /* INVALID_SCRIPT */);
          }
          break;
        }
        const instruction = nextInstructionResult.value;
        if (ArrayBuffer.isView(instruction)) {
          payloads.push(instruction);
        } else {
          return Some(3 /* OPCODE */);
        }
      } while (true);
      return Some(concatUint8Arrays(payloads));
    }
    return None;
  }
  static integers(payload) {
    const integers = [];
    const seekArray = new SeekArray(payload);
    while (!seekArray.isFinished()) {
      const optionInt = u128.decodeVarInt(seekArray);
      if (optionInt.isNone()) {
        return None;
      }
      integers.push(optionInt.unwrap());
    }
    return Some(integers);
  }
};

// ../../up/ordpool-space_ordpool-parser/src/alkanes/alkanes-parser.service.helper.ts
var ALKANES_PROTOCOL_TAG = 1n;
var ALKANE_SELECTOR_INITIALIZE = 0;
var ALKANE_SELECTOR_UPGRADE = 1;
var ALKANE_SELECTOR_MINT = 77;
var ALKANE_SELECTOR_COLLECT_FEES = 78;
var ALKANE_SELECTOR_NAME = 99;
var ALKANE_SELECTOR_SYMBOL = 100;
var ALKANE_SELECTOR_TOTAL_SUPPLY = 101;
var ALKANE_SELECTOR_LABELS = Object.freeze({
  [ALKANE_SELECTOR_INITIALIZE]: "initialize",
  [ALKANE_SELECTOR_UPGRADE]: "upgrade",
  [ALKANE_SELECTOR_MINT]: "mint",
  [ALKANE_SELECTOR_COLLECT_FEES]: "collectFees",
  [ALKANE_SELECTOR_NAME]: "name",
  [ALKANE_SELECTOR_SYMBOL]: "symbol",
  [ALKANE_SELECTOR_TOTAL_SUPPLY]: "totalSupply"
});
function snapTo15Bytes(value) {
  const out = new Uint8Array(15);
  let v = value;
  for (let i = 0; i < 15; i++) {
    out[i] = Number(v & 0xffn);
    v >>= 8n;
  }
  return out;
}
function protocolFieldToBytes(protocol) {
  const result = new Uint8Array(protocol.length * 15);
  for (let i = 0; i < protocol.length; i++) {
    result.set(snapTo15Bytes(protocol[i]), i * 15);
  }
  return result;
}
function decodeProtostoneU128Stream(values) {
  if (values.length === 0) {
    return [];
  }
  const bytes = protocolFieldToBytes(values);
  const decoded = Runestone.integers(bytes);
  return decoded.isNone() ? [] : decoded.unwrap();
}
var ALKANES_GENESIS_HEIGHT = 88e4;
function isAlkanesActive(blockHeight) {
  if (blockHeight === void 0 || blockHeight === null) {
    return true;
  }
  return blockHeight >= ALKANES_GENESIS_HEIGHT;
}
function* walkProtostones(stream) {
  const protostones = [];
  let i = 0;
  while (i < stream.length) {
    const tag = stream[i];
    if (tag === 0n) {
      break;
    }
    if (i + 1 >= stream.length) {
      break;
    }
    const length = stream[i + 1];
    const start = i + 2;
    const end = start + Number(length);
    if (end > stream.length) {
      return;
    }
    protostones.push({ tag, payload: stream.slice(start, end) });
    i = end;
  }
  yield* protostones;
}
function protostoneProtocolTags(protocol) {
  const tags = [];
  for (const { tag } of walkProtostones(decodeProtostoneU128Stream(protocol))) {
    tags.push(tag);
  }
  return tags;
}
function hasAlkanesProtostone(protocol) {
  if (!protocol || protocol.length === 0) {
    return false;
  }
  for (const { tag } of walkProtostones(decodeProtostoneU128Stream(protocol))) {
    if (tag === ALKANES_PROTOCOL_TAG) {
      return true;
    }
  }
  return false;
}

// ../../up/ordpool-space_ordpool-parser/src/rune/src/spacedrune.ts
var SpacedRune = class {
  constructor(rune, spacers) {
    this.rune = rune;
    this.spacers = spacers;
  }
  toString() {
    const rune = this.rune.toString();
    let i = 0;
    let result = "";
    for (const c of rune) {
      result += c;
      if (i < rune.length - 1 && (this.spacers & 1 << i) !== 0) {
        result += "\u2022";
      }
      i++;
    }
    return result;
  }
};

// ../../up/ordpool-space_ordpool-parser/src/rune/index.ts
function getFlawString(flaw) {
  switch (flaw) {
    case 0 /* EDICT_OUTPUT */:
      return "edict_output";
    case 1 /* EDICT_RUNE_ID */:
      return "edict_rune_id";
    case 2 /* INVALID_SCRIPT */:
      return "invalid_script";
    case 3 /* OPCODE */:
      return "opcode";
    case 4 /* SUPPLY_OVERFLOW */:
      return "supply_overflow";
    case 5 /* TRAILING_INTEGERS */:
      return "trailing_integers";
    case 6 /* TRUNCATED_FIELD */:
      return "truncated_field";
    case 7 /* UNRECOGNIZED_EVEN_TAG */:
      return "unrecognized_even_tag";
    case 8 /* UNRECOGNIZED_FLAG */:
      return "unrecognized_flag";
    case 9 /* VARINT */:
      return "varint";
  }
}
function isRunestone(artifact) {
  return !("flaws" in artifact);
}
function tryDecodeRunestone(tx) {
  const optionArtifact = Runestone.decipher(tx);
  if (optionArtifact.isNone()) {
    return null;
  }
  const artifact = optionArtifact.unwrap();
  if (artifact.type === "runestone") {
    const runestone = artifact;
    const etching = () => runestone.etching.unwrap();
    const terms = () => etching().terms.unwrap();
    return {
      ...runestone.etching.isSome() ? {
        etching: {
          ...etching().divisibility.isSome() ? { divisibility: etching().divisibility.map(Number).unwrap() } : {},
          ...etching().premine.isSome() ? { premine: etching().premine.unwrap() } : {},
          ...etching().rune.isSome() ? {
            runeName: new SpacedRune(
              etching().rune.unwrap(),
              etching().spacers.map(Number).unwrapOr(0)
            ).toString()
          } : {},
          ...etching().symbol.isSome() ? { symbol: etching().symbol.unwrap() } : {},
          ...etching().terms.isSome() ? {
            terms: {
              ...terms().amount.isSome() ? { amount: terms().amount.unwrap() } : {},
              ...terms().cap.isSome() ? { cap: terms().cap.unwrap() } : {},
              ...terms().height.find((option) => option.isSome()) ? {
                height: {
                  ...terms().height[0].isSome() ? { start: terms().height[0].unwrap() } : {},
                  ...terms().height[1].isSome() ? { end: terms().height[1].unwrap() } : {}
                }
              } : {},
              ...terms().offset.find((option) => option.isSome()) ? {
                offset: {
                  ...terms().offset[0].isSome() ? { start: terms().offset[0].unwrap() } : {},
                  ...terms().offset[1].isSome() ? { end: terms().offset[1].unwrap() } : {}
                }
              } : {}
            }
          } : {},
          turbo: etching().turbo
        }
      } : {},
      ...runestone.mint.isSome() ? {
        mint: {
          block: runestone.mint.unwrap().block,
          tx: Number(runestone.mint.unwrap().tx)
        }
      } : {},
      ...runestone.pointer.isSome() ? { pointer: Number(runestone.pointer.unwrap()) } : {},
      ...runestone.edicts.length ? {
        edicts: runestone.edicts.map((edict) => ({
          id: {
            block: edict.id.block,
            tx: Number(edict.id.tx)
          },
          amount: edict.amount,
          output: Number(edict.output)
        }))
      } : {},
      ...runestone.protocol.length ? { protocol: runestone.protocol.map((v) => BigInt(v)) } : {}
    };
  } else {
    const cenotaph = artifact;
    return {
      flaws: cenotaph.flaws.map(getFlawString),
      ...cenotaph.etching.isSome() ? { etching: cenotaph.etching.unwrap().toString() } : {},
      ...cenotaph.mint.isSome() ? { mint: { block: cenotaph.mint.unwrap().block, tx: Number(cenotaph.mint.unwrap().tx) } } : {}
    };
  }
}

// ../../up/ordpool-space_ordpool-parser/src/types/digital-artifact.ts
var DigitalArtifactType = /* @__PURE__ */ ((DigitalArtifactType2) => {
  DigitalArtifactType2["Inscription"] = "Inscription";
  DigitalArtifactType2["Src20"] = "Src20";
  DigitalArtifactType2["Stamp"] = "Stamp";
  DigitalArtifactType2["Src721"] = "Src721";
  DigitalArtifactType2["Src101"] = "Src101";
  DigitalArtifactType2["Cat21"] = "Cat21";
  DigitalArtifactType2["Runestone"] = "Runestone";
  DigitalArtifactType2["Atomical"] = "Atomical";
  DigitalArtifactType2["Labitbu"] = "Labitbu";
  DigitalArtifactType2["Counterparty"] = "Counterparty";
  return DigitalArtifactType2;
})(DigitalArtifactType || {});

// ../../up/ordpool-space_ordpool-parser/src/rune/rune-parser.service.helper.ts
function removeSpacers(runeName) {
  return runeName.replace(/•/g, "");
}
var RuneFlaw = /* @__PURE__ */ ((RuneFlaw2) => {
  RuneFlaw2["NO_RUNE_ETCHING_PROVIDED"] = "NoRuneEtchingProvided";
  RuneFlaw2["INVALID_RUNE_ETCHING_SPEC"] = "InvalidRuneEtchingSpec";
  RuneFlaw2["INVALID_RUNE_NAME"] = "InvalidRuneName";
  RuneFlaw2["RESERVED_RUNE_NAME"] = "ReservedRuneName";
  RuneFlaw2["RUNE_NOT_UNLOCKED"] = "RuneNotUnlocked";
  RuneFlaw2["COMMITMENT_NOT_FOUND"] = "CommitmentNotFound";
  RuneFlaw2["INPUT_NOT_TAPROOT"] = "InputNotTaproot";
  RuneFlaw2["COMMITMENT_TOO_RECENT"] = "CommitmentTooRecent";
  return RuneFlaw2;
})(RuneFlaw || {});
function isValidRuneName(cleanedRuneName) {
  try {
    Rune.fromString(cleanedRuneName);
  } catch {
    return false;
  }
  return true;
}
function isReservedRuneName(cleanedRuneName) {
  const rune = Rune.fromString(cleanedRuneName);
  return rune.reserved;
}
function isRuneNameUnlocked(cleanedRuneName, blockHeight, network) {
  const firstRuneHeight = Network.getFirstRuneHeight(network);
  if (blockHeight < firstRuneHeight) {
    return false;
  }
  const rune = Rune.fromString(cleanedRuneName);
  const minimumRune = Rune.getMinimumAtHeight(network, u128(BigInt(blockHeight)));
  return rune.value >= minimumRune.value;
}
function getUnlockedRuneNameRange(blockHeight, network) {
  const minRuneAtPreviousBlock = Rune.getMinimumAtHeight(network, u128(BigInt(blockHeight - 1)));
  if (minRuneAtPreviousBlock.value === 0n) {
    return { from: null, to: null };
  }
  const fromRune = new Rune(u128(minRuneAtPreviousBlock.value - 1n));
  const minRuneAtBlock = Rune.getMinimumAtHeight(network, u128(BigInt(blockHeight)));
  if (minRuneAtBlock.value === minRuneAtPreviousBlock.value) {
    return { from: null, to: null };
  }
  return {
    from: fromRune.toString(),
    to: minRuneAtBlock.toString()
  };
}
function commitmentHasAtLeast6Confirmations(transactionBlockHeight, commitmentBlockHeight) {
  if (!transactionBlockHeight || !commitmentBlockHeight) {
    return true;
  }
  const hasAtLeast6Confirmations = transactionBlockHeight - commitmentBlockHeight >= 5;
  return hasAtLeast6Confirmations;
}
function isTaprootPrevoutType(scriptpubkeyType) {
  return scriptpubkeyType === "v1_p2tr" || scriptpubkeyType === "unknown";
}
function isUncommonGoodsMint(runestone) {
  return runestone?.mint?.block === 1n && runestone?.mint?.tx === 0;
}
function validateRuneEtchingSpec(spec) {
  const errors = [];
  if (spec.premine !== void 0) {
    if (typeof spec.premine !== "bigint" || spec.premine < 0n || spec.premine > U128_MAX_BIGINT) {
      errors.push(`Invalid premine: Must be a bigint between 0 and ${U128_MAX_BIGINT}.`);
    }
  }
  if (spec.divisibility !== void 0) {
    if (!Number.isInteger(spec.divisibility) || spec.divisibility < 0 || spec.divisibility > 255) {
      errors.push("Invalid divisibility: Must be an integer between 0 and 255.");
    }
  }
  if (spec.terms) {
    const { cap, amount, offset, height } = spec.terms;
    if (cap !== void 0 && (typeof cap !== "bigint" || cap < 0n || cap > U128_MAX_BIGINT)) {
      errors.push(`Invalid cap: Must be a bigint between 0 and ${U128_MAX_BIGINT}.`);
    }
    if (amount !== void 0 && (typeof amount !== "bigint" || amount < 0n || amount > U128_MAX_BIGINT)) {
      errors.push(`Invalid amount: Must be a bigint between 0 and ${U128_MAX_BIGINT}.`);
    }
    if (offset) {
      const { start, end } = offset;
      if (start !== void 0 && (typeof start !== "bigint" || start < 0n || start > U64_MAX_BIGINT)) {
        errors.push(`Invalid offset.start: Must be a bigint between 0 and ${U64_MAX_BIGINT}.`);
      }
      if (end !== void 0 && (typeof end !== "bigint" || end < 0n || end > U64_MAX_BIGINT)) {
        errors.push(`Invalid offset.end: Must be a bigint between 0 and ${U64_MAX_BIGINT}.`);
      }
    }
    if (height) {
      const { start, end } = height;
      if (start !== void 0 && (typeof start !== "bigint" || start < 0n || start > U64_MAX_BIGINT)) {
        errors.push(`Invalid height.start: Must be a bigint between 0 and ${U64_MAX_BIGINT}.`);
      }
      if (end !== void 0 && (typeof end !== "bigint" || end < 0n || end > U64_MAX_BIGINT)) {
        errors.push(`Invalid height.end: Must be a bigint between 0 and ${U64_MAX_BIGINT}.`);
      }
    }
  }
  if (spec.symbol !== void 0) {
    if (typeof spec.symbol !== "string" || [...spec.symbol].length !== 1) {
      errors.push("Invalid symbol: Must be a single Unicode character.");
    }
  }
  return { valid: errors.length === 0, errors };
}
function sanitizeU8(value) {
  if (value === void 0 || !Number.isInteger(value) || value < 0 || value > Number(U8_MAX_BIGINT)) {
    return null;
  }
  return value;
}
function sanitizeU64(value) {
  return sanitizeUintUpTo(value, U64_MAX_BIGINT);
}
function sanitizeU128(value) {
  return sanitizeUintUpTo(value, U128_MAX_BIGINT);
}
function sanitizeUintUpTo(value, max) {
  if (value === void 0) {
    return null;
  }
  if (typeof value === "string") {
    if (!/^\d+$/.test(value)) {
      return null;
    }
    value = BigInt(value);
  }
  if (typeof value === "number") {
    try {
      value = BigInt(value);
    } catch {
      return null;
    }
  }
  if (typeof value === "bigint") {
    if (value < 0n || value > max) {
      return null;
    }
    return value;
  }
  return null;
}

// ../../up/ordpool-space_ordpool-parser/src/lib/transaction-shape.ts
function detectTransactionShape(tx) {
  if (!tx || typeof tx !== "object") {
    return "unknown";
  }
  const txObj = tx;
  const vin0 = Array.isArray(txObj.vin) ? txObj.vin[0] : void 0;
  const vout0 = Array.isArray(txObj.vout) ? txObj.vout[0] : void 0;
  if (vin0 && typeof vin0 === "object") {
    if ("scriptSig" in vin0 && typeof vin0.scriptSig === "object") {
      return "bitcoind-rpc";
    }
    if (typeof vin0.coinbase === "string") {
      return "bitcoind-rpc";
    }
    if ("txinwitness" in vin0) {
      return "bitcoind-rpc";
    }
  }
  if (vout0 && typeof vout0 === "object" && typeof vout0.scriptPubKey === "object") {
    return "bitcoind-rpc";
  }
  if (vin0 && typeof vin0 === "object") {
    if (vin0.is_coinbase === true) {
      return "esplora";
    }
    if (typeof vin0.scriptsig === "string") {
      return "esplora";
    }
  }
  if (vout0 && typeof vout0 === "object" && typeof vout0.scriptpubkey === "string") {
    return "esplora";
  }
  return "unknown";
}
function assertEsploraShape(tx, callerName = "parser") {
  if (detectTransactionShape(tx) === "bitcoind-rpc") {
    throw new Error(
      `${callerName}: received Bitcoin Core RPC verbose tx shape (vin[].txinwitness / scriptSig object / vout[].scriptPubKey object), expected the Esplora shape (vin[].witness / scriptsig string / vout[].scriptpubkey string). Convert via your bitcoin-api's $convertTransaction() \u2014 i.e. call $getRawTransaction(txId, skipConversion=false, ...) \u2014 or for raw RPC blocks use convertVerboseBlockToSimplePlus() before parsing.`
    );
  }
}
function someVinWitness(transaction, detector) {
  try {
    for (let i = 0; i < transaction.vin.length; i++) {
      const vin = transaction.vin[i];
      if (vin.witness && detector(vin.witness)) {
        return true;
      }
    }
    return false;
  } catch {
    return false;
  }
}

// ../../up/ordpool-space_ordpool-parser/src/rune/rune-parser.service.helper.findCommitment.ts
function findCommitment(transaction, runeName) {
  const cleanedRuneName = removeSpacers(runeName);
  const commitment = Rune.fromString(cleanedRuneName).commitment;
  for (const vin of transaction.vin) {
    const witness = vin.witness;
    if (!witness) {
      continue;
    }
    const commitmentFound = isStringInArrayOfStrings(bytesToHex(commitment), witness);
    if (commitmentFound) {
      return vin;
    }
  }
  return null;
}

// ../../up/ordpool-space_ordpool-parser/src/rune/rune-parser.service.ts
var RuneParserService = class _RuneParserService {
  /**
   * Main function that parses a runestone in a transaction.
   * @returns The parsed runestone or null
   */
  static parse(transaction, onError) {
    assertEsploraShape(transaction, "RuneParserService.parse");
    try {
      if (!_RuneParserService.hasRunestone(transaction)) {
        return null;
      }
      const artifact = tryDecodeRunestone(transaction);
      if (!artifact) {
        return null;
      }
      if (isRunestone(artifact)) {
        const runestone = artifact;
        return {
          type: "Runestone" /* Runestone */,
          uniqueId: `${"Runestone" /* Runestone */}-${transaction.txid}`,
          transactionId: transaction.txid,
          runestone,
          cenotaph: null
        };
      } else {
        const cenotaph = artifact;
        return {
          type: "Runestone" /* Runestone */,
          uniqueId: `${"Runestone" /* Runestone */}-${transaction.txid}`,
          transactionId: transaction.txid,
          runestone: null,
          cenotaph
        };
      }
    } catch (ex) {
      onError?.(ex);
      return null;
    }
  }
  // just checks for OP_RETURN (0x6a) OP_PUSHNUM_13 (0x5d) at the moment
  static hasRunestone(transaction) {
    for (const vout of transaction.vout) {
      if (vout.scriptpubkey_type === "op_return" && vout.scriptpubkey.startsWith("6a5d")) {
        return true;
      }
    }
    return false;
  }
  /**
   * Validates the rune according to the rules specified:
   *
   * 1. falsy data provided
   * 2. One or more properties are out of range
   *    An etching without a rune name is valid from here on: ord gives it a
   *    reserved name and runs none of the checks below (rune_updater.rs:350-371)
   * 3. The rune name is valid
   * 4. The name is not reserved (equal or larger than AAAAAAAAAAAAAAAAAAAAAAAAAAA))
   * 5. The rune name is already unlocked at the given block height
   * 6. The transaction has a commitment
   * 7. The input being spent was a Taproot output
   * 8. The commitment has 6 confirmations (COMMIT_CONFIRMATIONS)
   *
   * @param transaction - The transaction to validate
   * @param vinTransactions - The transactions of the inputs
   * @param network - The network (Bitcoin, Testnet, etc.)
   * @param runeName - The rune name to validate
   * @returns The specific flaw if any, or null if valid
   */
  static validateRune(transaction, vinTransactions, network, runeEtchingSpec) {
    if (!runeEtchingSpec) {
      return "NoRuneEtchingProvided" /* NO_RUNE_ETCHING_PROVIDED */;
    }
    const hasValidSpec = validateRuneEtchingSpec(runeEtchingSpec);
    if (!hasValidSpec.valid) {
      return "InvalidRuneEtchingSpec" /* INVALID_RUNE_ETCHING_SPEC */;
    }
    if (!runeEtchingSpec.runeName) {
      return null;
    }
    const runeName = runeEtchingSpec.runeName;
    const cleanedRuneName = removeSpacers(runeName);
    if (!isValidRuneName(cleanedRuneName)) {
      return "InvalidRuneName" /* INVALID_RUNE_NAME */;
    }
    if (isReservedRuneName(cleanedRuneName)) {
      return "ReservedRuneName" /* RESERVED_RUNE_NAME */;
    }
    const txnBlockHeight = transaction.status.block_height;
    if (txnBlockHeight && !isRuneNameUnlocked(cleanedRuneName, txnBlockHeight, network)) {
      return "RuneNotUnlocked" /* RUNE_NOT_UNLOCKED */;
    }
    const commitmentVin = findCommitment(transaction, runeName);
    if (!commitmentVin) {
      return "CommitmentNotFound" /* COMMITMENT_NOT_FOUND */;
    }
    if (!isTaprootPrevoutType(commitmentVin.prevout?.scriptpubkey_type)) {
      return "InputNotTaproot" /* INPUT_NOT_TAPROOT */;
    }
    const commitmentTransaction = vinTransactions.find((x) => x.txid === commitmentVin.txid);
    const commitmentBlockHeight = commitmentTransaction?.status?.block_height;
    if (!commitmentHasAtLeast6Confirmations(txnBlockHeight, commitmentBlockHeight)) {
      return "CommitmentTooRecent" /* COMMITMENT_TOO_RECENT */;
    }
    return null;
  }
};

// ../../up/ordpool-space_ordpool-parser/src/alkanes/alkanes-parser.service.ts
var AlkanesParserService = class {
  /**
   * True iff the tx is a Runestone with at least one alkanes-tagged
   * (protocol_tag = 1) Protostone in tag PROTOCOL (16383). Returns false
   * for non-Runestone txs, cenotaphs, Runestones without a protostone, and
   * confirmed txs below the alkanes genesis height 880000.
   */
  static hasAlkanes(tx) {
    if (!isAlkanesActive(tx.status?.block_height)) {
      return false;
    }
    const parsed = RuneParserService.parse(tx);
    if (parsed === null || parsed.runestone === null) {
      return false;
    }
    return hasAlkanesProtostone(parsed.runestone.protocol);
  }
};

// ../../up/ordpool-space_ordpool-parser/src/alkanes/protostone.ts
var TAG_BURN = 83n;
var TAG_MESSAGE = 81n;
var TAG_REFUND = 93n;
var TAG_PROTO_POINTER = 91n;
var TAG_FROM = 95n;
var TAG_BODY = 0n;
var U32_MAX = 4294967295n;
function decodeProtostones(protocol) {
  const result = [];
  for (const { tag, payload } of walkProtostones(decodeProtostoneU128Stream(protocol))) {
    result.push(parsePayload(tag, payload));
  }
  return result;
}
function parsePayload(protocolTag, payload) {
  const fields = /* @__PURE__ */ new Map();
  let idx = 0;
  while (idx < payload.length) {
    const tag = payload[idx];
    if (tag === TAG_BODY) {
      const remaining = payload.slice(idx + 1);
      const existing2 = fields.get(TAG_BODY) ?? [];
      fields.set(TAG_BODY, existing2.concat(remaining));
      break;
    }
    if (idx + 1 >= payload.length) {
      break;
    }
    const value = payload[idx + 1];
    const existing = fields.get(tag) ?? [];
    existing.push(value);
    fields.set(tag, existing);
    idx += 2;
  }
  const burn = takeOne(fields, TAG_BURN);
  const pointer = takeU32(fields, TAG_PROTO_POINTER);
  const refund = takeU32(fields, TAG_REFUND);
  const from = takeU32(fields, TAG_FROM);
  const message = decodeCellpack(fields.get(TAG_MESSAGE) ?? []);
  const edicts = decodeEdicts(fields.get(TAG_BODY) ?? []);
  return {
    protocolTag,
    message,
    edicts,
    burn: burn ?? null,
    pointer: pointer ?? null,
    refund: refund ?? null,
    from: from ?? null
  };
}
function takeOne(fields, tag) {
  const arr = fields.get(tag);
  return arr && arr.length > 0 ? arr[0] : void 0;
}
function takeU32(fields, tag) {
  const v = takeOne(fields, tag);
  if (v === void 0 || v > U32_MAX) {
    return void 0;
  }
  return Number(v);
}
function decodeCellpack(messageValues) {
  const stream = decodeProtostoneU128Stream(messageValues);
  if (stream.length < 2) {
    return null;
  }
  let end = stream.length;
  while (end > 2 && stream[end - 1] === 0n) {
    end--;
  }
  return {
    target: { block: stream[0], tx: stream[1] },
    inputs: stream.slice(2, end)
  };
}
function decodeEdicts(body) {
  if (body.length === 0 || body.length % 4 !== 0) {
    return [];
  }
  const result = [];
  let lastBlock = 0n;
  let lastTx = 0n;
  for (let i = 0; i + 4 <= body.length; i += 4) {
    const blockDelta = body[i];
    const txField = body[i + 1];
    const amount = body[i + 2];
    const output = body[i + 3];
    const block = lastBlock + blockDelta;
    const tx = blockDelta === 0n ? lastTx + txField : txField;
    result.push({ id: { block, tx }, amount, output });
    lastBlock = block;
    lastTx = tx;
  }
  return result;
}

// ../../up/ordpool-space_ordpool-parser/src/lib/op-codes.ts
var OP_FALSE = 0;
var OP_IF = 99;
var OP_0 = 0;
var OP_PUSHBYTES_3 = 3;
var OP_PUSHBYTES_4 = 4;
var OP_PUSHDATA1 = 76;
var OP_PUSHDATA2 = 77;
var OP_PUSHDATA4 = 78;
var OP_ENDIF = 104;
var OP_1NEGATE = 79;
var OP_RESERVED = 80;
var OP_PUSHNUM_1 = 81;
var OP_PUSHNUM_2 = 82;
var OP_PUSHNUM_3 = 83;
var OP_PUSHNUM_4 = 84;
var OP_PUSHNUM_5 = 85;
var OP_PUSHNUM_6 = 86;
var OP_PUSHNUM_7 = 87;
var OP_PUSHNUM_8 = 88;
var OP_PUSHNUM_9 = 89;
var OP_PUSHNUM_10 = 90;
var OP_PUSHNUM_11 = 91;
var OP_PUSHNUM_12 = 92;
var OP_PUSHNUM_13 = 93;
var OP_PUSHNUM_14 = 94;
var OP_PUSHNUM_15 = 95;
var OP_PUSHNUM_16 = 96;
var OP_RETURN2 = 106;
var OPS_BY_NAME = {
  OP_FALSE: 0,
  OP_0: 0,
  OP_PUSHDATA1: 76,
  OP_PUSHDATA2: 77,
  OP_PUSHDATA4: 78,
  OP_1NEGATE: 79,
  OP_RESERVED: 80,
  OP_TRUE: 81,
  OP_1: 81,
  OP_2: 82,
  OP_3: 83,
  OP_4: 84,
  OP_5: 85,
  OP_6: 86,
  OP_7: 87,
  OP_8: 88,
  OP_9: 89,
  OP_10: 90,
  OP_11: 91,
  OP_12: 92,
  OP_13: 93,
  OP_14: 94,
  OP_15: 95,
  OP_16: 96,
  OP_NOP: 97,
  OP_VER: 98,
  OP_IF: 99,
  OP_NOTIF: 100,
  OP_VERIF: 101,
  OP_VERNOTIF: 102,
  OP_ELSE: 103,
  OP_ENDIF: 104,
  OP_VERIFY: 105,
  OP_RETURN: 106,
  OP_TOALTSTACK: 107,
  OP_FROMALTSTACK: 108,
  OP_2DROP: 109,
  OP_2DUP: 110,
  OP_3DUP: 111,
  OP_2OVER: 112,
  OP_2ROT: 113,
  OP_2SWAP: 114,
  OP_IFDUP: 115,
  OP_DEPTH: 116,
  OP_DROP: 117,
  OP_DUP: 118,
  OP_NIP: 119,
  OP_OVER: 120,
  OP_PICK: 121,
  OP_ROLL: 122,
  OP_ROT: 123,
  OP_SWAP: 124,
  OP_TUCK: 125,
  OP_CAT: 126,
  OP_SUBSTR: 127,
  OP_LEFT: 128,
  OP_RIGHT: 129,
  OP_SIZE: 130,
  OP_INVERT: 131,
  OP_AND: 132,
  OP_OR: 133,
  OP_XOR: 134,
  OP_EQUAL: 135,
  OP_EQUALVERIFY: 136,
  OP_RESERVED1: 137,
  OP_RESERVED2: 138,
  OP_1ADD: 139,
  OP_1SUB: 140,
  OP_2MUL: 141,
  OP_2DIV: 142,
  OP_NEGATE: 143,
  OP_ABS: 144,
  OP_NOT: 145,
  OP_0NOTEQUAL: 146,
  OP_ADD: 147,
  OP_SUB: 148,
  OP_MUL: 149,
  OP_DIV: 150,
  OP_MOD: 151,
  OP_LSHIFT: 152,
  OP_RSHIFT: 153,
  OP_BOOLAND: 154,
  OP_BOOLOR: 155,
  OP_NUMEQUAL: 156,
  OP_NUMEQUALVERIFY: 157,
  OP_NUMNOTEQUAL: 158,
  OP_LESSTHAN: 159,
  OP_GREATERTHAN: 160,
  OP_LESSTHANOREQUAL: 161,
  OP_GREATERTHANOREQUAL: 162,
  OP_MIN: 163,
  OP_MAX: 164,
  OP_WITHIN: 165,
  OP_RIPEMD160: 166,
  OP_SHA1: 167,
  OP_SHA256: 168,
  OP_HASH160: 169,
  OP_HASH256: 170,
  OP_CODESEPARATOR: 171,
  OP_CHECKSIG: 172,
  OP_CHECKSIGVERIFY: 173,
  OP_CHECKMULTISIG: 174,
  OP_CHECKMULTISIGVERIFY: 175,
  OP_NOP1: 176,
  OP_NOP2: 177,
  OP_CHECKLOCKTIMEVERIFY: 177,
  OP_NOP3: 178,
  OP_CHECKSEQUENCEVERIFY: 178,
  OP_NOP4: 179,
  OP_NOP5: 180,
  OP_NOP6: 181,
  OP_NOP7: 182,
  OP_NOP8: 183,
  OP_NOP9: 184,
  OP_NOP10: 185,
  OP_CHECKSIGADD: 186,
  OP_PUBKEYHASH: 253,
  OP_PUBKEY: 254,
  OP_INVALIDOPCODE: 255
};

// ../../up/ordpool-space_ordpool-parser/src/atomical/atomical-parser.service.helper.ts
var ATOMICAL_MARK = new Uint8Array([OP_IF, OP_PUSHBYTES_4, 97, 116, 111, 109]);
var ATOMICAL_MARK_HEX = bytesToHex(ATOMICAL_MARK);
function hasAtomical(witness) {
  return isStringInArrayOfStrings(ATOMICAL_MARK_HEX, witness);
}
var ATOMICAL_OPERATION_LABELS = {
  nft: "NFT",
  ft: "FT",
  dft: "distributed FT",
  // dft deploy; subsequent claims arrive as dmt
  dmt: "distributed mint",
  // mints a unit of a previously-deployed dft
  dat: "data",
  mod: "modify",
  evt: "event",
  sl: "seal",
  x: "splat",
  // util_atomicals.py: "extract - move atomical to 0'th output"
  y: "split",
  // FT-amount distribution across outputs per a CBOR map
  z: "custom-color",
  // is_custom_colored_operation predicate; no source-comment semantic
  unknown: "unknown"
};
function extractAtomicalOperation(raw) {
  try {
    return extractAtomicalEnvelope(raw)?.operation ?? null;
  } catch {
    return null;
  }
}
function extractAtomicalOperationFromWitness(witness) {
  for (const element of witness) {
    if (element.includes(ATOMICAL_MARK_HEX)) {
      const op = extractAtomicalOperation(hexToBytes(element));
      if (op !== null) {
        return op;
      }
    }
  }
  return null;
}
function getNextAtomicalMark(raw, startPosition) {
  for (let i = startPosition; i < raw.length - 5 && i <= raw.length - ATOMICAL_MARK.length; i++) {
    let match = true;
    for (let j = 0; j < ATOMICAL_MARK.length; j++) {
      if (raw[i + j] !== ATOMICAL_MARK[j]) {
        match = false;
        break;
      }
    }
    if (match) {
      return i + ATOMICAL_MARK.length;
    }
  }
  return -1;
}
var OPERATION_PUSHES = [
  ["nft", [3, 110, 102, 116]],
  ["dft", [3, 100, 102, 116]],
  ["mod", [3, 109, 111, 100]],
  ["evt", [3, 101, 118, 116]],
  ["dmt", [3, 100, 109, 116]],
  ["dat", [3, 100, 97, 116]],
  ["ft", [2, 102, 116]],
  ["sl", [2, 115, 108]],
  ["x", [1, 120]],
  ["y", [1, 121]],
  ["z", [1, 122]]
];
function readOperation(raw, n) {
  for (const [operation, bytes] of OPERATION_PUSHES) {
    if (n + bytes.length < raw.length && bytes.every((b, k) => raw[n + k] === b)) {
      return [operation, n + bytes.length];
    }
  }
  return null;
}
function readPayload(raw, n) {
  const chunks = [];
  while (n < raw.length) {
    const op = raw[n];
    n++;
    if (op === OP_ENDIF) {
      break;
    }
    if (op > OP_PUSHDATA4) {
      continue;
    }
    let length;
    if (op < OP_PUSHDATA1) {
      length = op;
    } else if (op === OP_PUSHDATA1) {
      if (n + 1 > raw.length) {
        throw new Error("Atomical payload: truncated OP_PUSHDATA1 length");
      }
      length = raw[n];
      n += 1;
    } else if (op === OP_PUSHDATA2) {
      if (n + 2 > raw.length) {
        throw new Error("Atomical payload: truncated OP_PUSHDATA2 length");
      }
      length = raw[n] | raw[n + 1] << 8;
      n += 2;
    } else {
      if (n + 4 > raw.length) {
        throw new Error("Atomical payload: truncated OP_PUSHDATA4 length");
      }
      length = (raw[n] | raw[n + 1] << 8 | raw[n + 2] << 16) + raw[n + 3] * 16777216;
      n += 4;
    }
    if (n + length > raw.length) {
      throw new Error("Atomical payload: push runs past the end of the script");
    }
    chunks.push(raw.subarray(n, n + length));
    n += length;
  }
  return concatUint8Arrays(chunks);
}
function extractAtomicalEnvelope(raw) {
  if (raw.length < 39 || raw[0] !== 32) {
    return null;
  }
  const afterMark = getNextAtomicalMark(raw, 33);
  if (afterMark === -1) {
    return null;
  }
  const operation = readOperation(raw, afterMark);
  if (operation === null) {
    return null;
  }
  return { operation: operation[0], payload: readPayload(raw, operation[1]) };
}
function extractAtomicalEnvelopeFromWitness(witness) {
  for (const element of witness) {
    if (element.includes(ATOMICAL_MARK_HEX)) {
      const raw = hexToBytes(element);
      const envelope = extractAtomicalEnvelope(raw);
      if (envelope !== null) {
        return envelope;
      }
    }
  }
  return null;
}

// ../../up/ordpool-space_ordpool-parser/src/lib/cbor.ts
var POW_2_24 = Math.pow(2, -24);
var POW_2_32 = Math.pow(2, 32);
var POW_2_53 = Math.pow(2, 53);
function encode(value) {
  let data2 = new ArrayBuffer(256);
  let dataView = new DataView(data2);
  let lastLength;
  let offset = 0;
  function prepareWrite(length) {
    let newByteLength = data2.byteLength;
    const requiredLength = offset + length;
    while (newByteLength < requiredLength)
      newByteLength <<= 1;
    if (newByteLength !== data2.byteLength) {
      const oldDataView = dataView;
      data2 = new ArrayBuffer(newByteLength);
      dataView = new DataView(data2);
      const uint32count = offset + 3 >> 2;
      for (let i = 0; i < uint32count; ++i)
        dataView.setUint32(i << 2, oldDataView.getUint32(i << 2));
    }
    lastLength = length;
    return dataView;
  }
  function commitWrite(_unused) {
    offset += lastLength;
  }
  function writeFloat64(value2) {
    commitWrite(prepareWrite(8).setFloat64(offset, value2));
  }
  function writeUint8(value2) {
    commitWrite(prepareWrite(1).setUint8(offset, value2));
  }
  function writeUint8Array(value2) {
    const dataView2 = prepareWrite(value2.length);
    for (let i = 0; i < value2.length; ++i)
      dataView2.setUint8(offset + i, value2[i]);
    commitWrite();
  }
  function writeUint16(value2) {
    commitWrite(prepareWrite(2).setUint16(offset, value2));
  }
  function writeUint32(value2) {
    commitWrite(prepareWrite(4).setUint32(offset, value2));
  }
  function writeUint64(value2) {
    const low = value2 % POW_2_32;
    const high = (value2 - low) / POW_2_32;
    const dataView2 = prepareWrite(8);
    dataView2.setUint32(offset, high);
    dataView2.setUint32(offset + 4, low);
    commitWrite();
  }
  function writeTypeAndLength(type, length) {
    if (length < 24) {
      writeUint8(type << 5 | length);
    } else if (length < 256) {
      writeUint8(type << 5 | 24);
      writeUint8(length);
    } else if (length < 65536) {
      writeUint8(type << 5 | 25);
      writeUint16(length);
    } else if (length < 4294967296) {
      writeUint8(type << 5 | 26);
      writeUint32(length);
    } else {
      writeUint8(type << 5 | 27);
      writeUint64(length);
    }
  }
  function encodeItem(value2) {
    if (value2 === false)
      return writeUint8(244);
    if (value2 === true)
      return writeUint8(245);
    if (value2 === null)
      return writeUint8(246);
    if (value2 === void 0)
      return writeUint8(247);
    if (typeof value2 === "bigint") {
      const negative = value2 < 0n;
      const magnitude = negative ? -1n - value2 : value2;
      writeUint8((negative ? 1 : 0) << 5 | 27);
      const dataView2 = prepareWrite(8);
      dataView2.setUint32(offset, Number(magnitude >> 32n));
      dataView2.setUint32(offset + 4, Number(magnitude & 0xffffffffn));
      return commitWrite();
    }
    switch (typeof value2) {
      case "number":
        if (Math.floor(value2) === value2) {
          if (0 <= value2 && value2 <= POW_2_53)
            return writeTypeAndLength(0, value2);
          if (-POW_2_53 <= value2 && value2 < 0)
            return writeTypeAndLength(1, -(value2 + 1));
        }
        writeUint8(251);
        return writeFloat64(value2);
      case "string":
        const utf8data = new TextEncoder().encode(value2);
        writeTypeAndLength(3, utf8data.length);
        return writeUint8Array(utf8data);
      default:
        let length;
        if (Array.isArray(value2)) {
          length = value2.length;
          writeTypeAndLength(4, length);
          for (let i = 0; i < length; ++i)
            encodeItem(value2[i]);
        } else if (ArrayBuffer.isView(value2)) {
          const bytes = new Uint8Array(value2.buffer, value2.byteOffset, value2.byteLength);
          writeTypeAndLength(2, bytes.length);
          writeUint8Array(bytes);
        } else if (value2 instanceof Map) {
          writeTypeAndLength(5, value2.size);
          for (const [k, v] of value2) {
            encodeItem(k);
            encodeItem(v);
          }
        } else if (value2 && typeof value2 === "object") {
          const obj = value2;
          const keys = Object.keys(obj);
          length = keys.length;
          writeTypeAndLength(5, length);
          for (let i = 0; i < length; ++i) {
            const key = keys[i];
            encodeItem(key);
            encodeItem(obj[key]);
          }
        }
    }
  }
  encodeItem(value);
  return new Uint8Array(data2, 0, offset);
}
function decode(data2, tagger, simpleValue, decodeFirstFlag = false, mapsAsMaps = false, strictUtf8 = false) {
  const dataByteLength = data2.length;
  const dataView = new DataView(data2.buffer, data2.byteOffset, data2.byteLength);
  let offset = 0;
  if (typeof tagger !== "function")
    tagger = function(value) {
      return value;
    };
  if (typeof simpleValue !== "function")
    simpleValue = function() {
      return void 0;
    };
  function commitRead(length, value) {
    offset += length;
    return value;
  }
  function readArrayBuffer(length) {
    if (offset + length > dataByteLength) {
      throw new Error("Insufficient data: the CBOR item claims more bytes than are available");
    }
    return commitRead(length, new Uint8Array(data2.buffer, data2.byteOffset + offset, length));
  }
  function readFloat16() {
    const tempArrayBuffer = new ArrayBuffer(4);
    const tempDataView = new DataView(tempArrayBuffer);
    const value = readUint16();
    const sign = value & 32768;
    let exponent = value & 31744;
    const fraction = value & 1023;
    if (exponent === 31744)
      exponent = 255 << 10;
    else if (exponent !== 0)
      exponent += 127 - 15 << 10;
    else if (fraction !== 0)
      return (sign ? -1 : 1) * fraction * POW_2_24;
    tempDataView.setUint32(0, sign << 16 | exponent << 13 | fraction << 13);
    return tempDataView.getFloat32(0);
  }
  function readFloat32() {
    return commitRead(4, dataView.getFloat32(offset));
  }
  function readFloat64() {
    return commitRead(8, dataView.getFloat64(offset));
  }
  function readUint8() {
    return commitRead(1, dataView.getUint8(offset));
  }
  function readUint16() {
    return commitRead(2, dataView.getUint16(offset));
  }
  function readUint32() {
    return commitRead(4, dataView.getUint32(offset));
  }
  function readUint64() {
    return readUint32() * POW_2_32 + readUint32();
  }
  function readBreak() {
    if (dataView.getUint8(offset) !== 255)
      return false;
    offset += 1;
    return true;
  }
  function readLength(additionalInformation) {
    if (additionalInformation < 24)
      return additionalInformation;
    if (additionalInformation === 24)
      return readUint8();
    if (additionalInformation === 25)
      return readUint16();
    if (additionalInformation === 26)
      return readUint32();
    if (additionalInformation === 27)
      return readUint64();
    if (additionalInformation === 31)
      return -1;
    throw "Invalid length encoding";
  }
  function readIndefiniteStringLength(majorType) {
    const initialByte = readUint8();
    if (initialByte === 255)
      return -1;
    const length = readLength(initialByte & 31);
    if (length < 0 || initialByte >> 5 !== majorType)
      throw "Invalid indefinite length element";
    return length;
  }
  function decodeItem() {
    const initialByte = readUint8();
    const majorType = initialByte >> 5;
    const additionalInformation = initialByte & 31;
    let length;
    if (majorType === 7) {
      switch (additionalInformation) {
        case 25:
          return readFloat16();
        case 26:
          return readFloat32();
        case 27:
          return readFloat64();
      }
    }
    if ((majorType === 0 || majorType === 1) && additionalInformation === 27) {
      const magnitude = (BigInt(readUint32()) << 32n) + BigInt(readUint32());
      const intValue = majorType === 0 ? magnitude : -1n - magnitude;
      return intValue >= BigInt(Number.MIN_SAFE_INTEGER) && intValue <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(intValue) : intValue;
    }
    length = readLength(additionalInformation);
    if (length < 0 && (majorType < 2 || 6 < majorType))
      throw "Invalid length";
    const minimumItemBytes = majorType === 4 ? 1 : majorType === 5 ? 2 : 0;
    if (length * minimumItemBytes > dataByteLength - offset) {
      throw new Error("Insufficient data: the CBOR item claims more items than are available");
    }
    const readStringBytes = (len) => {
      if (len < 0) {
        const elements = [];
        let fullArrayLength = 0;
        while ((len = readIndefiniteStringLength(majorType)) >= 0) {
          fullArrayLength += len;
          elements.push(readArrayBuffer(len));
        }
        const fullArray = new Uint8Array(fullArrayLength);
        let fullArrayOffset = 0;
        for (let i = 0; i < elements.length; ++i) {
          fullArray.set(elements[i], fullArrayOffset);
          fullArrayOffset += elements[i].length;
        }
        return fullArray;
      }
      return readArrayBuffer(len);
    };
    switch (majorType) {
      case 0:
        return length;
      case 1:
        return -1 - length;
      case 2:
        return readStringBytes(length);
      case 3:
        const data3 = readStringBytes(length);
        return new TextDecoder("utf-8", { ignoreBOM: true, fatal: strictUtf8 }).decode(data3);
      case 4:
        const retArray = [];
        if (length < 0) {
          while (!readBreak())
            retArray.push(decodeItem());
        } else {
          for (let i = 0; i < length; ++i)
            retArray.push(decodeItem());
        }
        return retArray;
      case 5:
        if (mapsAsMaps) {
          const retMap = /* @__PURE__ */ new Map();
          for (let i = 0; i < length || length < 0 && !readBreak(); ++i) {
            const key = decodeItem();
            if (retMap.has(key)) {
              throw new Error("Duplicate CBOR map key");
            }
            retMap.set(key, decodeItem());
          }
          return retMap;
        }
        const retObject = {};
        for (let i = 0; i < length || length < 0 && !readBreak(); ++i) {
          const key = decodeItem();
          retObject[key] = decodeItem();
        }
        return retObject;
      case 6:
        return tagger(decodeItem(), length);
      case 7:
        switch (length) {
          case 20:
            return false;
          case 21:
            return true;
          case 22:
            return null;
          case 23:
            return void 0;
          default:
            return simpleValue(length);
        }
    }
  }
  const ret = decodeItem();
  if (offset !== dataByteLength && !decodeFirstFlag) {
    throw new Error("Remaining bytes: " + offset + " is not " + dataByteLength);
  }
  return ret;
}
function decodeFirst(data2, tagger, simpleValue, strictUtf8 = false) {
  return decode(data2, tagger, simpleValue, true, false, strictUtf8);
}
var CBOR = { encode, decode, decodeFirst };

// ../../up/ordpool-space_ordpool-parser/src/atomical/atomical-parser.service.ts
function guessContentType(name) {
  const ext = name.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "png":
      return "image/png";
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "gif":
      return "image/gif";
    case "svg":
      return "image/svg+xml";
    case "webp":
      return "image/webp";
    case "json":
      return "application/json";
    case "txt":
      return "text/plain";
    case "html":
      return "text/html";
    default:
      return "application/octet-stream";
  }
}
function buildFile(name, contentType, data2) {
  return {
    name,
    contentType,
    data: data2,
    getContent: () => bytesToUnicodeString(data2),
    getData: () => bytesToBase64(data2),
    getDataUri: () => bytesToDataUri(data2, contentType)
  };
}
var ATOMICALS_ACTIVATION_HEIGHT = 808080;
function decodeAtomicalPayload(payload, onError) {
  try {
    const raw = CBOR.decodeFirst(payload, void 0, void 0, true);
    if (raw && typeof raw === "object" && !Array.isArray(raw) && !ArrayBuffer.isView(raw)) {
      return raw;
    }
    return null;
  } catch (e) {
    onError?.(e);
    return null;
  }
}
var AtomicalParserService = class {
  /**
   * Parses a transaction and returns a ParsedAtomical if an atomical envelope is found.
   * Extracts the operation type and decodes the CBOR payload up front, because
   * the payload decides which input carries the atomical.
   *
   * Input selection follows the reference indexer
   * (`parse_protocols_operations_from_witness_array`, util_atomicals.py:1295-1352):
   * inputs are tried in order, and an input whose non-empty payload does not
   * CBOR-decode to a map is skipped in favour of the next one. Reporting an
   * atomical for such an input would count an artifact the reference does
   * not, and those counts reach ordpool_stats. An EMPTY payload is not an
   * error there: the decode is skipped and the operation stands.
   *
   * Not replicated: the reference also skips an input whose `meta`, `args`,
   * `ctx` or `init` is not a whitelisted dict (`is_sanitized_dict_whitelist_only`).
   * That rule needs its own on-chain evidence, and the helper has a quirk
   * worth matching deliberately rather than by accident (it returns on the
   * FIRST nested dict instead of checking every key).
   *
   * Height: the reference parses witnesses only from `ATOMICALS_ACTIVATION_HEIGHT`
   * 808080 (coins.py:692, block_processor.py:3646). A tx confirmed below it
   * has no atomical; an unconfirmed tx confirms above it.
   */
  static parse(transaction, onError) {
    assertEsploraShape(transaction, "AtomicalParserService.parse");
    const blockHeight = transaction.status?.block_height;
    if (blockHeight !== void 0 && blockHeight < ATOMICALS_ACTIVATION_HEIGHT) {
      return null;
    }
    try {
      let envelope = null;
      let decodedPayload = null;
      for (const vin of transaction.vin) {
        if (!vin.witness) {
          continue;
        }
        const candidate = extractAtomicalEnvelopeFromWitness(vin.witness);
        if (candidate === null) {
          continue;
        }
        if (candidate.payload.length === 0) {
          envelope = candidate;
          break;
        }
        const decoded = decodeAtomicalPayload(candidate.payload, onError);
        if (decoded !== null) {
          envelope = candidate;
          decodedPayload = decoded;
          break;
        }
      }
      if (!envelope) {
        return null;
      }
      const payloadRaw = envelope.payload;
      let cachedFiles = null;
      const decodePayload = () => decodedPayload;
      return {
        type: "Atomical" /* Atomical */,
        uniqueId: `${"Atomical" /* Atomical */}-${transaction.txid}`,
        transactionId: transaction.txid,
        operation: envelope.operation,
        getPayloadRaw: () => {
          return payloadRaw;
        },
        getArgs: () => {
          const payload = decodePayload();
          if (!payload) return null;
          const args = payload["args"];
          if (args && typeof args === "object" && !Array.isArray(args) && !ArrayBuffer.isView(args)) {
            return args;
          }
          return null;
        },
        getFiles: () => {
          if (cachedFiles) {
            return cachedFiles;
          }
          const payload = decodePayload();
          if (!payload) {
            cachedFiles = [];
            return cachedFiles;
          }
          const files = [];
          for (const key of Object.keys(payload)) {
            if (key === "args") {
              continue;
            }
            const entry = payload[key];
            if (entry && typeof entry === "object" && !ArrayBuffer.isView(entry) && !Array.isArray(entry)) {
              const wrapper = entry;
              const ct = wrapper.$ct;
              const b = wrapper.$b;
              if (typeof ct === "string" && ArrayBuffer.isView(b)) {
                files.push(buildFile(
                  key,
                  ct,
                  new Uint8Array(b.buffer, b.byteOffset, b.byteLength)
                ));
                continue;
              }
            }
            if (ArrayBuffer.isView(entry)) {
              files.push(buildFile(
                key,
                guessContentType(key),
                new Uint8Array(entry.buffer, entry.byteOffset, entry.byteLength)
              ));
            }
          }
          cachedFiles = files;
          return files;
        }
      };
    } catch (ex) {
      onError?.(ex);
      return null;
    }
  }
  /**
   * Super quick check, that returns true if an atomicalMark is found.
   * @param transaction any bitcoin transaction
   * @returns True if an atomicalMark is found.
   */
  static hasAtomical(transaction) {
    return someVinWitness(transaction, hasAtomical);
  }
};

// ../../up/ordpool-space_ordpool-parser/src/bitmap/mondrian-layout.ts
var MondrianLayout = class {
  width = 0;
  height = 0;
  rowOffset = 0;
  rows = [];
  slots = [];
  length;
  constructor(txSizes = []) {
    let blockWeight = 0;
    for (const size of txSizes) {
      blockWeight += size * size;
    }
    this.length = Math.ceil(Math.sqrt(blockWeight));
    for (const size of txSizes) {
      this.place(size);
    }
  }
  getSize() {
    return { width: this.width, height: this.height };
  }
  getRow(position) {
    if (position.y - this.rowOffset < this.rows.length) {
      return this.rows[position.y - this.rowOffset];
    }
    return null;
  }
  getSlot(position) {
    const row = this.getRow(position);
    if (row !== null && row.map.has(position.x)) {
      return row.map.get(position.x);
    }
    return null;
  }
  addRow() {
    const newRow = {
      y: this.rows.length + this.rowOffset,
      slots: [],
      map: /* @__PURE__ */ new Map(),
      max: 0
    };
    this.rows.push(newRow);
    return newRow;
  }
  addSlot(slot) {
    if (slot.size <= 0) return null;
    const existingSlot = this.getSlot(slot.position);
    if (existingSlot !== null) {
      existingSlot.size = Math.max(existingSlot.size, slot.size);
      return existingSlot;
    }
    const row = this.getRow(slot.position);
    if (row === null) return null;
    const insertAt = row.slots.findIndex((s) => s.position.x > slot.position.x);
    if (insertAt === -1) {
      row.slots.push(slot);
    } else {
      row.slots.splice(insertAt, 0, slot);
    }
    row.map.set(slot.position.x, slot);
    return slot;
  }
  removeSlot(slot) {
    const row = this.getRow(slot.position);
    if (row !== null) {
      row.map.delete(slot.position.x);
      const index = row.slots.findIndex((s) => s.position.x === slot.position.x);
      if (index !== -1) row.slots.splice(index, 1);
    }
  }
  fillSlot(slot, squareWidth) {
    const square = {
      left: slot.position.x,
      right: slot.position.x + squareWidth,
      bottom: slot.position.y,
      top: slot.position.y + squareWidth
    };
    this.removeSlot(slot);
    for (let rowIndex = slot.position.y; rowIndex < square.top; rowIndex++) {
      const row = this.getRow({ x: slot.position.x, y: rowIndex });
      if (row !== null) {
        const collisions = [];
        let maxExcess = 0;
        for (const testSlot of row.slots) {
          if (!(testSlot.position.x + testSlot.size < square.left || testSlot.position.x >= square.right)) {
            collisions.push(testSlot);
            const excess = Math.max(
              0,
              testSlot.position.x + testSlot.size - (slot.position.x + slot.size)
            );
            maxExcess = Math.max(maxExcess, excess);
          }
        }
        if (square.right < this.length && !row.map.has(square.right)) {
          this.addSlot({
            position: { x: square.right, y: rowIndex },
            size: slot.size - squareWidth + maxExcess
          });
        }
        for (let i = 0; i < collisions.length; i++) {
          collisions[i].size = slot.position.x - collisions[i].position.x;
          if (collisions[i].size === 0) this.removeSlot(collisions[i]);
        }
      } else {
        this.addRow();
        if (slot.position.x > 0) {
          this.addSlot({ position: { x: 0, y: rowIndex }, size: slot.position.x });
        }
        if (square.right < this.length) {
          this.addSlot({
            position: { x: square.right, y: rowIndex },
            size: this.length - square.right
          });
        }
      }
    }
    for (let rowIndex = Math.max(0, slot.position.y - squareWidth); rowIndex < slot.position.y; rowIndex++) {
      const row = this.getRow({ x: slot.position.x, y: rowIndex });
      if (row === null || row === void 0) continue;
      for (let i = 0; i < row.slots.length; i++) {
        const testSlot = row.slots[i];
        if (testSlot.position.x < slot.position.x + squareWidth && testSlot.position.x + testSlot.size > slot.position.x && testSlot.position.y + testSlot.size >= slot.position.y) {
          const oldSlotWidth = testSlot.size;
          testSlot.size = slot.position.y - testSlot.position.y;
          const remaining = {
            x: testSlot.position.x + testSlot.size,
            y: testSlot.position.y,
            width: oldSlotWidth - testSlot.size,
            height: testSlot.size
          };
          while (remaining.width > 0 && remaining.height > 0) {
            if (remaining.width <= remaining.height) {
              this.addSlot({ position: { x: remaining.x, y: remaining.y }, size: remaining.width });
              remaining.y += remaining.width;
              remaining.height -= remaining.width;
            } else {
              this.addSlot({ position: { x: remaining.x, y: remaining.y }, size: remaining.height });
              remaining.x += remaining.height;
              remaining.width -= remaining.height;
            }
          }
        }
      }
    }
    return { position: slot.position, size: squareWidth };
  }
  place(size) {
    let found = false;
    let squareSlot = null;
    for (const row of this.rows) {
      for (const slot of row.slots) {
        if (slot.size >= size) {
          found = true;
          squareSlot = this.fillSlot(slot, size);
          break;
        }
      }
      if (found) break;
    }
    if (!found) {
      const row = this.addRow();
      const slot = this.addSlot({ position: { x: 0, y: row.y }, size: this.length });
      squareSlot = this.fillSlot(slot, size);
    }
    if (squareSlot.position.x + squareSlot.size > this.width) {
      this.width = squareSlot.position.x + squareSlot.size;
    }
    if (squareSlot.position.y + squareSlot.size > this.height) {
      this.height = squareSlot.position.y + squareSlot.size;
    }
    this.slots.push(squareSlot);
    return squareSlot;
  }
};

// ../../up/ordpool-space_ordpool-parser/src/bitmap/bitmap-renderer.ts
function logTxSize(sats) {
  const clamped = Math.max(1, sats);
  return Math.max(1, Math.ceil(Math.log10(clamped)) - 5);
}
function txSatsToSizes(satTotals) {
  return satTotals.map(logTxSize);
}
function renderBitmapSvg(txSizes, opts = {}) {
  const color = opts.color ?? "#F7931A";
  const background = opts.background;
  if (txSizes.length === 0) {
    return svgFrame(0, 0, 0, 0, "", background);
  }
  const layout = new MondrianLayout(txSizes);
  const padd = 0.5;
  let d = "";
  let maxRight = 0;
  let maxBottom = 0;
  for (const slot of layout.slots) {
    const x = slot.position.x;
    const y = slot.position.y;
    const size = slot.size - padd;
    d += `M${x} ${y}H${x + size}V${y + size}H${x}Z`;
    if (x + size > maxRight) maxRight = x + size;
    if (y + size > maxBottom) maxBottom = y + size;
  }
  const inner = `<path d="${d}" fill="${color}"/>`;
  return svgFrame(0, 0, maxRight, maxBottom, inner, background);
}
function svgFrame(x, y, w, h, inner, background) {
  const bg = background ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${background}"/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}">${bg}${inner}</svg>`;
}
function parseBitmapHeight(content) {
  const m = /^(0|[1-9]\d*)\.bitmap$/.exec(content);
  return m ? Number(m[1]) : null;
}

// ../../up/ordpool-space_ordpool-parser/src/lib/sha256-uint8array.ts
var K = [
  1116352408 | 0,
  1899447441 | 0,
  3049323471 | 0,
  3921009573 | 0,
  961987163 | 0,
  1508970993 | 0,
  2453635748 | 0,
  2870763221 | 0,
  3624381080 | 0,
  310598401 | 0,
  607225278 | 0,
  1426881987 | 0,
  1925078388 | 0,
  2162078206 | 0,
  2614888103 | 0,
  3248222580 | 0,
  3835390401 | 0,
  4022224774 | 0,
  264347078 | 0,
  604807628 | 0,
  770255983 | 0,
  1249150122 | 0,
  1555081692 | 0,
  1996064986 | 0,
  2554220882 | 0,
  2821834349 | 0,
  2952996808 | 0,
  3210313671 | 0,
  3336571891 | 0,
  3584528711 | 0,
  113926993 | 0,
  338241895 | 0,
  666307205 | 0,
  773529912 | 0,
  1294757372 | 0,
  1396182291 | 0,
  1695183700 | 0,
  1986661051 | 0,
  2177026350 | 0,
  2456956037 | 0,
  2730485921 | 0,
  2820302411 | 0,
  3259730800 | 0,
  3345764771 | 0,
  3516065817 | 0,
  3600352804 | 0,
  4094571909 | 0,
  275423344 | 0,
  430227734 | 0,
  506948616 | 0,
  659060556 | 0,
  883997877 | 0,
  958139571 | 0,
  1322822218 | 0,
  1537002063 | 0,
  1747873779 | 0,
  1955562222 | 0,
  2024104815 | 0,
  2227730452 | 0,
  2361852424 | 0,
  2428436474 | 0,
  2756734187 | 0,
  3204031479 | 0,
  3329325298 | 0
];
var algorithms = {
  sha256: 1
};
function createHash(algorithm) {
  if (algorithm && !algorithms[algorithm] && !algorithms[algorithm.toLowerCase()]) {
    throw new Error("Digest method not supported");
  }
  return new Hash();
}
var Hash = class {
  // first 32 bits of the fractional parts of the square roots of the first 8 primes 2..19
  A = 1779033703 | 0;
  B = 3144134277 | 0;
  C = 1013904242 | 0;
  D = 2773480762 | 0;
  E = 1359893119 | 0;
  F = 2600822924 | 0;
  G = 528734635 | 0;
  H = 1541459225 | 0;
  _byte;
  _word;
  _size = 0;
  _sp = 0;
  // surrogate pair
  constructor() {
    if (!sharedBuffer || sharedOffset >= 8e3 /* allocTotal */) {
      sharedBuffer = new ArrayBuffer(8e3 /* allocTotal */);
      sharedOffset = 0;
    }
    this._byte = new Uint8Array(sharedBuffer, sharedOffset, 80 /* allocBytes */);
    this._word = new Int32Array(sharedBuffer, sharedOffset, 20 /* allocWords */);
    sharedOffset += 80 /* allocBytes */;
  }
  update(data2) {
    if ("string" === typeof data2) {
      return this._utf8(data2);
    }
    if (data2 == null) {
      throw new TypeError("Invalid type: " + typeof data2);
    }
    const byteOffset = data2.byteOffset;
    const length = data2.byteLength;
    let blocks = length / 64 /* inputBytes */ | 0;
    let offset = 0;
    if (blocks && !(byteOffset & 3) && !(this._size % 64 /* inputBytes */)) {
      const block = new Int32Array(data2.buffer, byteOffset, blocks * 16 /* inputWords */);
      while (blocks--) {
        this._int32(block, offset >> 2);
        offset += 64 /* inputBytes */;
      }
      this._size += offset;
    }
    const BYTES_PER_ELEMENT = data2.BYTES_PER_ELEMENT;
    if (BYTES_PER_ELEMENT !== 1 && data2.buffer) {
      const rest = new Uint8Array(data2.buffer, byteOffset + offset, length - offset);
      return this._uint8(rest);
    }
    if (offset === length) return this;
    return this._uint8(data2, offset);
  }
  _uint8(data2, offset) {
    const { _byte, _word } = this;
    const length = data2.length;
    offset = offset | 0;
    while (offset < length) {
      const start = this._size % 64 /* inputBytes */;
      let index = start;
      while (offset < length && index < 64 /* inputBytes */) {
        _byte[index++] = data2[offset++];
      }
      if (index >= 64 /* inputBytes */) {
        this._int32(_word);
      }
      this._size += index - start;
    }
    return this;
  }
  _utf8(text) {
    const { _byte, _word } = this;
    const length = text.length;
    let surrogate = this._sp;
    for (let offset = 0; offset < length; ) {
      const start = this._size % 64 /* inputBytes */;
      let index = start;
      while (offset < length && index < 64 /* inputBytes */) {
        let code = text.charCodeAt(offset++) | 0;
        if (code < 128) {
          _byte[index++] = code;
        } else if (code < 2048) {
          _byte[index++] = 192 | code >>> 6;
          _byte[index++] = 128 | code & 63;
        } else if (code < 55296 || code > 57343) {
          _byte[index++] = 224 | code >>> 12;
          _byte[index++] = 128 | code >>> 6 & 63;
          _byte[index++] = 128 | code & 63;
        } else if (surrogate) {
          code = ((surrogate & 1023) << 10) + (code & 1023) + 65536;
          _byte[index++] = 240 | code >>> 18;
          _byte[index++] = 128 | code >>> 12 & 63;
          _byte[index++] = 128 | code >>> 6 & 63;
          _byte[index++] = 128 | code & 63;
          surrogate = 0;
        } else {
          surrogate = code;
        }
      }
      if (index >= 64 /* inputBytes */) {
        this._int32(_word);
        _word[0] = _word[16 /* inputWords */];
      }
      this._size += index - start;
    }
    this._sp = surrogate;
    return this;
  }
  _int32(data2, offset) {
    let { A, B: B2, C, D, E, F, G, H } = this;
    let i = 0;
    offset = offset | 0;
    while (i < 16 /* inputWords */) {
      W[i++] = swap32(data2[offset++]);
    }
    for (i = 16 /* inputWords */; i < 64 /* workWords */; i++) {
      W[i] = gamma1(W[i - 2]) + W[i - 7] + gamma0(W[i - 15]) + W[i - 16] | 0;
    }
    for (i = 0; i < 64 /* workWords */; i++) {
      const T1 = H + sigma1(E) + ch(E, F, G) + K[i] + W[i] | 0;
      const T2 = sigma0(A) + maj(A, B2, C) | 0;
      H = G;
      G = F;
      F = E;
      E = D + T1 | 0;
      D = C;
      C = B2;
      B2 = A;
      A = T1 + T2 | 0;
    }
    this.A = A + this.A | 0;
    this.B = B2 + this.B | 0;
    this.C = C + this.C | 0;
    this.D = D + this.D | 0;
    this.E = E + this.E | 0;
    this.F = F + this.F | 0;
    this.G = G + this.G | 0;
    this.H = H + this.H | 0;
  }
  digest(encoding) {
    const { _byte, _word } = this;
    let i = this._size % 64 /* inputBytes */ | 0;
    _byte[i++] = 128;
    while (i & 3) {
      _byte[i++] = 0;
    }
    i >>= 2;
    if (i > 14 /* highIndex */) {
      while (i < 16 /* inputWords */) {
        _word[i++] = 0;
      }
      i = 0;
      this._int32(_word);
    }
    while (i < 16 /* inputWords */) {
      _word[i++] = 0;
    }
    const bits64 = this._size * 8;
    const low32 = (bits64 & 4294967295) >>> 0;
    const high32 = (bits64 - low32) / 4294967296;
    if (high32) _word[14 /* highIndex */] = swap32(high32);
    if (low32) _word[15 /* lowIndex */] = swap32(low32);
    this._int32(_word);
    return encoding === "hex" ? this._hex() : this._bin();
  }
  _hex() {
    const { A, B: B2, C, D, E, F, G, H } = this;
    return hex32(A) + hex32(B2) + hex32(C) + hex32(D) + hex32(E) + hex32(F) + hex32(G) + hex32(H);
  }
  _bin() {
    const { A, B: B2, C, D, E, F, G, H, _byte, _word } = this;
    _word[0] = swap32(A);
    _word[1] = swap32(B2);
    _word[2] = swap32(C);
    _word[3] = swap32(D);
    _word[4] = swap32(E);
    _word[5] = swap32(F);
    _word[6] = swap32(G);
    _word[7] = swap32(H);
    return _byte.slice(0, 32);
  }
};
var W = new Int32Array(64 /* workWords */);
var sharedBuffer;
var sharedOffset = 0;
var hex32 = (num) => (num + 4294967296).toString(16).substr(-8);
var swapLE = ((c) => c << 24 & 4278190080 | c << 8 & 16711680 | c >> 8 & 65280 | c >> 24 & 255);
var swapBE = ((c) => c);
var swap32 = isBE() ? swapBE : swapLE;
var ch = (x, y, z) => z ^ x & (y ^ z);
var maj = (x, y, z) => x & y | z & (x | y);
var sigma0 = (x) => (x >>> 2 | x << 30) ^ (x >>> 13 | x << 19) ^ (x >>> 22 | x << 10);
var sigma1 = (x) => (x >>> 6 | x << 26) ^ (x >>> 11 | x << 21) ^ (x >>> 25 | x << 7);
var gamma0 = (x) => (x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ x >>> 3;
var gamma1 = (x) => (x >>> 17 | x << 15) ^ (x >>> 19 | x << 13) ^ x >>> 10;
function isBE() {
  const buf = new Uint8Array(new Uint16Array([65279]).buffer);
  return buf[0] === 254;
}

// ../../up/ordpool-space_ordpool-parser/src/cat21/cat21-parser.service.helper.ts
function sha256Hash(inputData) {
  return createHash().update(inputData).digest();
}
function createCatHash(transactionId, blockId) {
  if (transactionId.length !== 64 || blockId.length !== 64) {
    throw new Error("Invalid input: transactionId and blockId must be 64-character hexadecimal strings");
  }
  if (!/^[a-fA-F0-9]+$/.test(transactionId) || !/^[a-fA-F0-9]+$/.test(blockId)) {
    throw new Error("Invalid input: transactionId and blockId must be hexadecimal strings");
  }
  const concatenateHex = transactionId + blockId;
  const concatenateBytes = hexToBytes(concatenateHex);
  const hashedResult = sha256Hash(concatenateBytes);
  return bytesToHex(hashedResult);
}

// ../../up/ordpool-space_ordpool-parser/src/cat21/mooncat-parser.colors.ts
function generativeColorPalette(t, baseColor, amplitude, frequency, phase) {
  return [
    baseColor[0] + amplitude[0] * Math.cos(2 * Math.PI * (frequency[0] * t + phase[0])),
    baseColor[1] + amplitude[1] * Math.cos(2 * Math.PI * (frequency[1] * t + phase[1])),
    baseColor[2] + amplitude[2] * Math.cos(2 * Math.PI * (frequency[2] * t + phase[2]))
  ];
}
function map(n, from1, to1, from2, to2) {
  return (n - from1) / (to1 - from1) * (to2 - from2) + from2;
}
function feeRateToColor(feeRate, saturationSeed) {
  const baseColor = [0.5, 0.5, 0.5];
  const amplitude = [-0.9, 0.6, 0.4];
  const frequency = [1, 0.5, 0.5];
  const phase = [0, 0, 0];
  const rgb = generativeColorPalette(
    feeRate / 300,
    baseColor,
    amplitude,
    frequency,
    phase
  );
  let saturation = map(saturationSeed, 0, 255, 0.75, 1);
  if (feeRate >= 420 && feeRate < 421) {
    saturation = 42;
  }
  if (feeRate < 300) {
    let transitionFactor = Math.max(0, (feeRate - 250) / 50);
    rgb[0] += 0.7 * (1 - transitionFactor);
    rgb[2] *= transitionFactor;
  } else {
    let postTransitionFactor = Math.min(1, (feeRate - 300) / 50);
    rgb[1] *= 1 - postTransitionFactor;
    rgb[2] = postTransitionFactor;
  }
  return {
    rgb,
    saturation
  };
}

// ../../up/ordpool-space_ordpool-parser/src/cat21/mooncat-parser.helper.ts
function RGBToHSL(r, g, b) {
  var r = r / 255;
  var g = g / 255;
  var b = b / 255;
  var cMax = Math.max(r, g, b);
  var cMin = Math.min(r, g, b);
  var delta = cMax - cMin;
  if (delta == 0) {
    var h = 0;
  } else if (cMax == r) {
    var h = 60 * ((g - b) / delta % 6);
  } else if (cMax == g) {
    var h = 60 * ((b - r) / delta + 2);
  } else if (cMax == b) {
    var h = 60 * ((r - g) / delta + 4);
  }
  if (h < 0) {
    h += 360;
  }
  var l = (cMax + cMin) / 2;
  if (delta == 0) {
    var s = 0;
  } else {
    var s = delta / (1 - Math.abs(2 * l - 1));
  }
  return [h, s, l];
}
function HSLToRGB(h, s, l) {
  var c = (1 - Math.abs(2 * l - 1)) * s;
  var x = c * (1 - Math.abs(h / 60 % 2 - 1));
  var m = l - c / 2;
  if (h >= 0 && h < 60) {
    var r = c, g = x, b = 0;
  } else if (h >= 60 && h < 120) {
    var r = x, g = c, b = 0;
  } else if (h >= 120 && h < 180) {
    var r = 0, g = c, b = x;
  } else if (h >= 180 && h < 240) {
    var r = 0, g = x, b = c;
  } else if (h >= 240 && h < 300) {
    var r = x, g = 0, b = c;
  } else if (h >= 300 && h < 360) {
    var r = c, g = 0, b = x;
  }
  r = Math.round((r + m) * 255);
  g = Math.round((g + m) * 255);
  b = Math.round((b + m) * 255);
  return [r, g, b];
}
function RGBToHex(arr) {
  var r = arr[0], g = arr[1], b = arr[2];
  return "#" + ("0" + r.toString(16)).slice(-2) + ("0" + g.toString(16)).slice(-2) + ("0" + b.toString(16)).slice(-2);
}
function derivePalette(r, g, b, s = 1) {
  var hsl = RGBToHSL(r, g, b);
  var h = hsl[0];
  var hx = h % 360;
  var hy = (h + 320) % 360;
  var c1 = HSLToRGB(hx, s, 0.1);
  var c2 = HSLToRGB(hx, s, 0.2);
  var c3 = HSLToRGB(hx, s, 0.45);
  var c4 = HSLToRGB(hx, s, 0.7);
  var c5 = HSLToRGB(hy, s, 0.8);
  return [
    null,
    RGBToHex(c1),
    RGBToHex(c2),
    RGBToHex(c3),
    RGBToHex(c4),
    RGBToHex(c5)
  ];
}
function deriveDarkPalette(r, g, b) {
  var hsl = RGBToHSL(r, g, b);
  var h = hsl[0];
  var hx = h % 360;
  var c1 = HSLToRGB(hx, 1, 0.15);
  var c2 = HSLToRGB(hx, 1, 0.1);
  var c3 = HSLToRGB(hx, 1, 0.075);
  var c4 = HSLToRGB(hx, 1, 0.05);
  return [
    RGBToHex(c1),
    RGBToHex(c2),
    RGBToHex(c3),
    RGBToHex(c4)
  ];
}

// ../../up/ordpool-space_ordpool-parser/src/cat21/cat-color-category.ts
function hueToColorCategory(hue) {
  const h = (hue % 360 + 360) % 360;
  if (h >= 345 || h < 15) return "red";
  if (h < 51) return "orange";
  if (h < 61) return "yellow";
  if (h < 165) return "green";
  if (h < 255) return "blue";
  if (h < 285) return "purple";
  return "pink";
}
function getCatColorCategory(txId, blockId, feeRate) {
  const catHash = createCatHash(txId, blockId);
  const bytes = hexToBytes(catHash);
  if (bytes[0] === 79) {
    return bytes[1] >= 128 ? "white" : "black";
  }
  if (feeRate >= 69 && feeRate < 70) return "fire";
  if (feeRate >= 420 && feeRate < 421) return "saturated";
  const saturationSeed = bytes[1];
  const { rgb } = feeRateToColor(feeRate, saturationSeed);
  const [hue] = RGBToHSL(rgb[0], rgb[1], rgb[2]);
  return hueToColorCategory(hue);
}

// ../../up/ordpool-space_ordpool-parser/src/cat21/cat21-category.ts
var CATEGORY_RANGES = {
  sub1: [0, 0, 1],
  // Genesis Cat only. Closed since the protocol's first mint.
  sub1k: [1, 999, 999],
  // cats 1..999 (cat #0 lives in sub1)
  sub10k: [1e3, 9999, 9e3],
  sub50k: [1e4, 49999, 4e4],
  sub100k: [5e4, 99999, 5e4],
  sub250k: [1e5, 249999, 15e4],
  sub500k: [25e4, 499999, 25e4],
  sub1M: [5e5, 999999, 5e5]
};
var CATEGORIES = Object.keys(CATEGORY_RANGES);
function deriveCategory(catNumber) {
  for (const [name, [, max]] of Object.entries(CATEGORY_RANGES)) {
    if (catNumber <= max) return name;
  }
  return "";
}

// ../../up/ordpool-space_ordpool-parser/src/rarity/open-rarity.ts
var TRAIT_COUNT_ATTR = "meta_trait:trait_count";
var NULL_VALUE = "Null";
var EMPTY_FOR_TRAIT_COUNT = /* @__PURE__ */ new Set(["none", ""]);
var SCORE_TIE_REL_TOL = 1e-9;
function scoreAndRank(inputTokens, options) {
  if (inputTokens.length === 0) return [];
  const tiebreaker = options?.tiebreaker;
  const tokens = withTraitCount(inputTokens);
  const totalSupply = tokens.length;
  const freq = buildFreqCounts(tokens);
  const nullAttrs = extractNullAttributes(freq, totalSupply);
  const entropy = collectionEntropy(freq, nullAttrs, totalSupply);
  const divisor = entropy || 1;
  const features = tokens.map((t) => {
    const bits = tokenInformationContent(t, freq, nullAttrs, totalSupply);
    const score = bits / divisor;
    const uniqueAttrCount = tokenUniqueAttrCount(t, freq);
    return { id: t.id, bits, score, uniqueAttrCount };
  });
  features.sort((a, b) => {
    const byUnique = b.uniqueAttrCount - a.uniqueAttrCount;
    if (byUnique !== 0) return byUnique;
    const byScore = b.score - a.score;
    if (byScore !== 0) return byScore;
    return tiebreaker ? tiebreaker(a.id, b.id) : 0;
  });
  const ranked = [];
  for (let i = 0; i < features.length; i++) {
    const f2 = features[i];
    let rank = i + 1;
    if (i > 0 && !tiebreaker) {
      const prev = ranked[i - 1];
      if (scoresClose(f2.score, prev.score)) {
        rank = prev.rank;
      }
    }
    ranked.push({
      id: f2.id,
      bits: f2.bits,
      score: f2.score,
      rank,
      uniqueAttrCount: f2.uniqueAttrCount
    });
  }
  return ranked;
}
function withTraitCount(tokens) {
  return tokens.map((t) => {
    let count = 0;
    for (const value of Object.values(t.attrs)) {
      if (!isEmptyForTraitCount(value)) count++;
    }
    const { [TRAIT_COUNT_ATTR]: _drop, ...rest } = t.attrs;
    return {
      id: t.id,
      attrs: { ...rest, [TRAIT_COUNT_ATTR]: String(count) }
    };
  });
}
function isEmptyForTraitCount(value) {
  return EMPTY_FOR_TRAIT_COUNT.has(value.toLowerCase().trim());
}
function buildFreqCounts(tokens) {
  const freq = /* @__PURE__ */ Object.create(null);
  for (const t of tokens) {
    for (const [name, value] of Object.entries(t.attrs)) {
      (freq[name] ??= /* @__PURE__ */ Object.create(null))[value] = (freq[name][value] ?? 0) + 1;
    }
  }
  return freq;
}
function extractNullAttributes(freq, totalSupply) {
  const result = /* @__PURE__ */ Object.create(null);
  for (const [name, values] of Object.entries(freq)) {
    const sum = Object.values(values).reduce((a, b) => a + b, 0);
    const without = totalSupply - sum;
    if (without > 0) result[name] = without;
  }
  return result;
}
function collectionEntropy(freq, nullAttrs, totalSupply) {
  let h = 0;
  for (const [name, values] of Object.entries(freq)) {
    for (const count of Object.values(values)) {
      const p = count / totalSupply;
      if (p > 0) h += p * Math.log2(p);
    }
    const nullCount = nullAttrs[name];
    if (nullCount !== void 0) {
      const p = nullCount / totalSupply;
      if (p > 0) h += p * Math.log2(p);
    }
  }
  return -h;
}
function tokenInformationContent(token, freq, nullAttrs, totalSupply) {
  const allAttrNames = Object.keys(freq).sort();
  let ic = 0;
  for (const name of allAttrNames) {
    const tokenValue = token.attrs[name];
    let count;
    if (tokenValue !== void 0) {
      count = freq[name][tokenValue];
    } else if (nullAttrs[name] !== void 0) {
      count = nullAttrs[name];
    } else {
      continue;
    }
    if (count > 0) {
      const p = count / totalSupply;
      ic += -Math.log2(p);
    }
  }
  return ic;
}
function tokenUniqueAttrCount(token, freq) {
  let n = 0;
  for (const [name, value] of Object.entries(token.attrs)) {
    if (freq[name]?.[value] === 1) n++;
  }
  return n;
}
function scoresClose(a, b) {
  return Math.abs(a - b) <= SCORE_TIE_REL_TOL * Math.max(Math.abs(a), Math.abs(b));
}

// ../../up/ordpool-space_ordpool-parser/src/cat21/mooncat-parser.backgrounds.ts
var bgOpacity = 0.5;
function getBgRect(fill, opacity = 1) {
  if (opacity === 1) {
    return `<rect x="0" y="0" width="22" height="22" fill="${fill}" />
`;
  }
  return `<rect x="0" y="0" width="22" height="22" fill="${fill}" opacity="${opacity}" />
`;
}
function getCubePoints(baseX, baseY, size) {
  const halfSize = size / 2;
  const halfHeight = halfSize / 2;
  return {
    top: [
      { x: baseX - halfSize, y: baseY - halfHeight },
      { x: baseX, y: baseY - halfSize },
      { x: baseX + halfSize, y: baseY - halfHeight },
      { x: baseX, y: baseY }
    ],
    left: [
      { x: baseX - halfSize, y: baseY - halfHeight },
      { x: baseX - halfSize, y: baseY + halfHeight },
      { x: baseX, y: baseY + halfSize },
      { x: baseX, y: baseY }
    ],
    right: [
      { x: baseX, y: baseY },
      { x: baseX, y: baseY + halfSize },
      { x: baseX + halfSize, y: baseY + halfHeight },
      { x: baseX + halfSize, y: baseY - halfHeight }
    ]
  };
}
function getCubeFromPolygons(x, y, size, gridWidth, gridHeight, backgroundColors) {
  const points = getCubePoints(x, y, size);
  let colorTop = backgroundColors[0];
  let colorLeft = backgroundColors[1];
  let colorRight = backgroundColors[2];
  if (points.left[0].x > gridWidth) {
    return "";
  }
  if (points.right[0].x < 0) {
    return "";
  }
  if (points.top[0].y > gridHeight) {
    return "";
  }
  return `
    <polygon points="${points.top.map((p) => `${p.x},${p.y}`).join(" ")}" fill="${colorTop}" opacity="${bgOpacity}" />
    <polygon points="${points.left.map((p) => `${p.x},${p.y}`).join(" ")}" fill="${colorLeft}" opacity="${bgOpacity}" />
    <polygon points="${points.right.map((p) => `${p.x},${p.y}`).join(" ")}" fill="${colorRight}" opacity="${bgOpacity}" />
  `;
}
function getIsomometricCubePattern(rows, columns, cubeSize, gridWidth, gridHeight, [n1, n2, n3, o1, o2, o3]) {
  let svg = getBgRect("#ffffff", bgOpacity);
  const normalCubesColors = [n1, n2, n3];
  const orangeColors = [o1, o2, o3];
  const startX = cubeSize / 2;
  const startY = cubeSize / 4;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      const x = startX + c * cubeSize - r * cubeSize / 2;
      const y = startY + r * cubeSize * 0.75;
      const isCube9 = r == 0 && c == 9;
      svg += getCubeFromPolygons(x, y, cubeSize, gridWidth, gridHeight, isCube9 ? orangeColors : normalCubesColors);
    }
  }
  return svg;
}
function textToBinary(text) {
  let binaryString = "";
  for (let i = 0; i < text.length; i++) {
    const binaryChar = text[i].charCodeAt(0).toString(2);
    const paddedBinaryChar = "0".repeat(8 - binaryChar.length) + binaryChar;
    binaryString += paddedBinaryChar;
  }
  return binaryString;
}
function wrapTextWithTspan(text, x = 0, dy = 2, letterSpacing = 0) {
  return `<tspan x="${x}" dy="${dy}"${letterSpacing ? ` letter-spacing="${letterSpacing}"` : ""}>${text}</tspan>
`;
}
function splitAndWrapTextWithTspan(text, maxCharsPerLine, x = 0, dy = 2) {
  let wrappedText = "";
  const lines = [];
  for (let i = 0; i < text.length; i += maxCharsPerLine) {
    lines.push(text.substring(i, i + maxCharsPerLine));
  }
  for (const line of lines) {
    wrappedText += wrapTextWithTspan(line, x, dy);
  }
  return wrappedText;
}
function getCypherpunksManifestoText(backgroundColors) {
  let svg = getBgRect(backgroundColors[0], bgOpacity);
  svg += `<text y="-0.38" font-family="Courier New, Courier" font-weight="bold" font-size="1.8px" fill="${backgroundColors[1]}" opacity="${bgOpacity}">${splitAndWrapTextWithTspan(textToBinary("Cypherpunks write code. 1993"), 20, 0.2)}</text>
`;
  return svg;
}
function getWhitepaperText(backgroundColors) {
  const fill = backgroundColors[0];
  const bg = backgroundColors[1];
  let svg = getBgRect(bg, bgOpacity);
  svg += `<svg viewBox="-4 -5 50 78" xmlns="http://www.w3.org/2000/svg" opacity="${bgOpacity}">`;
  svg += `<text y="2" font-family="Times New Roman, Times" font-weight="bold" font-size="2px" fill="${fill}">
`;
  svg += wrapTextWithTspan("Bitcoin: A Peer-to-Peer Electronic Cash System");
  svg += `</text>
`;
  svg += `<text y="7" font-family="Times New Roman, Times" font-size="1.12px" fill="${fill}" text-anchor="middle">
`;
  svg += wrapTextWithTspan("Satoshi Nakamoto", 20.2, 1.3);
  svg += wrapTextWithTspan("satoshin@gmx.com", 20.2, 1.3);
  svg += wrapTextWithTspan("www.bitcoin.org", 20.2, 1.3);
  svg += `</text>
`;
  svg += `<text y="16" font-family="Times New Roman, Times" font-weight="bold" font-size="1.12px" fill="${fill}">
`;
  svg += wrapTextWithTspan("Abstract.", 1.4, 0);
  svg += `</text>
`;
  svg += `<text y="16" font-family="Times New Roman, Times" font-size="1.12px" fill="${fill}" xml:space="preserve">
`;
  svg += wrapTextWithTspan("A purely peer-to-peer version of electronic cash would allow online", 6.8, 0, 0.03);
  svg += wrapTextWithTspan("payments to be sent directly from one party to another without going through a", 1.4, 1.3, 0.03);
  svg += wrapTextWithTspan("financial institution.  Digital signatures provide part of the solution, but the main", 1.4, 1.32, 0.02);
  svg += wrapTextWithTspan("benefits are lost if a trusted third party is still required to prevent double-spending.", 1.4, 1.3, 0.012);
  svg += wrapTextWithTspan("We propose a solution to the double-spending problem using a peer-to-peer network.", 1.4, 1.3, 0);
  svg += wrapTextWithTspan("The network timestamps transactions by hashing them into an ongoing chain of", 1.4, 1.3, 0.028);
  svg += wrapTextWithTspan("hash-based proof-of-work, forming a record that cannot be changed without redoing", 1.4, 1.3, 4e-3);
  svg += wrapTextWithTspan("the proof-of-work.  The longest chain not only serves as proof of the sequence of", 1.4, 1.3, 0.02);
  svg += wrapTextWithTspan("events witnessed, but proof that it came from the largest pool of CPU power.  As", 1.4, 1.3, 0.022);
  svg += wrapTextWithTspan("long as a majority of CPU power is controlled by nodes that are not cooperating to", 1.4, 1.3, 0.012);
  svg += wrapTextWithTspan("attack the network, they'll generate the longest chain and outpace attackers.  The", 1.4, 1.3, 0.024);
  svg += wrapTextWithTspan("network itself requires minimal structure.  Messages are broadcast on a best effort", 1.4, 1.3, 0.018);
  svg += wrapTextWithTspan("basis, and nodes can leave and rejoin the network at will, accepting the longest", 1.4, 1.3, 0.034);
  svg += wrapTextWithTspan("proof-of-work chain as proof of what happened while they were gone.", 1.4, 1.3, 4e-3);
  svg += `</text>
`;
  svg += `<text y="35" font-family="Times New Roman, Times" font-weight="bold" font-size="1.3px" fill="${fill}" xml:space="preserve">
`;
  svg += wrapTextWithTspan("1.    Introduction", -2);
  svg += `</text>
`;
  svg += `<text y="40" font-family="Times New Roman, Times" font-size="1.12px" fill="${fill}" xml:space="preserve">
`;
  svg += wrapTextWithTspan("Commerce on the Internet has come to rely almost exclusively on financial institutions serving as", -2, 0, 0.01);
  svg += wrapTextWithTspan("trusted third parties to process electronic payments.  While the system works well enough for", -2, 1.3, 0.03);
  svg += wrapTextWithTspan("most transactions, it still suffers from the inherent weaknesses of the trust based model.", -2, 1.3, 0.062);
  svg += wrapTextWithTspan("avoid mediating disputes.  The cost of mediation increases transaction costs, limiting the", -2, 1.3, 0.055);
  svg += wrapTextWithTspan("minimum practical transaction size and cutting off the possibility for small casual transactions,", -2, 1.3, 0.024);
  svg += wrapTextWithTspan("and there is a broader cost in the loss of ability to make non-reversible payments for non-", -2, 1.3, 0.052);
  svg += wrapTextWithTspan("reversible services.  With the possibility of reversal, the need for trust spreads. Merchants must", -2, 1.3, 0.022);
  svg += wrapTextWithTspan("be wary of their customers, hassling them for more information than they would otherwise need.", -2, 1.3, 0.018);
  svg += wrapTextWithTspan("A certain percentage of fraud is accepted as unavoidable.  These costs and payment uncertainties", -2, 1.3, 0.015);
  svg += wrapTextWithTspan("can be avoided in person by using physical currency, but no mechanism exists to make payments", -2, 1.3, 0.014);
  svg += wrapTextWithTspan("over a communications channel without a trusted party.", -2, 1.3, 0.01);
  svg += wrapTextWithTspan("   What is needed is an electronic payment system based on cryptographic proof instead of trust,", -2, 1.3, 0.02);
  svg += wrapTextWithTspan("allowing any two willing parties to transact directly with each other without the need for a trusted", -2, 1.3, 0.01);
  svg += wrapTextWithTspan("third party.  Transactions that are computationally impractical to reverse would protect sellers", -2, 1.3, 0.03);
  svg += wrapTextWithTspan("from fraud, and routine escrow mechanisms could easily be implemented to protect buyers.  In", -2, 1.3, 0.024);
  svg += wrapTextWithTspan("this paper, we propose a solution to the double-spending problem using a peer-to-peer distributed", -2, 1.3, 0.012);
  svg += wrapTextWithTspan("timestamp server to generate computational proof of the chronological order of transactions.  The", -2, 1.3, 0.012);
  svg += wrapTextWithTspan("system is secure as long as honest nodes collectively control more CPU power than any", -2, 1.3, 0.066);
  svg += wrapTextWithTspan("cooperating group of attacker nodes.", -2, 1.3, 0.02);
  svg += `</text>
`;
  svg += `<text y="68" font-family="Times New Roman, Times" font-size="1.12px" fill="${fill}">
`;
  svg += wrapTextWithTspan("1", 21, 0);
  svg += `</text>
`;
  svg += `</svg>`;
  return svg;
}

// ../../up/ordpool-space_ordpool-parser/src/cat21/mooncat-parser.designs.ts
var designs = [
  // 0
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 0, 1, 3, 1],
    [1, 3, 3, 4, 3, 5, 3, 4, 3, 3, 1, 3, 3, 3, 3, 3, 1, 0, 1, 3, 1],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 3, 3, 3, 1, 1, 1, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 3, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 1
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 3, 3, 4, 3, 5, 3, 4, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 3, 3, 1],
    [1, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 3, 3, 5, 1, 5, 3, 3, 1, 3, 1, 1, 1, 1, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 2
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 4, 3, 5, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 1, 1, 3, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 3, 1, 3, 3, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 0, 1, 3, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 3
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 3, 3, 3, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 4, 3, 5, 3, 4, 3, 3, 1, 3, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 3, 3, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 4
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 3, 1, 1, 0, 1, 2, 1],
    [1, 2, 3, 4, 3, 5, 3, 4, 3, 2, 1, 3, 2, 3, 3, 2, 1, 0, 1, 3, 1],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 3, 2, 3, 1, 1, 1, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 2, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 2, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 2, 3, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 2, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 5
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 3, 3, 2, 3, 3, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 2, 3, 3, 2, 3, 1, 1],
    [0, 1, 2, 3, 4, 3, 5, 3, 4, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 2, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 3, 3, 1],
    [1, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 3, 3, 5, 1, 5, 3, 2, 1, 3, 1, 1, 1, 1, 3, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 2, 3, 2, 3, 2, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 6
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 4, 3, 5, 3, 4, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 2, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 2, 1, 1, 1, 3, 3, 2, 3, 1, 1, 2, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 3, 3, 2, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 2, 3, 1, 1, 2, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 3, 1, 3, 2, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 3, 1, 2, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 7
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 2, 3, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 2, 3, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 3, 3, 3, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 2, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 2, 3, 2, 3, 3, 3, 1, 1, 2, 3, 3, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 3, 3, 3, 3, 3, 1],
    [1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 2, 3, 4, 3, 5, 3, 4, 3, 2, 1, 3, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 3, 2, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 2, 3, 1, 3, 2, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 8
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0],
    [1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 2, 2, 2, 1, 1, 0, 1, 2, 1],
    [1, 3, 3, 4, 3, 5, 3, 4, 3, 2, 1, 3, 3, 2, 2, 2, 1, 0, 1, 3, 1],
    [1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 3, 2, 3, 1, 1, 1, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 2, 2, 3, 3, 3, 3, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 2, 2, 2, 3, 3, 2, 2, 2, 3, 2, 2, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 2, 3, 3, 1, 4, 4, 4, 1, 2, 2, 2, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 3, 1, 4, 1, 3, 3, 2, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 9
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 2, 2, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 3, 3, 3, 2, 2, 1, 1],
    [0, 1, 3, 3, 4, 3, 5, 3, 4, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 2, 1, 3, 3, 3, 3, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 2, 1, 1, 3, 3, 1],
    [1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 2, 2, 5, 1, 5, 3, 3, 1, 2, 1, 1, 1, 1, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 10
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 4, 3, 5, 3, 4, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 2, 1, 1, 0],
    [1, 1, 1, 3, 2, 1, 1, 1, 3, 3, 3, 3, 1, 1, 2, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 2, 3, 2, 1, 2, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 2, 2, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 2, 2, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 2, 1, 3, 3, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 2, 1, 3, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 2, 2, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 11
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 2, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 1, 1, 2, 2, 2, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 2, 5, 2, 1, 1, 1, 2, 2, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1],
    [1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 2, 3, 3, 3, 3, 1],
    [1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 2, 1, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 2, 2, 1, 0],
    [1, 3, 3, 4, 3, 5, 3, 4, 3, 2, 1, 3, 3, 3, 3, 4, 2, 2, 1, 0],
    [1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 2, 2, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 3, 2, 1, 3, 3, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 12
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 2, 1, 1, 0, 1, 3, 1],
    [1, 2, 2, 4, 2, 5, 2, 4, 3, 3, 1, 3, 3, 3, 2, 2, 1, 0, 1, 3, 1],
    [1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 3, 3, 3, 2, 2, 1, 1, 1, 3, 1],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 3, 3, 3, 2, 2, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 2, 2, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 2, 2, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 2, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 2, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 13
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 3, 2, 2, 1, 1],
    [0, 1, 2, 2, 4, 2, 5, 2, 4, 3, 3, 1, 3, 3, 3, 3, 2, 2, 2, 1],
    [1, 1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 3, 3, 1, 2, 2, 2, 2, 1],
    [1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 1, 3, 3, 3, 3, 1, 1, 2, 2, 1],
    [1, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 2, 2, 1, 1],
    [1, 1, 3, 3, 5, 1, 2, 2, 2, 1, 3, 1, 1, 1, 1, 3, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 14
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 4, 2, 5, 2, 4, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 3, 1, 1, 1, 2, 3, 3, 3, 1, 1, 3, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 2, 2, 2, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 2, 2, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 2, 1, 2, 2, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 2, 2, 1, 2, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 0, 0, 0, 1, 2, 2, 1, 1, 3, 3, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 15
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 2, 2, 2, 2, 1, 1],
    [1, 2, 5, 2, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 3, 2, 2, 2, 3, 1],
    [1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 2, 2, 4, 2, 5, 2, 4, 3, 3, 1, 2, 2, 2, 3, 4, 3, 3, 1, 0],
    [1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 2, 2, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 1, 2, 4, 4, 4, 1, 3, 3, 3, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 2, 3, 1],
    [0, 1, 1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 3, 3, 1, 1, 2, 1, 1],
    [1, 1, 3, 3, 3, 1, 2, 2, 1, 1, 1, 1, 5, 3, 1, 1, 2, 2, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 2, 2, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 16
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 0, 1, 3, 1],
    [1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 1, 0, 1, 3, 1],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 3, 3, 3, 1, 1, 1, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 3, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 17
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 3, 3, 1],
    [1, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 3, 3, 5, 1, 5, 3, 3, 1, 3, 1, 1, 1, 1, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 18
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 1, 1, 3, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 3, 1, 3, 3, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 0, 1, 3, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 19
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 3, 3, 3, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 3, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 3, 3, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 20
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 3, 1, 1, 0, 1, 2, 1],
    [1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 2, 3, 3, 2, 1, 0, 1, 3, 1],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 3, 2, 3, 1, 1, 1, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 2, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 2, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 2, 3, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 2, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 21
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 3, 3, 2, 3, 3, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 2, 3, 3, 2, 3, 1, 1],
    [0, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 2, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 3, 3, 1],
    [1, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 3, 3, 5, 1, 5, 3, 2, 1, 3, 1, 1, 1, 1, 3, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 2, 3, 2, 3, 2, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 22
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 2, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 2, 1, 1, 1, 3, 3, 2, 3, 1, 1, 2, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 3, 3, 2, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 2, 3, 1, 1, 2, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 3, 1, 3, 2, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 3, 1, 2, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 23
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 2, 3, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 2, 3, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 3, 3, 3, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 2, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 2, 3, 2, 3, 3, 3, 1, 1, 2, 3, 3, 2, 3, 3, 3, 1],
    [1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 3, 3, 2, 3, 3, 3, 3, 3, 1],
    [1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 3, 2, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 2, 3, 1, 3, 2, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 24
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 2, 2, 3, 3, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0],
    [1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 2, 2, 2, 1, 1, 0, 1, 2, 1],
    [1, 3, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 3, 2, 2, 2, 1, 0, 1, 3, 1],
    [1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 3, 2, 3, 1, 1, 1, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 2, 2, 3, 3, 3, 3, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 2, 2, 2, 3, 3, 2, 2, 2, 3, 2, 2, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 2, 3, 3, 1, 4, 4, 4, 1, 2, 2, 2, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 3, 1, 4, 1, 3, 3, 2, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 25
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 2, 2, 3, 3, 3, 4, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 2, 2, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 3, 3, 3, 2, 2, 1, 1],
    [0, 1, 3, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 2, 1, 3, 3, 3, 3, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 2, 1, 1, 3, 3, 1],
    [1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 2, 2, 5, 1, 5, 3, 3, 1, 2, 1, 1, 1, 1, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 26
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 2, 2, 3, 3, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 5, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 2, 1, 1, 0],
    [1, 1, 1, 3, 2, 1, 1, 1, 3, 3, 3, 3, 1, 1, 2, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 2, 3, 2, 1, 2, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 2, 2, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 2, 2, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 2, 1, 3, 3, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 2, 1, 3, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 2, 2, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 27
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 2, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 1, 1, 2, 2, 2, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 2, 5, 2, 1, 1, 1, 2, 2, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1],
    [1, 3, 2, 2, 3, 3, 3, 4, 3, 3, 1, 3, 3, 2, 2, 3, 3, 3, 3, 1],
    [1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 2, 1, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 2, 2, 1, 0],
    [1, 3, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 3, 3, 3, 4, 2, 2, 1, 0],
    [1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 2, 2, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 3, 2, 1, 3, 3, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 28
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 2, 2, 4, 2, 2, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 2, 1, 1, 0, 1, 3, 1],
    [1, 2, 2, 2, 2, 5, 2, 3, 3, 3, 1, 3, 3, 3, 2, 2, 1, 0, 1, 3, 1],
    [1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 3, 3, 3, 2, 2, 1, 1, 1, 3, 1],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 3, 3, 3, 2, 2, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 2, 2, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 2, 2, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 2, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 2, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 29
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 2, 2, 4, 2, 2, 3, 4, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 3, 2, 2, 1, 1],
    [0, 1, 2, 2, 2, 2, 5, 2, 3, 3, 3, 1, 3, 3, 3, 3, 2, 2, 2, 1],
    [1, 1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 3, 3, 1, 2, 2, 2, 2, 1],
    [1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 1, 3, 3, 3, 3, 1, 1, 2, 2, 1],
    [1, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 2, 2, 1, 1],
    [1, 1, 3, 3, 5, 1, 2, 2, 2, 1, 3, 1, 1, 1, 1, 3, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 30
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 4, 2, 2, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 5, 2, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 3, 1, 1, 1, 2, 3, 3, 3, 1, 1, 3, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 2, 2, 2, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 2, 2, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 2, 1, 2, 2, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 2, 2, 1, 2, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 0, 0, 0, 1, 2, 2, 1, 1, 3, 3, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 31
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 2, 2, 2, 2, 1, 1],
    [1, 2, 5, 2, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 3, 2, 2, 2, 3, 1],
    [1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 2, 2, 4, 2, 2, 3, 4, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 2, 2, 2, 2, 5, 2, 3, 3, 3, 1, 2, 2, 2, 3, 4, 3, 3, 1, 0],
    [1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 2, 2, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 1, 2, 4, 4, 4, 1, 3, 3, 3, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 2, 3, 1],
    [0, 1, 1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 3, 3, 1, 1, 2, 1, 1],
    [1, 1, 3, 3, 3, 1, 2, 2, 1, 1, 1, 1, 5, 3, 1, 1, 2, 2, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 2, 2, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 32
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 3, 3, 3, 3, 1, 1, 0, 1, 3, 1],
    [1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 1, 0, 1, 3, 1],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 3, 3, 3, 1, 1, 1, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 3, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 33
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 3, 3, 1],
    [1, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 3, 3, 5, 1, 5, 3, 3, 1, 3, 1, 1, 1, 1, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 34
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 1, 1, 3, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 3, 1, 3, 3, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 0, 1, 3, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 35
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 3, 3, 3, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 3, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 3, 3, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 36
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 3, 3, 2, 3, 1, 1, 0, 1, 2, 1],
    [1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 2, 3, 3, 2, 1, 0, 1, 3, 1],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 3, 2, 3, 1, 1, 1, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 2, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 2, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 2, 3, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 2, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 37
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 3, 3, 2, 3, 3, 2, 1, 0],
    [0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 3, 2, 3, 3, 2, 3, 1, 1],
    [0, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 2, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 3, 3, 1],
    [1, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 3, 3, 5, 1, 5, 3, 2, 1, 3, 1, 1, 1, 1, 3, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 2, 3, 2, 3, 2, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 38
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 2, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 2, 1, 1, 1, 3, 3, 2, 3, 1, 1, 2, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 3, 3, 2, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 2, 3, 1, 1, 2, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 3, 1, 3, 2, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 3, 1, 2, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 39
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 2, 3, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 2, 3, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 3, 3, 3, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 2, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 2, 3, 2, 3, 3, 3, 1, 1, 2, 3, 3, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 3, 3, 3, 3, 3, 1],
    [1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 3, 2, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 2, 3, 1, 3, 2, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 40
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0],
    [1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 2, 1],
    [1, 3, 3, 4, 3, 3, 3, 4, 3, 2, 1, 3, 2, 2, 2, 1, 1, 0, 1, 2, 1],
    [1, 3, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 3, 2, 2, 2, 1, 0, 1, 3, 1],
    [1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 3, 2, 3, 1, 1, 1, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 2, 2, 3, 3, 3, 3, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 2, 2, 2, 3, 3, 2, 2, 2, 3, 2, 2, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 2, 3, 3, 1, 4, 4, 4, 1, 2, 2, 2, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 3, 1, 4, 1, 3, 3, 2, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 41
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 2, 2, 2, 1, 0],
    [0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 2, 1, 3, 3, 3, 3, 2, 2, 1, 1],
    [0, 1, 3, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 2, 1, 3, 3, 3, 3, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 2, 1, 1, 3, 3, 1],
    [1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 2, 2, 5, 1, 5, 3, 3, 1, 2, 1, 1, 1, 1, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 42
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 5, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 2, 1, 1, 0],
    [1, 1, 1, 3, 2, 1, 1, 1, 3, 3, 3, 3, 1, 1, 2, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 2, 3, 2, 1, 2, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 2, 2, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 2, 2, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 2, 1, 3, 3, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 2, 1, 3, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 2, 2, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 43
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 2, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 1, 1, 2, 2, 2, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 2, 5, 2, 1, 1, 1, 2, 2, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1],
    [1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 2, 3, 3, 3, 3, 1],
    [1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 2, 1, 1],
    [1, 3, 3, 4, 3, 3, 3, 4, 3, 2, 1, 3, 3, 3, 3, 3, 2, 2, 1, 0],
    [1, 3, 3, 3, 3, 5, 3, 3, 3, 2, 1, 3, 3, 3, 3, 4, 2, 2, 1, 0],
    [1, 2, 3, 3, 4, 3, 4, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 2, 2, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 3, 2, 1, 3, 3, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 44
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 2, 2, 4, 2, 2, 2, 4, 3, 3, 1, 3, 3, 3, 2, 1, 1, 0, 1, 3, 1],
    [1, 2, 2, 2, 2, 5, 2, 3, 3, 3, 1, 3, 3, 3, 2, 2, 1, 0, 1, 3, 1],
    [1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 3, 3, 3, 2, 2, 1, 1, 1, 3, 1],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 3, 3, 3, 2, 2, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 2, 2, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 2, 2, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 2, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 2, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 45
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 2, 2, 4, 2, 2, 2, 4, 3, 3, 1, 3, 3, 3, 3, 2, 2, 1, 1],
    [0, 1, 2, 2, 2, 2, 5, 2, 3, 3, 3, 1, 3, 3, 3, 3, 2, 2, 2, 1],
    [1, 1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 3, 3, 1, 2, 2, 2, 2, 1],
    [1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 1, 3, 3, 3, 3, 1, 1, 2, 2, 1],
    [1, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 2, 2, 1, 1],
    [1, 1, 3, 3, 5, 1, 2, 2, 2, 1, 3, 1, 1, 1, 1, 3, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 46
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 4, 2, 2, 2, 4, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 5, 2, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 3, 1, 1, 1, 2, 3, 3, 3, 1, 1, 3, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 2, 2, 2, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 2, 2, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 2, 1, 2, 2, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 2, 2, 1, 2, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 0, 0, 0, 1, 2, 2, 1, 1, 3, 3, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 47
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 2, 2, 2, 2, 1, 1],
    [1, 2, 5, 2, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 3, 2, 2, 2, 3, 1],
    [1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 2, 2, 4, 2, 2, 2, 4, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 2, 2, 2, 2, 5, 2, 3, 3, 3, 1, 2, 2, 2, 3, 4, 3, 3, 1, 0],
    [1, 2, 2, 2, 4, 2, 4, 3, 3, 3, 1, 2, 2, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 1, 2, 4, 4, 4, 1, 3, 3, 3, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 2, 3, 1],
    [0, 1, 1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 3, 3, 1, 1, 2, 1, 1],
    [1, 1, 3, 3, 3, 1, 2, 2, 1, 1, 1, 1, 5, 3, 1, 1, 2, 2, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 2, 2, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 48
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 0, 1, 3, 1],
    [1, 3, 4, 4, 3, 5, 3, 4, 4, 3, 1, 3, 3, 3, 3, 3, 1, 0, 1, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 1, 1, 1, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 3, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 49
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 3, 4, 4, 3, 5, 3, 4, 4, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 3, 3, 1],
    [1, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 3, 3, 5, 1, 5, 3, 3, 1, 3, 1, 1, 1, 1, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 50
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 4, 4, 3, 5, 3, 4, 4, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 1, 1, 3, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 3, 1, 3, 3, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 0, 1, 3, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 51
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 3, 3, 3, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 4, 4, 3, 5, 3, 4, 4, 3, 1, 3, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 3, 3, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 52
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 3, 1, 1, 0, 1, 2, 1],
    [1, 2, 4, 4, 3, 5, 3, 4, 4, 2, 1, 3, 2, 3, 3, 2, 1, 0, 1, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 2, 3, 1, 1, 1, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 2, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 2, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 2, 3, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 2, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 53
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 3, 3, 2, 3, 3, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 2, 3, 3, 2, 3, 1, 1],
    [0, 1, 2, 4, 4, 3, 5, 3, 4, 4, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 2, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 3, 3, 1],
    [1, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 3, 3, 5, 1, 5, 3, 2, 1, 3, 1, 1, 1, 1, 3, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 2, 3, 2, 3, 2, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 54
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 4, 4, 3, 5, 3, 4, 4, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 2, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 2, 1, 1, 1, 3, 3, 2, 3, 1, 1, 2, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 3, 3, 2, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 2, 3, 1, 1, 2, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 3, 1, 3, 2, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 3, 1, 2, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 55
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 2, 3, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 2, 3, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 3, 3, 3, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 2, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 2, 3, 2, 3, 3, 3, 1, 1, 2, 3, 3, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 3, 3, 3, 3, 3, 1],
    [1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 2, 4, 4, 3, 5, 3, 4, 4, 2, 1, 3, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 3, 2, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 2, 3, 1, 3, 2, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 56
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0],
    [1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 2, 2, 2, 1, 1, 0, 1, 2, 1],
    [1, 3, 4, 4, 3, 5, 3, 4, 4, 2, 1, 3, 3, 2, 2, 2, 1, 0, 1, 3, 1],
    [1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 2, 3, 1, 1, 1, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 2, 2, 3, 3, 3, 3, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 2, 2, 2, 3, 3, 2, 2, 2, 3, 2, 2, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 2, 3, 3, 1, 4, 4, 4, 1, 2, 2, 2, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 3, 3, 1, 4, 1, 3, 3, 2, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 3, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 57
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 2, 2, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 3, 3, 3, 2, 2, 1, 1],
    [0, 1, 3, 4, 4, 3, 5, 3, 4, 4, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 2, 1, 3, 3, 3, 3, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 2, 1, 1, 3, 3, 1],
    [1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 2, 2, 5, 1, 5, 3, 3, 1, 2, 1, 1, 1, 1, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 58
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 3, 4, 4, 3, 5, 3, 4, 4, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 2, 1, 1, 0],
    [1, 1, 1, 3, 2, 1, 1, 1, 3, 3, 3, 3, 1, 1, 2, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 3, 3, 3, 2, 3, 2, 1, 2, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 3, 3, 3, 2, 2, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 2, 2, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 2, 1, 3, 3, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 3, 2, 1, 3, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 1, 2, 2, 1, 1, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 59
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 2, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0, 1, 1, 2, 2, 2, 3, 1, 1],
    [1, 3, 5, 3, 1, 1, 1, 2, 5, 2, 1, 1, 1, 2, 2, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1],
    [1, 3, 2, 2, 3, 3, 3, 3, 3, 3, 1, 3, 3, 2, 2, 3, 3, 3, 3, 1],
    [1, 3, 2, 1, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 2, 1, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 2, 2, 1, 0],
    [1, 3, 4, 4, 3, 5, 3, 4, 4, 2, 1, 3, 3, 3, 3, 4, 2, 2, 1, 0],
    [1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 4, 4, 4, 3, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 4, 4, 4, 1, 3, 2, 2, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 3, 1, 1],
    [1, 1, 3, 3, 2, 1, 3, 3, 1, 1, 1, 1, 5, 3, 1, 1, 3, 3, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 5, 3, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 60
  [
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
    [1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0],
    [1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 1, 1, 1, 1, 1, 0, 1, 1, 3, 1],
    [1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 2, 1, 1, 0, 1, 3, 1],
    [1, 2, 4, 4, 2, 5, 2, 4, 4, 3, 1, 3, 3, 3, 2, 2, 1, 0, 1, 3, 1],
    [1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 2, 2, 1, 1, 1, 3, 1],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 3, 3, 3, 2, 2, 3, 1, 1, 1, 0],
    [0, 0, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 2, 2, 1, 4, 4, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 3, 3, 1, 2, 2, 1, 4, 1, 3, 3, 3, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 3, 1, 1, 2, 1, 4, 1, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 5, 1, 1, 2, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 61
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 3, 2, 2, 1, 1],
    [0, 1, 2, 4, 4, 2, 5, 2, 4, 4, 3, 1, 3, 3, 3, 3, 2, 2, 2, 1],
    [1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 1, 2, 2, 2, 2, 1],
    [1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 1, 3, 3, 3, 3, 1, 1, 2, 2, 1],
    [1, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 2, 2, 1, 1],
    [1, 1, 3, 3, 5, 1, 2, 2, 2, 1, 3, 1, 1, 1, 1, 3, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ],
  // 62
  [
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 4, 4, 2, 5, 2, 4, 4, 3, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 0, 0],
    [1, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 1, 1, 0],
    [1, 1, 1, 3, 3, 1, 1, 1, 2, 3, 3, 3, 1, 1, 3, 1, 0],
    [0, 0, 1, 1, 3, 1, 5, 2, 2, 2, 3, 3, 3, 1, 3, 1, 1],
    [0, 0, 0, 1, 3, 3, 1, 1, 2, 2, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 3, 4, 4, 4, 3, 3, 3, 3, 3, 1, 1, 3, 1],
    [0, 0, 0, 1, 1, 4, 4, 4, 3, 1, 1, 1, 2, 1, 2, 2, 1],
    [0, 0, 0, 0, 1, 4, 4, 4, 3, 1, 3, 2, 2, 1, 2, 1, 1],
    [0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 0, 0, 0, 1, 2, 2, 1, 1, 3, 3, 2, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 5, 1, 1, 1, 1, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 63
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 1, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0, 1, 1, 2, 2, 2, 2, 1, 1],
    [1, 2, 5, 2, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 3, 2, 2, 2, 3, 1],
    [1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 2, 2, 1, 2, 2, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 2, 4, 4, 2, 5, 2, 4, 4, 3, 1, 2, 2, 2, 3, 4, 3, 3, 1, 0],
    [1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 2, 2, 4, 4, 4, 3, 3, 1, 0],
    [0, 1, 2, 2, 2, 2, 2, 3, 3, 1, 1, 2, 4, 4, 4, 1, 3, 3, 3, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 2, 3, 1],
    [0, 1, 1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 3, 3, 1, 1, 2, 1, 1],
    [1, 1, 3, 3, 3, 1, 2, 2, 1, 1, 1, 1, 5, 3, 1, 1, 2, 2, 1, 0],
    [1, 5, 3, 1, 1, 1, 5, 1, 1, 0, 0, 1, 1, 1, 1, 2, 2, 1, 1, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
  ],
  // 64
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1],
    [1, 3, 1, 0, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 0, 1, 3, 3, 3, 3, 3, 1, 3, 3, 4, 3, 5, 3, 4, 3, 3, 1],
    [1, 3, 1, 1, 1, 3, 3, 3, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 3, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 65
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 4, 3, 5, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 1],
    [1, 3, 3, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 1, 1, 1, 1, 3, 1, 3, 3, 5, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 66
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 5, 3, 4, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 1],
    [0, 1, 3, 1, 1, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 1],
    [1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 3, 3, 1, 3, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 3, 1, 3, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 3, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 67
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 3, 3, 3, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [0, 1, 3, 3, 4, 3, 3, 3, 3, 1, 3, 3, 4, 3, 5, 3, 4, 3, 3, 1],
    [0, 1, 3, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 3, 3, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 68
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1],
    [1, 2, 1, 0, 1, 1, 3, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 0, 1, 2, 3, 3, 2, 3, 1, 2, 3, 4, 3, 5, 3, 4, 3, 2, 1],
    [1, 2, 1, 1, 1, 3, 2, 3, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 1, 3, 2, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 2, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 3, 2, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 2, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 69
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 2, 3, 3, 2, 3, 3, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0],
    [1, 1, 3, 2, 3, 3, 2, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 4, 3, 5, 3, 4, 3, 2, 1, 0],
    [1, 2, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 1],
    [1, 3, 3, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 1],
    [0, 1, 1, 2, 3, 1, 1, 1, 1, 3, 1, 2, 3, 5, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 2, 3, 2, 3, 2, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 70
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 4, 3, 5, 3, 4, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 2, 3, 5, 1],
    [0, 1, 2, 1, 1, 3, 2, 3, 3, 1, 1, 1, 2, 3, 1, 1, 1],
    [1, 1, 3, 1, 2, 3, 3, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 2, 1, 1, 3, 2, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 2, 3, 1, 3, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 2, 1, 3, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 71
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 3, 2, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 3, 2, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 3, 3, 3, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 3, 2, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 2, 3, 3, 2, 1, 1, 3, 3, 3, 2, 3, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [0, 1, 3, 3, 4, 3, 3, 3, 3, 1, 2, 3, 4, 3, 5, 3, 4, 3, 2, 1],
    [0, 1, 3, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 2, 3, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 2, 3, 1, 3, 2, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 72
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1],
    [1, 2, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1],
    [1, 2, 1, 0, 1, 1, 2, 2, 2, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 0, 1, 2, 2, 2, 3, 3, 1, 2, 3, 4, 3, 5, 3, 4, 3, 3, 1],
    [1, 3, 1, 1, 1, 3, 2, 3, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 3, 3, 3, 3, 3, 2, 2, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 2, 2, 3, 2, 2, 2, 3, 3, 2, 2, 2, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 2, 2, 2, 1, 4, 4, 4, 1, 3, 3, 2, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 2, 3, 3, 1, 4, 1, 3, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 73
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1, 0],
    [0, 1, 2, 2, 2, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1, 0],
    [1, 1, 2, 2, 3, 3, 3, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 4, 3, 5, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 1, 2, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1, 1],
    [1, 3, 3, 1, 1, 2, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1],
    [0, 1, 1, 3, 3, 1, 1, 1, 1, 2, 1, 3, 3, 5, 1, 5, 2, 2, 1, 1],
    [0, 0, 1, 1, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 74
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 4, 3, 5, 3, 4, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 2, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 3, 5, 1],
    [0, 1, 2, 1, 1, 3, 3, 3, 3, 1, 1, 1, 2, 3, 1, 1, 1],
    [1, 1, 2, 1, 2, 3, 2, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 2, 2, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 3, 3, 1, 2, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 3, 1, 2, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 2, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 75
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 2, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 2, 2, 2, 1, 1, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 2, 2, 2, 1, 1, 1, 2, 5, 2, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 2, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1],
    [1, 1, 2, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1],
    [0, 1, 2, 2, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [0, 1, 2, 2, 4, 3, 3, 3, 3, 1, 2, 3, 4, 3, 5, 3, 4, 3, 3, 1],
    [0, 1, 2, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1],
    [1, 2, 2, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 3, 3, 1, 2, 3, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 76
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1],
    [1, 3, 1, 0, 1, 1, 2, 3, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1],
    [1, 3, 1, 0, 1, 2, 2, 3, 3, 3, 1, 3, 3, 4, 2, 5, 2, 4, 2, 2, 1],
    [1, 3, 1, 1, 1, 2, 2, 3, 3, 3, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1],
    [1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [0, 1, 1, 1, 3, 2, 2, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 2, 2, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 2, 2, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 2, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 2, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 77
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1, 0],
    [1, 1, 2, 2, 3, 3, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 0],
    [1, 2, 2, 2, 3, 3, 3, 3, 1, 3, 3, 4, 2, 5, 2, 4, 2, 2, 1, 0],
    [1, 2, 2, 2, 2, 1, 3, 3, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1, 1],
    [1, 2, 2, 1, 1, 3, 3, 3, 3, 1, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1],
    [1, 1, 2, 2, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 2, 3, 1, 1, 1, 1, 3, 1, 2, 2, 2, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 78
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 4, 2, 5, 2, 4, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 1],
    [0, 1, 3, 1, 1, 3, 3, 3, 2, 1, 1, 1, 3, 3, 1, 1, 1],
    [1, 1, 3, 1, 3, 3, 3, 2, 2, 2, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 2, 2, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 2, 2, 1, 2, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 2, 1, 2, 2, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 3, 3, 1, 1, 2, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 2, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 79
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 2, 2, 2, 2, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0],
    [1, 3, 2, 2, 2, 3, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 2, 5, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1],
    [0, 1, 3, 3, 4, 3, 2, 2, 2, 1, 3, 3, 4, 2, 5, 2, 4, 2, 2, 1],
    [0, 1, 3, 3, 4, 4, 4, 2, 2, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1],
    [1, 3, 3, 3, 1, 4, 4, 4, 2, 1, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [1, 3, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 2, 1, 1, 3, 3, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1, 1, 0],
    [0, 1, 2, 2, 1, 1, 3, 5, 1, 1, 1, 1, 2, 2, 1, 3, 3, 3, 1, 1],
    [0, 1, 1, 2, 2, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 80
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1],
    [1, 3, 1, 0, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 0, 1, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1],
    [1, 3, 1, 1, 1, 3, 3, 3, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 3, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 81
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 1],
    [1, 3, 3, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 1, 1, 1, 1, 3, 1, 3, 3, 5, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 82
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 1],
    [0, 1, 3, 1, 1, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 1],
    [1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 3, 3, 1, 3, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 3, 1, 3, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 3, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 83
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 3, 3, 3, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [0, 1, 3, 3, 4, 3, 3, 3, 3, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1],
    [0, 1, 3, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 3, 3, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 84
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1],
    [1, 2, 1, 0, 1, 1, 3, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 0, 1, 2, 3, 3, 2, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1],
    [1, 2, 1, 1, 1, 3, 2, 3, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 1, 3, 2, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 2, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 3, 2, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 2, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 85
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0],
    [0, 1, 2, 3, 3, 2, 3, 3, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0],
    [1, 1, 3, 2, 3, 3, 2, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 0],
    [1, 2, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 1],
    [1, 3, 3, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 1],
    [0, 1, 1, 2, 3, 1, 1, 1, 1, 3, 1, 2, 3, 5, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 2, 3, 2, 3, 2, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 86
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 2, 3, 5, 1],
    [0, 1, 2, 1, 1, 3, 2, 3, 3, 1, 1, 1, 2, 3, 1, 1, 1],
    [1, 1, 3, 1, 2, 3, 3, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 2, 1, 1, 3, 2, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 2, 3, 1, 3, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 2, 1, 3, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 87
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 3, 2, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 3, 2, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 3, 3, 3, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 3, 2, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 2, 3, 3, 2, 1, 1, 3, 3, 3, 2, 3, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 2, 3, 3, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [0, 1, 3, 3, 4, 3, 3, 3, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1],
    [0, 1, 3, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 2, 3, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 2, 3, 1, 3, 2, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 88
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 3, 3, 2, 2, 3, 1],
    [1, 2, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1],
    [1, 2, 1, 0, 1, 1, 2, 2, 2, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 0, 1, 2, 2, 2, 3, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 3, 1],
    [1, 3, 1, 1, 1, 3, 2, 3, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 3, 3, 3, 3, 3, 2, 2, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 2, 2, 3, 2, 2, 2, 3, 3, 2, 2, 2, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 2, 2, 2, 1, 4, 4, 4, 1, 3, 3, 2, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 2, 3, 3, 1, 4, 1, 3, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 89
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 4, 3, 3, 3, 2, 2, 3, 1, 0],
    [0, 1, 2, 2, 2, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1, 0],
    [1, 1, 2, 2, 3, 3, 3, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 1, 2, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1, 1],
    [1, 3, 3, 1, 1, 2, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1],
    [0, 1, 1, 3, 3, 1, 1, 1, 1, 2, 1, 3, 3, 5, 1, 5, 2, 2, 1, 1],
    [0, 0, 1, 1, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 90
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 3, 3, 2, 2, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 5, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 2, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 3, 5, 1],
    [0, 1, 2, 1, 1, 3, 3, 3, 3, 1, 1, 1, 2, 3, 1, 1, 1],
    [1, 1, 2, 1, 2, 3, 2, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 2, 2, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 3, 3, 1, 2, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 3, 1, 2, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 2, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 91
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 2, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 2, 2, 2, 1, 1, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 2, 2, 2, 1, 1, 1, 2, 5, 2, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 2, 2, 3, 3, 1, 3, 3, 4, 3, 3, 3, 2, 2, 3, 1],
    [1, 1, 2, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1],
    [0, 1, 2, 2, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [0, 1, 2, 2, 4, 3, 3, 3, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 3, 1],
    [0, 1, 2, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1],
    [1, 2, 2, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 3, 3, 1, 2, 3, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 92
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 2, 2, 4, 2, 2, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1],
    [1, 3, 1, 0, 1, 1, 2, 3, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1],
    [1, 3, 1, 0, 1, 2, 2, 3, 3, 3, 1, 3, 3, 3, 2, 5, 2, 2, 2, 2, 1],
    [1, 3, 1, 1, 1, 2, 2, 3, 3, 3, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1],
    [1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [0, 1, 1, 1, 3, 2, 2, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 2, 2, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 2, 2, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 2, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 2, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 93
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 4, 3, 2, 2, 4, 2, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1, 0],
    [1, 1, 2, 2, 3, 3, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 0],
    [1, 2, 2, 2, 3, 3, 3, 3, 1, 3, 3, 3, 2, 5, 2, 2, 2, 2, 1, 0],
    [1, 2, 2, 2, 2, 1, 3, 3, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1, 1],
    [1, 2, 2, 1, 1, 3, 3, 3, 3, 1, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1],
    [1, 1, 2, 2, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 2, 3, 1, 1, 1, 1, 3, 1, 2, 2, 2, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 94
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 2, 2, 4, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 2, 5, 2, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 1],
    [0, 1, 3, 1, 1, 3, 3, 3, 2, 1, 1, 1, 3, 3, 1, 1, 1],
    [1, 1, 3, 1, 3, 3, 3, 2, 2, 2, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 2, 2, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 2, 2, 1, 2, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 2, 1, 2, 2, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 3, 3, 1, 1, 2, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 2, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 95
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 2, 2, 2, 2, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0],
    [1, 3, 2, 2, 2, 3, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 2, 5, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 4, 3, 2, 2, 4, 2, 2, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1],
    [0, 1, 3, 3, 4, 3, 2, 2, 2, 1, 3, 3, 3, 2, 5, 2, 2, 2, 2, 1],
    [0, 1, 3, 3, 4, 4, 4, 2, 2, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1],
    [1, 3, 3, 3, 1, 4, 4, 4, 2, 1, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [1, 3, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 2, 1, 1, 3, 3, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1, 1, 0],
    [0, 1, 2, 2, 1, 1, 3, 5, 1, 1, 1, 1, 2, 2, 1, 3, 3, 3, 1, 1],
    [0, 1, 1, 2, 2, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 96
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1],
    [1, 3, 1, 0, 1, 1, 3, 3, 3, 3, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1],
    [1, 3, 1, 0, 1, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1],
    [1, 3, 1, 1, 1, 3, 3, 3, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 3, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 97
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 1],
    [1, 3, 3, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 1, 1, 1, 1, 3, 1, 3, 3, 5, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 98
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 1],
    [0, 1, 3, 1, 1, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 1],
    [1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 3, 3, 1, 3, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 3, 1, 3, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 3, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 99
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 3, 3, 3, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1],
    [0, 1, 3, 3, 4, 3, 3, 3, 3, 1, 3, 3, 3, 3, 5, 3, 3, 3, 3, 1],
    [0, 1, 3, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 3, 3, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 100
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1],
    [1, 2, 1, 0, 1, 1, 3, 2, 3, 3, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1],
    [1, 3, 1, 0, 1, 2, 3, 3, 2, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1],
    [1, 2, 1, 1, 1, 3, 2, 3, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 1, 3, 2, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 2, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 3, 2, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 2, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 101
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 2, 3, 3, 2, 3, 3, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0],
    [1, 1, 3, 2, 3, 3, 2, 3, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 0],
    [1, 2, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 1],
    [1, 3, 3, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 1],
    [0, 1, 1, 2, 3, 1, 1, 1, 1, 3, 1, 2, 3, 5, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 2, 3, 2, 3, 2, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 102
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 2, 3, 5, 1],
    [0, 1, 2, 1, 1, 3, 2, 3, 3, 1, 1, 1, 2, 3, 1, 1, 1],
    [1, 1, 3, 1, 2, 3, 3, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 2, 1, 1, 3, 2, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 2, 3, 1, 3, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 2, 1, 3, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 103
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 3, 2, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 3, 2, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 3, 3, 3, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 3, 2, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 2, 3, 3, 2, 1, 1, 3, 3, 3, 2, 3, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 4, 3, 3, 3, 4, 3, 3, 1],
    [0, 1, 3, 3, 4, 3, 3, 3, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 2, 1],
    [0, 1, 3, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 3, 1],
    [1, 2, 3, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 2, 3, 1, 3, 2, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 104
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1],
    [1, 2, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1],
    [1, 2, 1, 0, 1, 1, 2, 2, 2, 3, 1, 2, 3, 4, 3, 3, 3, 4, 3, 3, 1],
    [1, 3, 1, 0, 1, 2, 2, 2, 3, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 3, 1],
    [1, 3, 1, 1, 1, 3, 2, 3, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 3, 3, 3, 3, 3, 2, 2, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 2, 2, 3, 2, 2, 2, 3, 3, 2, 2, 2, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 2, 2, 2, 1, 4, 4, 4, 1, 3, 3, 2, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 2, 3, 3, 1, 4, 1, 3, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 105
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1, 0],
    [0, 1, 2, 2, 2, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1, 0],
    [1, 1, 2, 2, 3, 3, 3, 3, 1, 2, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 1, 2, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1, 1],
    [1, 3, 3, 1, 1, 2, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1],
    [0, 1, 1, 3, 3, 1, 1, 1, 1, 2, 1, 3, 3, 5, 1, 5, 2, 2, 1, 1],
    [0, 0, 1, 1, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 106
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 4, 3, 3, 3, 4, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 5, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 2, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 3, 5, 1],
    [0, 1, 2, 1, 1, 3, 3, 3, 3, 1, 1, 1, 2, 3, 1, 1, 1],
    [1, 1, 2, 1, 2, 3, 2, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 2, 2, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 3, 3, 1, 2, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 3, 1, 2, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 2, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 107
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 2, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 2, 2, 2, 1, 1, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 2, 2, 2, 1, 1, 1, 2, 5, 2, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 2, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1],
    [1, 1, 2, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1],
    [0, 1, 2, 2, 3, 3, 3, 3, 3, 1, 2, 3, 4, 3, 3, 3, 4, 3, 3, 1],
    [0, 1, 2, 2, 4, 3, 3, 3, 3, 1, 2, 3, 3, 3, 5, 3, 3, 3, 3, 1],
    [0, 1, 2, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 4, 3, 4, 3, 3, 2, 1],
    [1, 2, 2, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 3, 3, 1, 2, 3, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 108
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1],
    [1, 3, 1, 0, 1, 1, 2, 3, 3, 3, 1, 3, 3, 4, 2, 2, 2, 4, 2, 2, 1],
    [1, 3, 1, 0, 1, 2, 2, 3, 3, 3, 1, 3, 3, 3, 2, 5, 2, 2, 2, 2, 1],
    [1, 3, 1, 1, 1, 2, 2, 3, 3, 3, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1],
    [1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [0, 1, 1, 1, 3, 2, 2, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 2, 2, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 2, 2, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 2, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 2, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 109
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1, 0],
    [1, 1, 2, 2, 3, 3, 3, 3, 1, 3, 3, 4, 2, 2, 2, 4, 2, 2, 1, 0],
    [1, 2, 2, 2, 3, 3, 3, 3, 1, 3, 3, 3, 2, 5, 2, 2, 2, 2, 1, 0],
    [1, 2, 2, 2, 2, 1, 3, 3, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1, 1],
    [1, 2, 2, 1, 1, 3, 3, 3, 3, 1, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1],
    [1, 1, 2, 2, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 2, 3, 1, 1, 1, 1, 3, 1, 2, 2, 2, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 110
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 4, 2, 2, 2, 4, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 2, 5, 2, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 1],
    [0, 1, 3, 1, 1, 3, 3, 3, 2, 1, 1, 1, 3, 3, 1, 1, 1],
    [1, 1, 3, 1, 3, 3, 3, 2, 2, 2, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 2, 2, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 2, 2, 1, 2, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 2, 1, 2, 2, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 3, 3, 1, 1, 2, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 2, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 111
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 2, 2, 2, 2, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0],
    [1, 3, 2, 2, 2, 3, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 2, 5, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 4, 2, 2, 2, 4, 2, 2, 1],
    [0, 1, 3, 3, 4, 3, 2, 2, 2, 1, 3, 3, 3, 2, 5, 2, 2, 2, 2, 1],
    [0, 1, 3, 3, 4, 4, 4, 2, 2, 1, 3, 3, 3, 4, 2, 4, 2, 2, 2, 1],
    [1, 3, 3, 3, 1, 4, 4, 4, 2, 1, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [1, 3, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 2, 1, 1, 3, 3, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1, 1, 0],
    [0, 1, 2, 2, 1, 1, 3, 5, 1, 1, 1, 1, 2, 2, 1, 3, 3, 3, 1, 1],
    [0, 1, 1, 2, 2, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 112
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1],
    [1, 3, 1, 0, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 0, 1, 3, 3, 3, 3, 3, 1, 3, 4, 4, 3, 5, 3, 4, 4, 3, 1],
    [1, 3, 1, 1, 1, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 3, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 113
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0],
    [1, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 4, 4, 3, 5, 3, 4, 4, 3, 1, 0],
    [1, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 3, 3, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 3, 3, 1, 1, 1, 1, 3, 1, 3, 3, 5, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 114
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 4, 4, 3, 5, 3, 4, 4, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 1],
    [0, 1, 3, 1, 1, 3, 3, 3, 3, 1, 1, 1, 3, 3, 1, 1, 1],
    [1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 3, 3, 1, 3, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 3, 1, 3, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 3, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 115
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 3, 3, 3, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 3, 3, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [0, 1, 3, 3, 4, 3, 3, 3, 3, 1, 3, 4, 4, 3, 5, 3, 4, 4, 3, 1],
    [0, 1, 3, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 116
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1],
    [1, 2, 1, 0, 1, 1, 3, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 0, 1, 2, 3, 3, 2, 3, 1, 2, 4, 4, 3, 5, 3, 4, 4, 2, 1],
    [1, 2, 1, 1, 1, 3, 2, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 2, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 2, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 3, 3, 3, 3, 2, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 2, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 117
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 2, 3, 3, 2, 3, 3, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0],
    [1, 1, 3, 2, 3, 3, 2, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 4, 4, 3, 5, 3, 4, 4, 2, 1, 0],
    [1, 2, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [1, 3, 3, 1, 1, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 1],
    [0, 1, 1, 2, 3, 1, 1, 1, 1, 3, 1, 2, 3, 5, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 2, 3, 2, 3, 2, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 118
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 3, 2, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 4, 4, 3, 5, 3, 4, 4, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 2, 3, 5, 1],
    [0, 1, 2, 1, 1, 3, 2, 3, 3, 1, 1, 1, 2, 3, 1, 1, 1],
    [1, 1, 3, 1, 2, 3, 3, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 2, 1, 1, 3, 2, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 2, 3, 1, 3, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 2, 1, 3, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 119
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 3, 2, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 3, 2, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 3, 3, 3, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 3, 2, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 2, 3, 3, 2, 1, 1, 3, 3, 3, 2, 3, 2, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 3, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 3, 1, 3, 3, 3, 1, 3, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [0, 1, 3, 3, 4, 3, 3, 3, 3, 1, 2, 4, 4, 3, 5, 3, 4, 4, 2, 1],
    [0, 1, 3, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 2, 3, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 2, 3, 1, 3, 2, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 120
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1],
    [1, 2, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1],
    [1, 2, 1, 0, 1, 1, 2, 2, 2, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 1, 0, 1, 2, 2, 2, 3, 3, 1, 2, 4, 4, 3, 5, 3, 4, 4, 3, 1],
    [1, 3, 1, 1, 1, 3, 2, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 1, 1, 3, 3, 3, 3, 3, 2, 2, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 2, 2, 3, 2, 2, 2, 3, 3, 2, 2, 2, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 2, 2, 2, 1, 4, 4, 4, 1, 3, 3, 2, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 2, 3, 3, 1, 4, 1, 3, 3, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 3, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 5, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 121
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1, 0],
    [0, 1, 2, 2, 2, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1, 0],
    [1, 1, 2, 2, 3, 3, 3, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 2, 4, 4, 3, 5, 3, 4, 4, 3, 1, 0],
    [1, 3, 3, 3, 3, 1, 2, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 1],
    [1, 3, 3, 1, 1, 2, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1],
    [1, 1, 3, 3, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1],
    [0, 1, 1, 3, 3, 1, 1, 1, 1, 2, 1, 3, 3, 5, 1, 5, 2, 2, 1, 1],
    [0, 0, 1, 1, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 122
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 2, 1, 1, 1, 3, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 2, 4, 4, 3, 5, 3, 4, 4, 3, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 2, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 3, 5, 1],
    [0, 1, 2, 1, 1, 3, 3, 3, 3, 1, 1, 1, 2, 3, 1, 1, 1],
    [1, 1, 2, 1, 2, 3, 2, 3, 3, 3, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 2, 2, 3, 3, 3, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 3, 3, 1, 2, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 3, 1, 2, 3, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 1, 1, 2, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 5, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 123
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 2, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 3, 2, 2, 2, 1, 1, 0, 0, 1, 2, 1, 0, 0, 0, 1, 3, 1, 0],
    [1, 3, 3, 3, 2, 2, 2, 1, 1, 1, 2, 5, 2, 1, 1, 1, 3, 5, 3, 1],
    [1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 3, 3, 3, 3, 2, 2, 3, 3, 1, 3, 3, 3, 3, 3, 3, 2, 2, 3, 1],
    [1, 1, 2, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 1, 2, 3, 1],
    [0, 1, 2, 2, 3, 3, 3, 3, 3, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    [0, 1, 2, 2, 4, 3, 3, 3, 3, 1, 2, 4, 4, 3, 5, 3, 4, 4, 3, 1],
    [0, 1, 2, 3, 4, 4, 4, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1],
    [1, 2, 2, 3, 1, 4, 4, 4, 3, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 0],
    [1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 3, 1, 1, 3, 3, 1, 1, 1, 3, 3, 3, 2, 2, 2, 2, 1, 1, 0],
    [0, 1, 3, 3, 1, 1, 3, 5, 1, 1, 1, 1, 3, 3, 1, 2, 3, 3, 1, 1],
    [0, 1, 1, 3, 5, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 124
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1],
    [0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1],
    [1, 3, 1, 1, 0, 1, 1, 1, 1, 1, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1],
    [1, 3, 1, 0, 1, 1, 2, 3, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1],
    [1, 3, 1, 0, 1, 2, 2, 3, 3, 3, 1, 3, 4, 4, 2, 5, 2, 4, 4, 2, 1],
    [1, 3, 1, 1, 1, 2, 2, 3, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1],
    [1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [0, 1, 1, 1, 3, 2, 2, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 4, 4, 1, 2, 2, 3, 3, 3, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 3, 3, 3, 1, 4, 1, 2, 2, 1, 3, 3, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 4, 1, 2, 1, 1, 3, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 3, 2, 1, 1, 5, 1, 1, 5, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0]
  ],
  // 125
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 1, 1, 1, 1, 3, 3, 1, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [0, 1, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1, 0],
    [1, 1, 2, 2, 3, 3, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 0],
    [1, 2, 2, 2, 3, 3, 3, 3, 1, 3, 4, 4, 2, 5, 2, 4, 4, 2, 1, 0],
    [1, 2, 2, 2, 2, 1, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 1],
    [1, 2, 2, 1, 1, 3, 3, 3, 3, 1, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1],
    [1, 1, 2, 2, 1, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 1],
    [0, 1, 1, 2, 3, 1, 1, 1, 1, 3, 1, 2, 2, 2, 1, 5, 3, 3, 1, 1],
    [0, 0, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  // 126
  [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 5, 3, 1, 1, 1, 2, 5, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 3, 3, 2, 2, 2, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 4, 4, 2, 5, 2, 4, 4, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 1],
    [0, 1, 3, 1, 1, 3, 3, 3, 2, 1, 1, 1, 3, 3, 1, 1, 1],
    [1, 1, 3, 1, 3, 3, 3, 2, 2, 2, 5, 1, 3, 1, 1, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 2, 2, 1, 1, 3, 3, 1, 0, 0, 0],
    [1, 3, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 3, 1, 0, 0, 0],
    [1, 2, 2, 1, 2, 1, 1, 1, 3, 4, 4, 4, 1, 1, 0, 0, 0],
    [1, 1, 2, 1, 2, 2, 3, 1, 3, 4, 4, 4, 1, 0, 0, 0, 0],
    [0, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 2, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 2, 3, 3, 1, 1, 2, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 2, 1, 1, 1, 1, 5, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
  ],
  // 127
  [
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 3, 3, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 3, 3, 1, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 2, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
    [1, 1, 2, 2, 2, 2, 1, 1, 0, 0, 1, 3, 1, 0, 0, 0, 1, 2, 1, 0],
    [1, 3, 2, 2, 2, 3, 3, 1, 1, 1, 3, 5, 3, 1, 1, 1, 2, 5, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1],
    [1, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 2, 2, 1, 2, 2, 1],
    [0, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1],
    [0, 1, 3, 3, 4, 3, 2, 2, 2, 1, 3, 4, 4, 2, 5, 2, 4, 4, 2, 1],
    [0, 1, 3, 3, 4, 4, 4, 2, 2, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1],
    [1, 3, 3, 3, 1, 4, 4, 4, 2, 1, 1, 3, 3, 2, 2, 2, 2, 2, 1, 0],
    [1, 3, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 2, 1, 1, 3, 3, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 1, 1, 0],
    [0, 1, 2, 2, 1, 1, 3, 5, 1, 1, 1, 1, 2, 2, 1, 3, 3, 3, 1, 1],
    [0, 1, 1, 2, 2, 1, 1, 1, 1, 0, 0, 1, 1, 5, 1, 1, 1, 3, 5, 1],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1]
  ],
  // 128 - sleeping cat
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 7, 7, 7, 7, 7, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 0],
    [0, 0, 0, 0, 7, 7, 7, 7, 7, 7, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 7, 7, 7, 7, 7, 7, 0, 0, 0],
    [0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 7, 7, 7, 7, 7, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 3, 1, 0, 0, 0, 1, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 5, 3, 1, 1, 1, 3, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 1, 3, 3, 6, 3, 3, 3, 6, 3, 3, 1, 1, 3, 3, 1, 1, 1, 1, 0],
    [0, 1, 3, 6, 7, 6, 3, 6, 7, 6, 3, 1, 3, 3, 3, 3, 3, 3, 1, 0],
    [0, 1, 3, 3, 6, 3, 3, 3, 6, 3, 3, 1, 3, 3, 3, 3, 3, 3, 1, 1],
    [0, 1, 3, 4, 4, 3, 5, 3, 4, 4, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1],
    [1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 1, 3, 3, 3, 3, 1],
    [1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 1, 1, 3, 3, 1],
    [1, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 3, 1, 3, 3, 1, 1],
    [1, 1, 3, 3, 5, 1, 5, 3, 3, 1, 3, 1, 1, 1, 1, 3, 3, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  ]
];

// ../../up/ordpool-space_ordpool-parser/src/cat21/mooncat-parser.traits.ts
var eyesPositions = [
  {
    traits: "Standing-Left",
    position: [8, 2]
  },
  {
    traits: "Sleeping-Left",
    position: [11, 4]
  },
  {
    traits: "Pouncing-Left",
    position: [4, 5]
  },
  {
    traits: "Stalking-Left",
    position: [10, 3]
  },
  {
    traits: "Standing-Right",
    position: [8, 12]
  },
  {
    traits: "Sleeping-Right",
    position: [11, 11]
  },
  {
    traits: "Pouncing-Right",
    position: [4, 9]
  },
  {
    traits: "Stalking-Right",
    position: [10, 12]
  }
];
var laserEyesPattern = [
  [0, 6, 0, 0, 0, 6, 0],
  [6, 7, 6, 0, 6, 7, 6],
  [0, 6, 0, 0, 0, 6, 0]
];
var crownPattern = [
  [8, 9, 0, 0, 0, 8, 0, 0, 0, 9, 8],
  [8, 9, 9, 0, 8, 8, 8, 0, 9, 9, 8],
  [8, 8, 9, 8, 8, 9, 8, 8, 9, 8, 8],
  [0, 8, 8, 9, 9, 8, 9, 9, 8, 8, 0]
];
var blackSunglassesPattern = [
  [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10],
  [0, 0, 10, 10, 10, 10, 0, 10, 10, 10, 10, 0],
  [0, 0, 0, 10, 10, 0, 0, 0, 10, 10, 0, 0]
];
var laserEyesBlackSunglassesPattern = [
  [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10],
  [0, 0, 10, 10, 0, 10, 0, 10, 0, 10, 10, 0],
  [0, 0, 0, 10, 10, 0, 0, 0, 10, 10, 0, 0]
];
var coolSunglassesPattern = [
  [0, 10, 10, 10, 10, 10, 0, 10, 10, 10, 10, 10],
  [0, 10, 11, 11, 11, 10, 10, 10, 11, 11, 11, 10],
  [10, 10, 12, 12, 12, 10, 0, 10, 12, 12, 12, 10],
  [0, 10, 13, 13, 13, 10, 0, 10, 13, 13, 13, 10],
  [0, 0, 10, 10, 10, 0, 0, 0, 10, 10, 10, 0]
];
var laserEyesCoolSunglassesPattern = [
  [0, 10, 10, 10, 10, 10, 0, 10, 10, 10, 10, 10],
  [0, 10, 11, 11, 0, 10, 10, 10, 0, 11, 11, 10],
  [10, 10, 12, 12, 12, 10, 0, 10, 12, 12, 12, 10],
  [0, 10, 13, 13, 13, 10, 0, 10, 13, 13, 13, 10],
  [0, 0, 10, 10, 10, 0, 0, 0, 10, 10, 10, 0]
];
var threeDimensionsGlassesPattern = [
  [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10],
  [0, 0, 10, 11, 11, 11, 10, 12, 12, 12, 10, 0],
  [0, 0, 10, 11, 11, 11, 10, 12, 12, 12, 10, 0],
  [0, 0, 10, 10, 10, 10, 0, 10, 10, 10, 10, 0]
];
var nounsGlassesPattern = [
  [0, 0, 10, 10, 10, 10, 0, 10, 10, 10, 10],
  [10, 10, 10, 11, 12, 10, 10, 10, 11, 12, 10],
  [10, 0, 10, 11, 12, 10, 0, 10, 11, 12, 10],
  [0, 0, 10, 10, 10, 10, 0, 10, 10, 10, 10]
];
function enlargeAndAlignDesign(originalDesign) {
  const gridWidth = 22;
  const gridHeight = 22;
  const bottomPadding = 1;
  const catWidth = originalDesign[0].length;
  const catHeight = originalDesign.length;
  const xOffset = Math.floor((gridWidth - catWidth) / 2);
  const yOffset = Math.max(gridHeight - catHeight - bottomPadding, 0);
  const enlargedDesign = Array.from({ length: gridHeight }, () => Array(gridWidth).fill(0));
  for (let rowIndex = 0; rowIndex < catHeight; rowIndex++) {
    for (let colIndex = 0; colIndex < catWidth; colIndex++) {
      const newRow = rowIndex + yOffset;
      const newCol = colIndex + xOffset;
      enlargedDesign[newRow][newCol] = originalDesign[rowIndex][colIndex];
    }
  }
  return enlargedDesign;
}
function decodeTraits(designIndex) {
  const poses = ["Standing", "Sleeping", "Pouncing", "Stalking"];
  const expressions = ["Smile", "Grumpy", "Pouting", "Shy"];
  const patterns = ["Solid", "Striped", "Eyepatch", "Half/Half"];
  const pose = poses[designIndex % 4];
  const expression = expressions[Math.floor(designIndex / 16) % 4];
  const pattern = patterns[Math.floor(designIndex / 4) % 4];
  const facing = designIndex < 64 ? "Left" : "Right";
  return {
    pose,
    expression,
    pattern,
    facing
  };
}
function alterDesign(design, position, newPattern) {
  const alteredDesign = design.map((row) => [...row]);
  const [startRow, startColumn] = position;
  for (let row = 0; row < newPattern.length; row++) {
    for (let column = 0; column < newPattern[row].length; column++) {
      const designRow = startRow + row;
      const designColumn = startColumn + column;
      if (alteredDesign[designRow] !== void 0 && alteredDesign[designRow][designColumn] !== void 0) {
        if (newPattern[row][column] > 0) {
          alteredDesign[designRow][designColumn] = newPattern[row][column];
        }
      }
    }
  }
  return alteredDesign;
}
function getEyesPosition(designIndex, rowOffset = 0, colOffset = 0) {
  const traits = decodeTraits(designIndex);
  const poseFacingKey = `${traits.pose}-${traits.facing}`;
  const eyesPosition = eyesPositions.find((x) => x.traits == poseFacingKey);
  if (!eyesPosition) {
    return [-99, -99];
  }
  return [eyesPosition.position[0] + rowOffset, eyesPosition.position[1] + colOffset];
}
function applyLaserEyes(design, designIndex) {
  const position = getEyesPosition(designIndex);
  return alterDesign(design, position, laserEyesPattern);
}
function applyCrown(design, designIndex) {
  const position = getEyesPosition(designIndex, -4, -2);
  return alterDesign(design, position, crownPattern);
}
function applyBlackSunglasses(design, designIndex) {
  const position = getEyesPosition(designIndex, 0, -3);
  return alterDesign(design, position, blackSunglassesPattern);
}
function applyLaserEyesBlackSunglasses(design, designIndex) {
  const position = getEyesPosition(designIndex, 0, -3);
  return alterDesign(design, position, laserEyesBlackSunglassesPattern);
}
function applyCoolSunglasses(design, designIndex) {
  const position = getEyesPosition(designIndex, 0, -3);
  return alterDesign(design, position, coolSunglassesPattern);
}
function applyLaserEyesCoolSunglasses(design, designIndex) {
  const position = getEyesPosition(designIndex, 0, -3);
  return alterDesign(design, position, laserEyesCoolSunglassesPattern);
}
function applyThreeDimensionsGlasses(design, designIndex) {
  const position = getEyesPosition(designIndex, 0, -3);
  return alterDesign(design, position, threeDimensionsGlassesPattern);
}
function applyNounsGlasses(design, designIndex) {
  const position = getEyesPosition(designIndex, 0, -3);
  return alterDesign(design, position, nounsGlassesPattern);
}

// ../../up/ordpool-space_ordpool-parser/src/cat21/mooncat-parser.ts
var MooncatParser = class _MooncatParser {
  /**
   * Parses a modified Mooncat design based on the given transaction ID + block ID + feeRate.
   *
   * @param catHash - concatenated transactionId and blockId
   * @param feeRate - the fee rate of the transaction in sat/vB
   * @returns Mooncat design as a 2D array.
   */
  static parse(catHash, feeRate) {
    const bytes = hexToBytes(catHash);
    const genesis = bytes[0] === 79;
    const k = bytes[1];
    const saturationSeed = bytes[1];
    const dark_r = bytes[2];
    const dark_g = bytes[3];
    const dark_b = bytes[4];
    const laserEyesByte = bytes[5];
    const orangeLaserEyes = laserEyesByte >= 0 && laserEyesByte <= 50;
    const greenLaserEyes = laserEyesByte >= 51 && laserEyesByte <= 101;
    const redLaserEyes = laserEyesByte >= 102 && laserEyesByte <= 152;
    const blueLaserEyes = laserEyesByte >= 153 && laserEyesByte <= 203;
    const noLaserEyes = laserEyesByte >= 204 && laserEyesByte <= 255;
    const backgroundByte = bytes[6];
    const block9Background = backgroundByte >= 0 && backgroundByte <= 63;
    const orangeBackground = backgroundByte >= 64 && backgroundByte <= 127;
    const whitepaperBackground = backgroundByte >= 128 && backgroundByte <= 191;
    const cyberpunkBackground = backgroundByte >= 192 && backgroundByte <= 255;
    const crown = bytes[7] >= 120 && bytes[7] <= 145;
    const glassesByte = bytes[8];
    const blackSunglasses = glassesByte >= 0 && glassesByte <= 25;
    const coolSunglasses = glassesByte >= 26 && glassesByte <= 51;
    const threeDimensionsGlasses = noLaserEyes && glassesByte >= 52 && glassesByte <= 77;
    const nounsGlasses = noLaserEyes && glassesByte >= 78 && glassesByte <= 153;
    const inverted = k >= 128;
    const designIndex = k % 128;
    let design = enlargeAndAlignDesign(designs[designIndex]);
    const [dark1, dark2, dark3, dark4] = deriveDarkPalette(dark_r, dark_g, dark_b);
    let glassesColors = [];
    let glassesName = "None";
    if (!noLaserEyes) {
      design = applyLaserEyes(design, designIndex);
    }
    if (noLaserEyes && blackSunglasses) {
      glassesName = "Black";
      glassesColors = ["#000000"];
      design = applyBlackSunglasses(design, designIndex);
    }
    if (!noLaserEyes && blackSunglasses) {
      glassesName = "Black";
      glassesColors = ["#000000"];
      design = applyLaserEyesBlackSunglasses(design, designIndex);
    }
    if (noLaserEyes && coolSunglasses) {
      glassesName = "Cool";
      glassesColors = ["#000000", dark3, dark2, dark1];
      design = applyCoolSunglasses(design, designIndex);
    }
    if (!noLaserEyes && coolSunglasses) {
      glassesName = "Cool";
      glassesColors = ["#000000", dark3, dark2, dark1];
      design = applyLaserEyesCoolSunglasses(design, designIndex);
    }
    if (threeDimensionsGlasses) {
      glassesName = "3D";
      glassesColors = ["#ffffff", "#328dfd", "#fd3232"];
      design = applyThreeDimensionsGlasses(design, designIndex);
    }
    if (nounsGlasses) {
      glassesName = "Nouns";
      let firstColor = "#f3322c";
      const colorMappings = [
        { range: [78, 81], color: "#ff638d" },
        // hip rose
        { range: [82, 85], color: "#2b83f6" },
        // blue med saturated
        { range: [86, 89], color: "#5648ed" },
        // blue
        { range: [90, 93], color: "#8dd122" },
        // frog green
        { range: [94, 97], color: "#9cb4b8" },
        // grey light
        { range: [98, 101], color: "#e8705b" },
        // guava
        { range: [102, 105], color: "#d19a54" },
        // honey
        { range: [106, 109], color: "#b9185c" },
        // magenta
        { range: [110, 113], color: "#fe500c" },
        // orange
        { range: [114, 117], color: "#d7d3cd" },
        // smoke
        { range: [118, 121], color: "#4bea69" },
        // teal
        { range: [122, 126], color: "#ec5b43" },
        // watermelon
        { range: [127, 130], color: "#ffef16" }
        // yellow saturated
      ];
      for (const { range, color } of colorMappings) {
        if (glassesByte >= range[0] && glassesByte <= range[1]) {
          firstColor = color;
          break;
        }
      }
      glassesColors = [firstColor, "#ffffff", "#000000"];
      design = applyNounsGlasses(design, designIndex);
    }
    if (crown) {
      design = applyCrown(design, designIndex);
    }
    let colors;
    let laserEyesColors = [null, null];
    let laserEyesName = "None";
    let crownColors = orangeBackground ? ["#b8d8e7", "#cbe3f0"] : ["#ffaf51", "#ffcf39"];
    if (redLaserEyes) {
      laserEyesColors = ["#ff0000", "#ff9900"];
      laserEyesName = "Red";
    } else if (greenLaserEyes) {
      laserEyesColors = ["#009900", "#33ff00"];
      laserEyesName = "Green";
    } else if (blueLaserEyes) {
      laserEyesColors = ["#0033cc", "#66ccff"];
      laserEyesName = "Blue";
    } else if (orangeLaserEyes) {
      laserEyesColors = ["#ff9900", "#ffe0b3"];
      laserEyesName = "Orange";
    }
    const { rgb, saturation } = feeRateToColor(feeRate, saturationSeed);
    colors = derivePalette(rgb[0], rgb[1], rgb[2], saturation);
    if (feeRate >= 69 && feeRate < 70) {
      colors[1] = "#ff0000";
      colors[2] = "#ffa500";
      colors[3] = "#ffff00";
    }
    if (genesis) {
      if (inverted) {
        colors = [null, "#555555", "#d3d3d3", "#ffffff", "#aaaaaa", "#ff9999"];
      } else {
        colors = [null, "#555555", "#222222", "#111111", "#bbbbbb", "#ff9999"];
      }
    }
    colors = [
      ...colors,
      // 0 to 5
      laserEyesColors[0],
      // 6
      laserEyesColors[1],
      // 7
      crownColors[0],
      // 8
      crownColors[1],
      // 9
      ...glassesColors
      // 10 to 13
    ];
    const catData = design.map((row) => {
      return row.map((cell) => colors[cell]);
    });
    const designTraits = decodeTraits(designIndex);
    const genderName = designIndex < 64 ? "Female" : "Male";
    let backgroundColors = ["#ff9900"];
    let backgroundName = "Orange";
    if (block9Background) {
      backgroundName = "Block9";
      backgroundColors = inverted ? [dark2, dark4, dark3, "#ff9900", "#cc7a00", "#ffad33"] : [dark2, dark3, dark4, "#ff9900", "#ffad33", "#cc7a00"];
    } else if (cyberpunkBackground) {
      const [, , , c4] = derivePalette(dark_r, dark_g, dark_b);
      backgroundColors = inverted ? [dark1, c4] : [c4, dark1];
      backgroundName = "Cyberpunk";
    } else if (whitepaperBackground) {
      const [, , , c4] = derivePalette(dark_r, dark_g, dark_b);
      backgroundColors = inverted ? ["#ffffff", dark2] : [c4, "#ffffff"];
      backgroundName = "Whitepaper";
    }
    const crownName = crown ? orangeBackground ? "Diamond" : "Gold" : "None";
    const traits = {
      genesis,
      catColors: [
        colors[1],
        colors[2],
        colors[3],
        colors[4],
        colors[5]
      ],
      backgroundColors,
      gender: genderName,
      designIndex,
      designPose: designTraits.pose,
      designExpression: designTraits.expression,
      designPattern: designTraits.pattern,
      designFacing: designTraits.facing,
      laserEyes: laserEyesName,
      background: backgroundName,
      crown: crownName,
      glasses: glassesName,
      glassesColors
    };
    return {
      catData,
      traits
    };
  }
  /**
   * Returns a placeholder cat 2D array
   *
   * @returns Mooncat design.
   */
  static parsePlaceholder() {
    let colors = [null, "#bbbbbb", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#555555"];
    const design = enlargeAndAlignDesign(designs[128]);
    const catData = design.map((row) => {
      return row.map((cell) => colors[cell]);
    });
    return {
      catData,
      traits: null
    };
  }
  /**
   * Generates an SVG representation of a Mooncat from a given catHash.
   *
   * This function parses the Mooncat design from the catHash (transactionId + blockId) and constructs an SVG
   * image, where each pixel of the Mooncat design is represented as an SVG rectangle.
   *
   * @param catHash - transactionId in hex format
   * @param blockId - blockId in hex format
   * @param feeRate - the fee rate of the transaction in sat/vB
   * @returns The traits and a string containing the SVG markup of the Mooncat.
   */
  static parseAndGenerateSvg(catHash, feeRate) {
    let parsed;
    if (catHash) {
      parsed = _MooncatParser.parse(catHash, feeRate);
    } else {
      parsed = _MooncatParser.parsePlaceholder();
    }
    const catData = parsed.catData;
    const traits = parsed.traits;
    let svg = `<svg viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">
`;
    switch (traits?.background) {
      case "Block9": {
        const rows = 14;
        const columns = 17;
        const cubeSize = 2.21;
        svg += getIsomometricCubePattern(rows, columns, cubeSize, 22, 22, traits.backgroundColors);
        break;
      }
      case "Cyberpunk": {
        svg += getCypherpunksManifestoText(traits.backgroundColors);
        break;
      }
      case "Whitepaper": {
        svg += getWhitepaperText(traits.backgroundColors);
        break;
      }
      default: {
        const bgColor = traits?.backgroundColors[0] || "#000000";
        svg += getBgRect(bgColor);
        break;
      }
    }
    for (let rowIndex = 0; rowIndex < 22; rowIndex++) {
      for (let colIndex = 0; colIndex < 22; colIndex++) {
        const color = catData[rowIndex][colIndex];
        if (color) {
          svg += `<rect x="${colIndex}" y="${rowIndex}" width="1" height="1" fill="${color}" stroke="${color}" stroke-width="0.05" />
`;
        }
      }
    }
    svg += "</svg>";
    return {
      svg,
      traits
    };
  }
};

// ../../up/ordpool-space_ordpool-parser/src/cat21/cat21-parser.service.ts
var Cat21ParserService = class _Cat21ParserService {
  /**
   * Parses a transaction to determine if it is a valid CAT-21 mint transaction.
   *
   * @param transaction - The transaction to parse.
   * @returns A ParsedCat object if the transaction is a valid CAT-21 transaction, otherwise null.
   *          For unconfirmed transactions the SVG is a placeholder image and the traits are null
   */
  static parse(transaction, onError) {
    try {
      if (!_Cat21ParserService.hasCat21(transaction)) {
        return null;
      }
      const vsize = transaction.weight / 4;
      const feeRate = transaction.fee / vsize;
      const type = "Cat21" /* Cat21 */;
      const transactionId = transaction.txid;
      const blockId = transaction.status.block_hash || null;
      const uniqueId = `${"Cat21" /* Cat21 */}-${transaction.txid}-${blockId || "unconfirmed"}`;
      const catHash = blockId ? createCatHash(transactionId, blockId) : null;
      let svgAndTraits = null;
      return {
        type,
        transactionId,
        blockId,
        uniqueId,
        getImage: () => {
          if (!svgAndTraits) {
            svgAndTraits = MooncatParser.parseAndGenerateSvg(catHash, feeRate);
          }
          return svgAndTraits.svg;
        },
        getTraits: () => {
          if (!svgAndTraits) {
            svgAndTraits = MooncatParser.parseAndGenerateSvg(catHash, feeRate);
          }
          return svgAndTraits.traits;
        }
      };
    } catch (ex) {
      onError?.(ex);
      return null;
    }
  }
  /**
   * Validates if a transaction meets all the CAT-21 protocol rules.
   *
   * @param transaction - The transaction to validate.
   * @returns True if the transaction is a valid CAT-21 transaction, false otherwise.
   */
  static hasCat21(transaction) {
    if (transaction.locktime == 21) {
      return true;
    }
    return false;
  }
};

// ../../up/ordpool-space_ordpool-parser/src/digital-artifact-analyser.service.helper.ts
function isFlagSet(flags, flag) {
  return (BigInt(flags) & flag) === flag;
}
function isFlagSetOnTransaction(tx, flag) {
  if (!tx.flags) {
    return false;
  }
  return (BigInt(tx.flags) & flag) === flag;
}
function parseJsonObject(content) {
  if (typeof content !== "string" || !content) {
    return null;
  }
  content = content.trim();
  if (content.startsWith("{") && content.endsWith("}")) {
    try {
      const parsed = JSON.parse(content);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  }
  return null;
}
function convertToActivities(data2) {
  return [...data2.entries()];
}
function mintActivityToCompact(data2) {
  return data2.map(([identifier, count]) => `${identifier},${count}`).join(",");
}
function compactToMintActivity(data2) {
  if (!data2) {
    return [];
  }
  return data2.split(",").reduce((acc, entry, index, array) => {
    if (index % 2 === 0) {
      const identifier = entry;
      const count = Number(array[index + 1]);
      acc.push([identifier, count]);
    }
    return acc;
  }, []);
}
function contructRuneEtchAttempt(txId, blockHeight, txIndex, etchingSpec) {
  if (!etchingSpec) {
    return null;
  }
  return {
    txId,
    runeId: `${blockHeight}:${txIndex}`,
    runeName: etchingSpec.runeName,
    divisibility: etchingSpec.divisibility,
    premine: etchingSpec.premine?.toString(),
    symbol: etchingSpec.symbol,
    cap: etchingSpec.terms?.cap?.toString(),
    amount: etchingSpec.terms?.amount?.toString(),
    offsetStart: etchingSpec.terms?.offset?.start?.toString(),
    offsetEnd: etchingSpec.terms?.offset?.end?.toString(),
    heightStart: etchingSpec.terms?.height?.start?.toString(),
    heightEnd: etchingSpec.terms?.height?.end?.toString(),
    turbo: etchingSpec.turbo
  };
}
function runeEtchAttemptsToCompact(attempts) {
  return attempts.map(
    (a) => [
      a.txId,
      a.runeId,
      a.runeName || "",
      a.divisibility ?? "",
      a.premine ?? "",
      a.symbol || "",
      a.cap ?? "",
      a.amount ?? "",
      a.offsetStart ?? "",
      a.offsetEnd ?? "",
      a.heightStart ?? "",
      a.heightEnd ?? "",
      a.turbo ? "1" : ""
      // Turbo is represented as '1' for true and empty for false.
    ].join("|")
  ).join(",");
}
function compactToRuneEtchAttempts(data2) {
  if (!data2) {
    return [];
  }
  return data2.split(",").map((entry) => {
    const [
      txId,
      runeId,
      runeName,
      divisibility,
      premine,
      symbol,
      cap,
      amount,
      offsetStart,
      offsetEnd,
      heightStart,
      heightEnd,
      turbo
    ] = entry.split("|", 13);
    return {
      txId,
      runeId,
      runeName: runeName || void 0,
      divisibility: divisibility ? Number(divisibility) : void 0,
      premine: premine || void 0,
      symbol: symbol || void 0,
      cap: cap || void 0,
      amount: amount || void 0,
      offsetStart: offsetStart || void 0,
      offsetEnd: offsetEnd || void 0,
      heightStart: heightStart || void 0,
      heightEnd: heightEnd || void 0,
      turbo: turbo === "1"
    };
  });
}
function brc20DeployAttemptsToCompact(data2) {
  return data2.map((a) => `${a.txId}|${a.ticker}|${a.maxSupply}|${a.mintLimit ?? ""}|${a.decimals ?? ""}`).join(",");
}
function splitCompactEntries(data2, build) {
  if (!data2) {
    return [];
  }
  return data2.split(",").map((entry) => build(entry.split("|", 5)));
}
function compactToBrc20DeployAttempts(data2) {
  return splitCompactEntries(data2, ([txId, ticker, maxSupply, mintLimit, decimals]) => ({
    txId,
    ticker,
    maxSupply,
    mintLimit: mintLimit || void 0,
    decimals: decimals || void 0
  }));
}
function src20DeployAttemptsToCompact(data2) {
  return data2.map((a) => `${a.txId}|${a.ticker}|${a.maxSupply}|${a.mintLimit}|${a.decimals ?? ""}`).join(",");
}
function compactToSrc20DeployAttempts(data2) {
  return splitCompactEntries(data2, ([txId, ticker, maxSupply, mintLimit, decimals]) => ({
    txId,
    ticker,
    maxSupply,
    mintLimit,
    decimals: decimals || void 0
  }));
}
function traitsToCompactColors(traits) {
  return {
    catColors: traits.catColors.join(";").replace(/#/g, ""),
    backgroundColors: traits.backgroundColors.join(";").replace(/#/g, ""),
    glassesColors: traits.glassesColors.join(";").replace(/#/g, "")
  };
}
function compactColorsToTraits(catColors, backgroundColors, glassesColors) {
  return {
    catColors: catColors.split(";").map((color) => `#${color}`),
    backgroundColors: backgroundColors.split(";").map((color) => `#${color}`),
    glassesColors: glassesColors.split(";").map((color) => `#${color}`)
  };
}
function constructCat21Mint(cat, txIndex, tx) {
  const traits = cat.getTraits();
  if (!traits) {
    return null;
  }
  const catMint = {
    transactionId: tx.txid,
    blockId: tx.status.block_hash || "ERROR",
    // 'ERROR' should never happen
    txIndex,
    number: void 0,
    // Numbering will be done later
    feeRate: tx.fee / (tx.weight / 4),
    blockHeight: tx.status.block_height || -1,
    // -1 should never happen
    blockTime: tx.status.block_time || -1,
    // -1 should never happen
    fee: tx.fee,
    size: tx.size,
    weight: tx.weight,
    value: tx.vout[0]?.value ?? -1,
    // -1 should never happen
    sat: void 0,
    // must be added later -- requires external query for sat number
    firstOwner: tx.vout[0]?.scriptpubkey_address ?? "ERROR",
    // 'ERROR' should never happen
    traits
  };
  return catMint;
}
function compactToMinimalCat21Mints(compact) {
  if (!compact) {
    return [];
  }
  return compact.split(",").map((entry) => {
    const [transactionId, fee, weight] = entry.split("|", 3);
    return {
      transactionId,
      fee: parseInt(fee, 10),
      weight: parseInt(weight, 10)
    };
  });
}
function minimalCat21MintsToCompact(mints) {
  return mints.map((mint) => `${mint.transactionId}|${mint.fee}|${mint.weight}`).join(",");
}

// ../../up/ordpool-space_ordpool-parser/src/lib/arc4.ts
var STATE_SIZE = 256;
function swap(state, a, b) {
  const held = state[a];
  state[a] = state[b];
  state[b] = held;
}
function scheduleKey(key) {
  const state = Uint8Array.from({ length: STATE_SIZE }, (_, value) => value);
  let j = 0;
  for (let i = 0; i < STATE_SIZE; i++) {
    const keyByte = key.length > 0 ? key[i % key.length] : 0;
    j = (j + state[i] + keyByte) % STATE_SIZE;
    swap(state, i, j);
  }
  return state;
}
var Arc4 = class {
  initialState;
  /**
   * @param key - The key as bytes, or as a string that is taken as UTF-8.
   */
  constructor(key) {
    this.change(key);
  }
  /**
   * Replaces the key.
   *
   * @param key - The key as bytes, or as a string that is taken as UTF-8.
   */
  change(key) {
    if (typeof key !== "string" && !ArrayBuffer.isView(key)) {
      throw new Error("Invalid key");
    }
    this.initialState = scheduleKey(typeof key === "string" ? unicodeStringToBytes(key) : key);
  }
  /**
   * Encrypts or decrypts bytes.
   *
   * @param bytes - The input, which stays unchanged.
   * @returns A new array of the same length.
   */
  processBytes(bytes) {
    const state = this.initialState.slice();
    const output = new Uint8Array(bytes.length);
    let i = 0;
    let j = 0;
    for (let position = 0; position < bytes.length; position++) {
      i = (i + 1) % STATE_SIZE;
      j = (j + state[i]) % STATE_SIZE;
      swap(state, i, j);
      const keystreamByte = state[(state[i] + state[j]) % STATE_SIZE];
      output[position] = bytes[position] ^ keystreamByte;
    }
    return output;
  }
  /**
   * Encrypts a string.
   *
   * @param str - The text, encrypted as UTF-8.
   * @returns The encrypted bytes as hex.
   */
  encodeString(str) {
    return bytesToHex(this.processBytes(unicodeStringToBytes(str)));
  }
  /**
   * Decrypts hex to a string. For text only: bytes that are not valid UTF-8
   * turn into replacement characters. Use `processBytes` for binary data.
   *
   * @param hexStr - The encrypted bytes as hex.
   * @returns The decrypted text.
   */
  decodeString(hexStr) {
    return bytesToUnicodeString(this.processBytes(hexToBytes(hexStr)));
  }
};

// ../../up/ordpool-space_ordpool-parser/src/lib/reader.ts
function readBytes(raw, pointer, n) {
  return [raw.subarray(pointer, pointer + n), pointer + n];
}
function readInstruction(raw, pointer) {
  const opcode = raw[pointer];
  if (opcode === OP_0 || 1 <= opcode && opcode <= 75 || opcode === OP_PUSHDATA1 || opcode === OP_PUSHDATA2 || opcode === OP_PUSHDATA4 || opcode === OP_1NEGATE || opcode >= OP_PUSHNUM_1 && opcode <= OP_PUSHNUM_16) {
    const [data2, next] = readPushdata(raw, pointer);
    if (next > raw.length || next <= pointer) {
      throw new Error(`Push at position ${pointer} runs past the end of the script`);
    }
    return { opcode, data: data2, next };
  }
  return { opcode, data: null, next: pointer + 1 };
}
function readPushdata(raw, pointer) {
  let [opcodeSlice, newPointer] = readBytes(raw, pointer, 1);
  const opcode = opcodeSlice[0];
  if (opcode === OP_0) {
    return [new Uint8Array(), newPointer];
  }
  if (opcode === OP_1NEGATE) {
    return [new Uint8Array([129]), newPointer];
  }
  if (opcode >= OP_PUSHNUM_1 && opcode <= OP_PUSHNUM_16) {
    const byteValue = opcode - OP_RESERVED;
    return [Uint8Array.from([byteValue]), newPointer];
  }
  if (1 <= opcode && opcode <= 75) {
    return readBytes(raw, newPointer, opcode);
  }
  let numBytes;
  switch (opcode) {
    case OP_PUSHDATA1:
      numBytes = 1;
      break;
    case OP_PUSHDATA2:
      numBytes = 2;
      break;
    case OP_PUSHDATA4:
      numBytes = 4;
      break;
    default:
      throw new Error(`Invalid push opcode ${opcode} at position ${pointer}`);
  }
  let [dataSizeArray, nextPointer] = readBytes(raw, newPointer, numBytes);
  let dataSize = Number(littleEndianBytesToBigInt(dataSizeArray));
  if (nextPointer + dataSize > raw.length) {
    throw new Error(`Push at position ${pointer} runs past the end of the script`);
  }
  return readBytes(raw, nextPointer, dataSize);
}

// ../../up/ordpool-space_ordpool-parser/src/lib/script.ts
function isDataPushOpcode(opcode) {
  return 1 <= opcode && opcode <= 75 || (opcode === OP_PUSHDATA1 || opcode === OP_PUSHDATA2 || opcode === OP_PUSHDATA4);
}
function parseScript(bytes) {
  const chunks = [];
  let i = 0;
  while (i < bytes.length) {
    const opcode = bytes[i];
    if (isDataPushOpcode(opcode)) {
      const [data2, newPointer] = readPushdata(bytes, i);
      chunks.push(data2);
      i = newPointer;
    } else {
      chunks.push(opcode);
      i++;
    }
  }
  return chunks;
}
function extractPubkeysRaw(scriptpubkey) {
  const bytes = hexToBytes(scriptpubkey);
  const chunks = parseScript(bytes);
  const pubkeys = [];
  for (let i = 1; i < chunks.length - 2; i++) {
    if (typeof chunks[i] !== "number") {
      pubkeys.push(chunks[i]);
    }
  }
  return pubkeys;
}
function extractPubkeys(hex) {
  return extractPubkeysRaw(hex).map(bytesToHex);
}
function concatenateMultisigPubkeys(vout) {
  return vout.filter((v) => v.scriptpubkey_type === "multisig" || v.scriptpubkey_type === "unknown").map((v) => {
    const pubkeys = extractPubkeys(v.scriptpubkey);
    return [pubkeys[0], pubkeys[1]];
  }).flat().map((key) => key.substring(2, 64)).join("");
}
function asmToHex(asm) {
  const tokens = asm.trim().split(/\s+/).filter((t) => t.length > 0);
  let out = "";
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.startsWith("OP_PUSHBYTES_")) {
      const n = Number(t.slice("OP_PUSHBYTES_".length));
      if (!Number.isInteger(n) || n < 1 || n > 75) {
        throw new Error(`asmToHex: bad OP_PUSHBYTES suffix in "${t}"`);
      }
      out += n.toString(16).padStart(2, "0");
      const operand = tokens[++i];
      if (operand === void 0 || !/^[0-9a-fA-F]*$/.test(operand)) {
        throw new Error(`asmToHex: ${t} not followed by hex operand`);
      }
      if (operand.length !== n * 2) {
        throw new Error(`asmToHex: ${t} operand length mismatch (got ${operand.length}, want ${n * 2})`);
      }
      out += operand.toLowerCase();
      continue;
    }
    if (t === "OP_PUSHDATA1") {
      const operand = tokens[++i];
      if (operand === void 0 || !/^[0-9a-fA-F]*$/.test(operand)) {
        throw new Error(`asmToHex: OP_PUSHDATA1 not followed by hex operand`);
      }
      const len = operand.length / 2;
      if (len > 255) throw new Error(`asmToHex: OP_PUSHDATA1 operand too long (${len} bytes)`);
      out += "4c" + len.toString(16).padStart(2, "0") + operand.toLowerCase();
      continue;
    }
    if (t === "OP_PUSHDATA2") {
      const operand = tokens[++i];
      if (operand === void 0 || !/^[0-9a-fA-F]*$/.test(operand)) {
        throw new Error(`asmToHex: OP_PUSHDATA2 not followed by hex operand`);
      }
      const len = operand.length / 2;
      if (len > 65535) throw new Error(`asmToHex: OP_PUSHDATA2 operand too long (${len} bytes)`);
      const lo = (len & 255).toString(16).padStart(2, "0");
      const hi = (len >> 8 & 255).toString(16).padStart(2, "0");
      out += "4d" + lo + hi + operand.toLowerCase();
      continue;
    }
    if (t === "OP_PUSHDATA4") {
      const operand = tokens[++i];
      if (operand === void 0 || !/^[0-9a-fA-F]*$/.test(operand)) {
        throw new Error(`asmToHex: OP_PUSHDATA4 not followed by hex operand`);
      }
      const len = operand.length / 2;
      if (len > 4294967295) throw new Error(`asmToHex: OP_PUSHDATA4 operand too long (${len} bytes)`);
      const b0 = (len & 255).toString(16).padStart(2, "0");
      const b1 = (len >>> 8 & 255).toString(16).padStart(2, "0");
      const b2 = (len >>> 16 & 255).toString(16).padStart(2, "0");
      const b3 = (len >>> 24 & 255).toString(16).padStart(2, "0");
      out += "4e" + b0 + b1 + b2 + b3 + operand.toLowerCase();
      continue;
    }
    if (t.startsWith("OP_PUSHNUM_")) {
      const n = Number(t.slice("OP_PUSHNUM_".length));
      if (!Number.isInteger(n) || n < 1 || n > 16) {
        throw new Error(`asmToHex: bad OP_PUSHNUM suffix in "${t}"`);
      }
      out += (80 + n).toString(16).padStart(2, "0");
      continue;
    }
    if (Object.prototype.hasOwnProperty.call(OPS_BY_NAME, t)) {
      out += OPS_BY_NAME[t].toString(16).padStart(2, "0");
      continue;
    }
    throw new Error(`asmToHex: unknown ASM token "${t}"`);
  }
  return out;
}

// ../../up/ordpool-space_ordpool-parser/src/counterparty/counterparty-mainnet-burns.ts
var MAINNET_BURN_TXID_PREFIXES = "685623401c3f5e9d7c2b1ca03cfaf0718e08bfdf208f0e265fdf65ee75f83880bbc429b74c78a5bd729a269e2b3705958045bf29b6b16a8acd2af581c5ca770d555546782e76e59ab814bc9f6f608a0441bbe1ec81da008ac403a92281b568c7749ba1c2bd314f7bda330160b71138f966994176733650e78363a6d4514f7b04b74989bc21ded014b66909c5465c409b001363d587554de82fa6bd4381b20efdca3f9657e04289fa42d18e672a584511a89f9588c8085ee969fefd9e2704c02db811f021bba4cd20eac5e67083e0a5e139c97be7d29f9a0f0122c94b6692ff5e30038ae0d045ebb675ba58184d53ef7bc650daec013563c907182c07b7dd87ac3c2c4ba0b3f5251890f7e4977e156f0e8cc4f74ec9b84fc73ba62741c8247c7e2114ece509233e65238d78a732ea52c1b84fff51b4c300298183494e76d454f77146ddc2df0d8ea22be779aae3d23be3d9784b362d3a16bf9bdf7995e49129dc16484165ff0450293df3146f4859ebd1b88ae241d616505bfb76a7790ad6c37d18a975093df7f586c75d85a2965739f1c0661fdfac45d2ead34cf2792185b8dd9479a0beb4066e5321e08175f9fdb9f1d13852a9d9dbf6b00d2d74f057a560ded30d65418923792e091681955fe0af32de54151456a39e8252a205400ec2295193de77170bb1b6fd89d5812e155be01a8646f4b98851bc37625fa216f6204e2a1401931f89f454f64d0159884a1e811cef597b82df3afde46f3440ae8bd4d62592233309e21d3add24ba2d6269663efacd23d45c360fe1cfb5f82400a8bbf88308631bf22f5c65df7f787f061f417d6d18b6a2ec53b939e386f56382f11ceab6d3cce6dd1c0d6b99a8656bb48147d67426f84ab67b78feb249f786b0444e25cc0e0decafb765bdeaa301bbcad7219241275b9570ccf698b1333b5663875931bf6a0c82cfb044bcf3c65a8fc47ae1cadb545304dd1403a0ba7c71c07647bb9bfe4feaf1ed1e999b866469c14eed22af94df0a1173c9d4a2c13a62a64ca8650e6798fadf961048a59d2918d3c2dd43ffcf09375344c3fd3ddfa71dda7608ba737e2caa38e367c6a516545d908fd1bf584ce914294b9e1f8a06dd294a4f8d195b7c90bb4cec066f26a8137fa3292d9342f2589971b774927a964609231927ccb485003ecc99cb353392b607af750d24e53c384fa89eab3d67931051a642c7b6f415295ba652772ccf0485bb3247b8cd96e41450a8de32dea4c39a4bbbe3c14722c09e274c3bb5ef9dfe130daa9b39709d6292e8d7cacde798d5af23b96b2a037775cc0469acfad691cb6b173dd93111cb98a4fe8276a295bb6e75c205f68513207e3f805b685c4049f63a892ea5b1e5fd9e09360af6976596312e56b2a6fed803016ae9553267d5cccaea951399f711ec740666ea6ce1e99b50b91c1c5302c049f9327ca913bb44a2faaa5a2aa12afb0f359d0d849d4fdba4315f004d2a23d4083064955956e1433013a56a6d5e9a5af5d9805cba2dcb323eeb8a6d9f20594e36935dc499c891a76b4949f7dbf2fb0d488e02bf069e85cce439e35fc6a11f59557e3db7d791ff30c8dd6cc59d3434c40545859c3b0f0e5164872ef173b23f3fd8051eb8570c634c23e75ea19e117d0515b9d60d754e646ae43b11e453e15124a89e1087bd7ce6a58d03078f2184bb270033144c045ea9aaf2dcc4f0b5353eb1077206f8bf31409cd85fd68db4425df4b0d9a5ee9bcb6690ca208e521f357a7a965028d6b3d1df0aced2e73ef35f4ddda1ae1c1702341b35138db1e1a5e0ac0abbabf30670774e4903008aa974b41fbdbcbcbf223eb6793885ead6537e5ed62b8729e700a5b081f90e86899e70d9725c14c7b41a69ca5f765453f319f440c58d695debe74ab0a3d9969c6f577306aee8eec4743561196127fb4d8b559d568baa126642a6298abd48d91fbbd889986731c73a8fe5b7cbc3a52b448ab1c59378860cf8a331b3199743526f27dba573df6cbc927283f12e6e5de54f68983dcf133f748cb8a2774423d66a0de62cd3f0ecc966a3cd68e0a194d30e83d29b8039f29b25e6460f00fc0494f3df93a7209d46dcff4b083ef2e02b40bd6febd8daf0bdad58543229f6475707b46938516f4688c6104922e2557759937a7fbbe69a6bd8b7f6174f8c0e29565dd3df034c0b846928c0d7bf051c90a7374187c1fa588e0cc43987ae5f24126140559b9bf05ba4c879fe0e089318e80783a93ed8bbb8ab11e092d107ff0a01a4833b2f9ba0e58636ed72ab4ab377d17d564efbef4bfd6a61f9b8b738ab2b17775dace4e77c4d7192bfa5e6627255553a0293d55c7dba695411a89affaff958cec247e83189b920245bac51bddcd7ccdb6e05953feb521db8c3f2170a477178af04e3db3b62b6ab8e5ba4ccb7290d26bbd5dd5c59eaf25d108cee5a0c5abe68eddd55a2baedf0b4c9e36a1c3b6ee5c37e30c28d6d6a24fe42540f76936f0134901e0b399ba75b1866ca3f2a5445f42955cd32627b99764fb17dba6db0ae217533db87189132e5650ac1c4d3ef5633bdf21be4026aa24855b7eb5b9bbb803f6a786511497c5104b7616e75444812a6ff732fbf1852f1ac8265530113737d0432199d12fc15d9da9f191eb0c2777f59149653582369682c4911ab4096820e636e4f2372f293431471ef8b8f0ccbecececdd33048a4646b9d6e1059dd3111ce53547824b710576c457202a44d47eb1d8df7dce11332005734315fb13c3db719bd3ee7f4dfee81abd624406c0015f72d4a41f16adf653b7d04ed65ce662b0779e7ce21be1b4b97d376d629c132e0cff3a89ad5e1cead05a4445fee77a6041738c18fd429557ff9293ce0e465cc0f8cd2d3ace6f78ea4f7825909a0ffed87e03b9d856ae72e8119aa3f8ce5ed114765e791bb4b1dfd193fc38cd61100ecec4b98158c24ed3e7be5496d5debcf22453178f164bbf8d1d3a05a9d268c8126d16086762e1de8350e5a4f093a2c2dac48aecb86545a57323d488d651cd81ef06aa739787783f4c72a23786d8cfa82f4c9a0a7b95604e84fdda97aaac09b071ede7f25b49c8ba0fdb601fe3e4104591acb099b80e9c954aa0e59d082780ba9db5f74ab375ee760fe93c73073a560541600e02f0779e8f49c25f6c4c6892035670616f98557e5fe36786fb266d8bb7df3be9613f803bd5702d1e8536971f4b5d23b7fc2dd2bddd1a79fd84a88d54cdb077e46b825de3b2026fe55481e0236fc3d344f8215dae90c527124530356b14ca891a7915458a14c31c87a3dc3d75806e844bde93f7cc1b3dd6ed2dd42c26e6fcfb487a5d440cf586d72814aaebadb7151e4dca238f3094d3122571ddeb8e7636c62d6873f1055fe5dc22e5a989af5be5d96f35bf7fdbd7ac037d556c417be7de2e33772cf0f530fb158c2650823fce2476b2e9b6e6d5941e4ba6ca213931f992a882ca02e2e8a0d4b2acb5368157ff86611e992ada9b517df9e42edd1d523eca00b4c7af4ac86a1f374523dd2155277d4ab197413a880105e211d0c0f8ef0c0106ee2a1a3e8a567d1c50e7022b1c1f6a1fb69aa2b1e32464b2234115ea96d3915e87c9e61f43d8e5df1affe66394deffb68af7c84b2f5712be54ffebebb9f12da53c6507d3aaa0ee5415528bc4ec777003b5084b15e796e49f8186763f653c6a2b4a73eef3c26d6a6fb0d96ba59b17c47e8d66885591941ae9e006a421676e6b05fc24cdf14595ee6479a04dbc05734543c295f70610f572ac8567523bb919f0a37ef08e9e5637bfca904a14cb79c6de906ea089d7caa27cfc70db0b03eea58bf0ff2209c725e610483f5a981ecd3bd323f097d5072d509b11f786add8cbfb3e8fbaee1fac57f6d6563a79a7de0e6c211429e8619a1a3377ba3041fd352ea3a7e266a575b65bc39becc1cfb6121cec442a28776601474794f550c64015126642144ad13e1f08f7a55280e1b794113598ba2c592b6f3a489523d679731adcebd5db9f6b1631a85a97d9d1399cf1c8c494ae03f5e46c5734c6b89916f805ed34dbfb4ea4330fcfdb471ab84d69c5c975f754e3acaaa9ae318f2280c2f6fe443abba25798f95db60daabe544f73034ee5acb3feb7eb448aa2b46740933891c5065b88128418a945ed03e772f4728c730b54b5d93c817d0e606983600896b400778eaf32801e2817157f3625d434031308db12617e36a9f9e9b8d3b5e842b71e9456b52e1de865e85403f19e6dac35c34a6241f11dde43569629be6947315b06b50768ff506cd28c89d09038b15fb55db52a65e9cf95ee9811526a9fb4067983d71c0eaa00742f1b9b002d761ee201ae9ab7bfa1711c54d798447517f373fd20f5a569f84ea87ee80426367a946ccb978fb9f12309537dcdecb8be0181a018b09f04efaaeb407bae04c65870566e6387bd1125780650ddb330c65a3485e687e1d866022c52b336f65fd6ea19b21ef592fb1b274f4d924f6e9e46a628e6d4f51ece1ce6fcfbe1bc30e97e9a713bd33a3fe356f9a0974141ebe66f41d2cd042b0bbe9721d7f83a15b2a01a18709b19c683cf6b02d7da58409dab1c427a2dfb91ad32a3085faea750716352bf59c79eac600e8e5fff653d026017cc6eef02937492b6a7987558e0e8f3650c5d3a754373b1303fd09794467846add733d826a9ce853b872caaf3025e30672b97216a3e63891ddfed357900bf31a46b5db08bcef0e13f669321defb1667b8dd06065259687185302fe13d5182597a37cef9a32c3d38c49bd23a3570d8f489f11eb8bd66315fb7a15d91bf21d2bce35990e82ba7cf21a537d81ae5bea77ca096d270611f328400691eefa576fa1440c89a72f2ec9c11096ff37046c38cb4286eb1222bf1304c3bcb03341428991c5e18de1fbea9a7501cd79cd5267461de84460b4cbcfb1647edc178cd3764419920cf96ea789c856523e9115cb81200e1eea471e4931c9167e8a2146349d8cf5c6d4fc9a25bf1417031ac79d9836f8e18fa4b254d7f798151f2960bbd64997fbd6b2b3384e8fca5d02a5a845d125b1890b0ca25cf6a0c398cbd6f4d250cf7a65d2b203a81aca8fb116895027ec3e33b5fa9d3757a802553975ce562b8218b92ae701a2f2eb267ea4305b7f78585965e374c69a476ee92d9a32ea643b49aab487e7eafd256d88406708bd23616319d31b47e37655e487f1c243a89abe7604548943bd3efc58df8e8986dab2feb05462cba007021a06921c9d30fe08cdee32649e94fcd7861276a91503735bea51c1e620a229878b5f54fc265d0d89d17f18d1380e8f1413fe360c515d32a1be2818a3fc5d0bb9e0c623de8ee51a2a45d60ece50900690c74c6e403ae441586f1d0ff1a21987fb293cf9d81e31a5c22a66e2506da92eeb614ed3ccfb322ef4065d26dc75bbc6dddc8d45740a4a61101e79f4e73d443b588cc27b8a35d2cffbdbe2c06bd4d6f01f63b5c94b6a53c037d3dafac6b618ff9d32b330aca5de50337df8e1afd04372292d0e23a1c5a705b5405db3c17b3a5fa28279d6c09f8ed3ca2c41c75d4209ebfa9f259160b189d00a03a87ec2dfa2d255e14036e6e4b681c6a219fb596a91aebcfcd97f58c46f76f7554028d2a366f05fc6d449d711a85e0cc6a80904cd3838eb650790fab86bc87917b6bacc80fc04e779bc3504009a915c5cd61f3e6f84e472c073bd2df81c6c3f373d46606af26e18892c1257825e38385571fdde8ce2b7708ebd3a0067254b16fdb4fa2bf5e29a9ad1831059d6b4009b8ce41385187cc3d6fbc61e39ba4515f1977bef1cbf44bc2b73fe06d1c34026e68e7df515dd09824e73022221a58ffc4c0e8e9e5f9b586ddba5ec9f16d11facc115e936660f260efdc5c21caa7e9161cbcf4cd0d1e43cd97572b7194a1478502fb111a51bbf2c6c825b1a137b971baf5a337a4ec7770b59a3065313479bfe1ecfc05954ec8191fe49eb84bdf57c5342870f5730fc6e0a62980656b0094e39401a544ddd066ea989295ea0c6e079a67cd45d4624c96335cfbdb1c47e800ca5a74684e9e4669892a1f8c11b010ec1acfbef0ca194793b8247692c352ae856d87ad9f4f2b9bae1120be9faca58858a3266ca9d4bc7d05af6e3dd422e63e781130f0f298a0b2b45074ea21b650ba6158b11a0433bb93f2b70baaf7067610cbd4d997e5ffe2e215c35d1420af027302bbbf2e55099e1bfc1c0b0ec225050fcee4a79845b1676aa8ff495f9ae63692d662c4ce2e06443ce7c4ac0b258c0c2b5e8c9e99c53c643c3c5edac4ab5f5a7bc51ce2410edc66707683dc95f07bfde47a928d53715321b345a60efef038f09d39493d6dcde7876c63ed2408427749ffd604a81ef7e008f69daaad1deb469c877316b9f202151d5dc809fb590a6b4a6e7635e0f43e88b3a6f123e6f60c521d3604d970a3fdb9829f8e3706dd61db12437703fa2e4986bf96416c86853175dba6f0d311fb8f497376826a0612ff1b887228c57839b73ade22a3e39c6a09446710f1e61183a1609a34b17c3a202c40814bc1465de8cda534af83befaf353160bf95187d05a809d0278e3a1fd79ea54aad798342167dd736e3bb98e92f0b82b907af9528b779dfa3f6044ef113500496897ab235ab13fcf6398d3e800fb5fccb8097ceefbfd4d8e29238e3f302fba964529dd9fcc2b37526343bc37d68a36cdaeb8fdde0c37c01f80650dc05b760db9e596025a26ea7b2c4b4edc182c6f6cc6c6a4d2826f35ed167f1b1e96083d4bc8faab5a800d6a29e97e23ca0c34f4fb0d1b5c126f69f9b511ac1dd4febf323a42b16833733cb695bf8b5162e67a71e66528b790c86303c1cae77e970466b6db3f2606edf5461ea3d94e906c2669c7753bf129c17bebe9f474e33898a5baa3d2907f8fe711bd5e14abfa0e2b6a43a016a9895d3ab091d4cf48f79cae1af829d06435fd676597cb6bb1853c8bce014de8cdf3cb4da55012064ca97e2aaa5f86ac835b5534e301a4f65cc099913bd69b5e0a7410d95dbd4a73195764d01426399cc8b4e5e25fdc68f29295fe72764d79db5346ba352f655df9d2dbd4cb91844493f6260e1ca90ed59a646a2577b33cf811df3e9ffe89504bf843269067eee7e6b3883cc9fa3a4e97d6223b27305d4b5262758e7a0b7f8aaba244c83db510a0c1929d819e896d02d97075413722d6a57f606d55b9e0fae82c092a414f9e64223383ae714558e8ac7a0c971199805444977eedadbe342b63650ee9eb46b5d90641f9a429b310615c67d62447404fec7048bf234146fcdc8f68179af878909832805bbe860467325fb9176cccaa4b34bf6a1d6de5ff921c9e1be5da7cd31a6c76063c3192a87689e09223070ecb296e251785bc279c3026fbbd5beec8cd9689aceb416262bda0b99c8f2873252cf5426cfcd9f44bf0e44de62dd303bbb778f7e26c2200b1b2c402a1041b5605ac2d9f7586cf3746d6fef504f63357a3f37aa03fac96cef176a128af9c1af8087241c63937426d3cc9e2d857e0d6ce591fbd325e81396bf6e57c7699d51c991fa90bfd754476d48f2122eee52158c4a8727ad46e1d6f58642037b14d20ce4a3aee9dedb4d6e5abb942068d3fa266d1b3599c33e56bbad6496ae98097b8c7b7c289b9f61d01d1faf2a7d5ec7b8b82e6e738c2b8e8e12a2c78976be602e904e868c4fa189d1c54e238730ca9128809cff382b0fb48119d466ae7b101863d6cee7adb0dce7f74f5a93db52d9c5ae2e0175e242e7714cea9d1867fa756e13e0a2bb06fa00a389ae7d9d5d25959e79fb71d091480f7ccf2a3c4eefc582ee3dbff879aec41b576c43b95824d2c83d380214dc8c5fe391ce17566e961602ebc73b3be7a398d92ba35e7b1ec7f0c0c7e3e2368e64e5d23fee000c8dcec9a8e09be43fb8f8be0373a561d1c1e72bae57ef9ac595f39267bf31513abdfe2b048655f08c74699860d7cc8498ed5b6087bc0863c0bf61bcdf717853faa3135d29c9817319614740985859d37a34f340765c5d05b1010399521445cf79460c6447e96c868c8829bf07d8d5b4373ff7bc60882da235b73c57fa274825f9124c73dcf4210c5c08881e6bca0a76cc8172d47b1631df61493c81a55606f6223c2e24d19a805b015cb617185dafba13335f019f4209d7c548d65f3a35d0d93a13555716de3fdffbd96b2d3167ca7c5d24f0e0880288f9d79b398544767e731212372db7996605c524025239d18e5144d4bb62d99b8d8b3df538b5689c89117da48c0e0a53e2d9efa04c7e50daa0b75b2d3674930bb23dca8a1c67b4b42a25d58c43c600df086cc3d9da4321cf84fc8c8c0a26358c979ef6562bd139656493575fcfd4b46137b9d7ddb47bd71581c33369d8154df47b0bbdd136b0d9fbb7b0557106ec2402cdd32b7f80c06660bd18cd53a8939d8c952194500a1de821e580498aed51587f9072f27c8aaa55e4972efdd90ea9772aed60a67ae9de79fcecf2e8fa7d5f3e65001fac4d605fd908ee565966b7786b00570a764d4be624210d5c083e7c8c7b59ff499182375eb2a0da9093808329fb17804e800316bed9062a360eda5bcfbc6ef9d63b41a2e813a5b06bc6a726b00bb9cbb248d1f818873a423792fa41c5ef428e67dc6bc62b5de9308a54cadb6149dd3af04914fe3c2bfc530e0a0f48d10649b0306bb4828e029e9dbcd8490ce4f71cf2597e9e67e0d902ce6a690bb1e98fc22e2c1f4e5a68546fe6e677b1b41b0bf4cbc1606828c8799cd42847571c6820f63459968b0aa49c46293d4c38e2ed5b6252dfcb6b5d9edfa362e63698a117e68e916715766bc9f63261d68d28217e823a1b20a7a9043113b6b55fcbf6e5b0f5c502905d83d3d8370a30e6bc1d592c9af6b339d7854164c77175b6bf4190e6db85520ef641b583f7708d81fcf3f9508dd5f3ad21bf60a5262f9c44d007c034988065b5f28766abd5f5be8e6822c0b29ed65418af8ca15aca67ac8ac5d5f1a764bf1943d0ec632d268de678a36216deaa2694916e82c2034588da309fbb56f9ddd2a8341a7c4eefa52b635ea810557fde4589f9f212476620f54ec87006495cb88d7abffd7d8c3e2863d812c8ce0a59e7f3731f99fe106b4ccd30bcfd24e1a6f3dfd051ea2ce13030415af189759f4dc17fc4424fc7eca858a975de8b8f9789aa44bf826ef57c7b08c5da00e690575cc104570be8ecf26e2cf8c044e0cd8ebcabbc2b90b7da3573ffb375dc1fde4a45e171975817fb68dc797238de5ece9c3beb347d1927c6ea00dc50efc906c059ac0d8d20e4e9fd1f7c5eac57cdf27c5b760591baa19c3e087872e2514c46165945488a95520b74e470dc8509923a64c247a765610ff0036cdc794a11edcf7f5de261b6e8324290a28791dd2a356e28da32b6fa9dfbdd84929410017d69e26e17db41f642897cb8cac290dedea5bc9c0451c14ef7fc0134cd1fbe523b33a9f1c7f5e7f4cb3a98d00c7af47ea053189bd358142b644df6a7ccc8d01916357578b91305c02b6824f2d46b7c321d1efcdfd211da2d31d34381fb42438b9a60009da10df6ef7ea952b78b29838d35ec461a43033c429b8c3c2e739a9a101003ef2d14f913366d457769e942d748f587ea31b02b73cc9e89b03ff6d89ef199391be93852d16d84afc41a644c39af08eb408c50a818f56977b63e949fabf704c8ccdf807868c76a25b059328bd39f3a9c7e086c410977da87d7d6cc691362eb13244d8833db7ca30c9f823cec4d45c047c7e50b614aaa81b2b164ce32c71d6b6709010710be6278c8db97c522fef05483b575abfd1eb7df483d49f25b98f5bf21760cc4bacf78aa6554353c5ab8f3a053337cfbf4468afc7cee3350d08c7c8931f179246ed78ff80a2c6d85ef5231be3c09c86ce7c9c21427c6d745ec07c78aeb7afb95f642be10fa9fe6f54a799a11377354aa645352ad9078619e733443d19b4bd142c753de8eab1d1593e5dd87d7a550a5e4efec91ca3e969f4f0b737f9c3de6c1c7b7968fa904f0391b95aacce8f90df5cdb38482c5a3a2c6db099da0d4ae9056ec74d0eeb1f646458f1ead93ad48cc5b642591557927adc78846c55901e5d5745188afa5515bc6e707f805100a0311e5561e13c87e46df8b6affc5019fe3b7ba34f1840ea04fa1916b55121dfa55ea8e89d11eeeb3bae5f442c927b5cf088642d5a5499b407327736001e3157a6f98be5ca7093462906cb18ee15e24fc1264de04460dba13afbc16f5bb3751113f2abf823f05c3e5a6a2b458023dd9fdfd502d863bf8c91bca34c71f859040f24a934cdcb36629f03b7adc93f6f1f253ad59a2ccbc0706bcb97f33ed3ec0c9f987b9e430dcca79236eee8972c5aa96e1d951079d2c8de7598bd1fe4626ba392e7df1aa67ca922ddb4a8657acc1a763ec9cd7465e6b747c74792db99a465713e957ef49eef2b87f90cae11e67367cdb7e4cb4cb41e52a28cd512828b918c5ac15e3694012baf9bf2f626684fca64c94d074257f08005542bb2fdc1643c578d878579f9cdcbd9a0d6731867a88d0eac4c69bfccfcb2878efda6b2b8948c37735d1ff333195e4db46548960ddcf93beb238a8714357b9a6c6785b42500799856209e753d667d4fa2451b214e5e1d90cd3e714064446b84fd4c2902c555574c38502a5d163022ec587b8db7518ea3ceaa2171cef3a3bcfa6df4751cef8f28fe51a902cc2927f5ad2ba6ac16eaafd7453660e045d827b2b77d19feb04b73e55d30157157bd9f6b9234cb474778107c976dad13ba3bde9f740759a497161ce9948914a170d935ec7113b0d6f1eb9a65c76a08f67c0fe6bc73f5f3c7d78d720a855affae0be98fb5c87d2496c9b80cd4ca26136479b27075180cbccb629e83d1f1ee6012921b4f106281e917942ca9393c67dd202b888b0d590266cf323104f94060c3493cbe236ae719da90195602f3271f18271a65cc3ce9d8f85a8ed591ba8f2ddec5ec518320414f6ca0d470571adb593a4ecc0a1d1ad60835a6ac980f9fb8f3b9b8563b5794662472db86e295cf49a9689407fe9d1775b04105e4c2fdfc2d74ae7dc4d1eeb26340069c35a1ebe216b81b4d87d9ae1b31ba5705706c43fee1bd514bb38528fcd21a98f09d003b266c711cd4d9576d045fccf422e56c69833e06d755012f7110bf2faa38f02133be0f7dc91e856e268454bd85c7a2df4df475333fba5cbd95034b0c70b6cd8d69c73777f89d7b2e54ed210694997df37c999e66ba257a012b9c54fa339a5978c668f7eca0aab58765015ab7415e40803d43b9c83fa65edfc88ec06d0e5d043d8a57bcb4dad8f7b6145bc407f08fbf9d26da1b66cdd8bf7e26bbeaea8e1703b4febd1c39056939a83529fa9b59e860e81f7f83e9b44b93f943acfbb2d657966032fb4792e4cce9e881a3811f1ee2ec93b01392172e804ce9f9ffe8157b0a34901824b7afd0c6d3e3a9666cff9b0e2a1e056774a3671e198b620bf3023b3b6b3e454c5f916271d6a872c3a125de3055b09d9d963a2b17c7c0c0ea673176d7e74900afdd81122a8c1e3d68408fadca6286305fe52029cd70fcf799a2d2589e031dadf84e72b86c215f62894ff4ccb14a11f375c32b59c63ff522b34f2ccf3f83043fdd70facac3ed0aeed982d93a02827ae344954a1ea6cfbf5ef44766d430466e905ec73870d6c6b24fa8157fbf6c9db48b3d8945071b46ac27d8c10fe72b1bd130fe5dbbbeb483cddf30164391442aff204f0c4080350cf07df5c7e037fa555cc04727ade1afae640f677a784f37e78f5cee2e4979a17b218e5881a348bcd1720b697534f38be003d5c2f286db42e3a036743d08eba2c296cbac7a8326b00a915241f184f6207123cf55f64d09648f1e2e1d2b72de80ea6489d059cff67554aecdf2bfcfb9e45b7985185671b4cc9730af1c0ac1a86d2a480831553856fafaf67369bf2b90a0ba2a8fc48c3b9a768a2a38b1ec751f147212b37aef03a00ca4ab493a9fa7283c8fa5ddc3a548750890a5d266f196b994a0a200e4f6760d5545fc306a72190adeb440f28ebc543296d34dbe86549dc8b3678bde324bb794289490e27692aa0493c926c74a383dc859d93c6a68181d3200d251c94943dd7323ba9ce13288cf9435ffa90fba59a8e5f5a9012cb206754ae7b8dab1a792f6333263ea1ffb3b66c3bd484f3949e181a1943a08af650fa67b90e10a12c078201a0224076c782b9a3c1f9ba4144f0029d401698e7092aafb96f8c0c471d3862c793006fb3b370459106108b5b6c0d730031346b08c914910117a64ef499e58734a771fd845b774d3f1047d031363993e59273bf10aab3d74ae94b0a98e60e51c7ef4096a9678b7d3398ba2083e77bb19fa7cc1123f1b0dd7def12a26f8fbe1488cc671c1e491dfd850d6cfe4b57106abaec57c30eeaed0fdc3abb720b2aa07b1a5b84bab9316854aa489751e956815195739ec3b901205b87d6246835693d4a26fb5e5540146fee100b954e7eb508e07eda1bcddd2690443902e163cb5e8a94a5bbb1048d3235e1b3d2ad16e628c7af10f677c33a0b2dfa4d5bbe80c8e6d249d53ace467aa3847c58c8892c0a4cd6b10694d59f7709fd5ced9e4f5a9d7772733c3012598b6e35a98dd44c2ad56f1752c5739a8a1f27884e38005e509103fea1556d0aa8c60883798448a560826edabb9e2e060d2dc5340943cef81686536a3447c0ed70b680a22c6ae91af2fbeb7d59474c773b946dfe7d48c6a9a8f9505a0508fc14feae53a91e9078704651581c5fb103b3c15fd14fd09595480d7fb8d96b9c61889539ec24e56f63b2d2f945029b2aa65562656ed64ff7fdf10f9183a8a400593df2949aa28ab3946184b920b29cad8d7b0c4c7f173511efb3348d1da3bf8461c66fab16b0e704be0fc2bac20ed835e1d4fb17dcfb113e1272c7ab9533b90d1af2b44b0e53c6097be6fc1472b740aaf19793463b2e2e4b5c05903603f6cf70b32acabdaf0fed06af94d8f2d7e1cf2efb9cd261817ab46998940fa8f602e0ef888acaa0b59d828cf6e6f5aa66db6f0a041152b336271e2aa10d1046768cd90f69b6bc75000521ab92813e48e29c0231c3b780f2c2221615aefabd5fe13883101a640152bcc01ff899d10aa9df9a90d0f5bde9285f3865c2383e1c7bf1f97bc5cdad60c505a31a836ccc3c3ddc2a08cc6e9b821b1031dbbcc76cd420064ea1fb4feb5d020b389135dc392186632a19b40a740e6e3a5bbfffb282b5492b25e8b42030ecd507c116d2ea11bc14337b1bf523a8086999bca59b3e9fc33917a1be1974a7b7ea384f3dead064f39fedfed2f6e1bbca714f963e524a9377225aee4e9337cadb5fa0d7f576737f01f906d9d55f5f36c26eb8129af04d14fc7977710938f770d5649289b7855ccf69a864275b821bf74e7e49d4e9fe14589570bf485a576b97706341b53a410ad8e0d3c879732f68aedbac90ba4d02253630d5ee4a60b55dd67ac6c7337ae351d37769513f3109d129da5d35a2f11f7c840511d0d6232c32c286b379ae91d0a5976e807da3ddf33e181c504616ce1801e3ae106b425f19c95bdf64027f56cfbd5b3f54edca15c421ab4677e4887e98830f17d7949bf324c39f54a57d00ba11c549322b986c8670976a0e68eb7a5816fd1580e5a5a877d565db9883ae6c7239a19ad5ab35e5d9ae3509fcb6d8856b0733412fba62dfe4f1ba3b8b7626897853a49ff2af0a7be225f8afad8866cab72428d2d17047f55c2282d8ca0426b041e6d348b7dcd1b6507dd46d8fa29965dea87db9ad581a8a561f7afcf8c822534d2b7e2fa9ef2de2d382c4e554ae6039e27298b1e8c86800f8dde1820e9ca3e67dfa6352218d59fe7c4edd8d2122a92c084867f366a051abfb52b0f563b50b197dea719f944ff99ff6021dbf13e74d920975bae9035e993059f3750fb1394dfea20ea2c0d288e10ad7078239290dab8576c114496fd5af57dc97fc6f47c26dd4516b4be599663662e837abf2fb4f04aa91d61ec808b18e99463eeb47dd5dc9cad49440aca92e10d63be2509a112fa1205366de215a80b43facd909d6b8325dfa49d0528414d9ca83aae784c02993a182d0fc3c4954536678840faf4b5113ab3976d45815229aab8575aad84d0e3b5d2fdfa47c65beb61b7ea02ee64bc85e02ea48b4daaebef43c1ae3dc5ae4064410487be005fe50f46c46938df6da06de031fd8e67551d3051499bc1943fcd4fe9d5fa3de866f336e8772e7107e8405a562dcfb02f71b036f1c7c6115cb82789f60c87f457efb405bd20c747ad48c65dd7c3fbb33fc649f22d673acf7a2175818dfb0a5b924dd154d852ea49f7136634a4591b3689fc96a16d4575fda2f6e61898fa8973654a243f656b56d98a24fd19f186eb6cc0df26eea77e4d6d4e980db1e121b6ee765594ae30346dc3b9303c117083e70f4bc14017f0fe7bcb4cb88e482e374d96a8498f27c8f0a6f15d60ab57fbed7d793c5b01a86bf45f909227178447584de01357446c59a8466056d3d43d034df8e793f09c93ae80590a33b09ccf61fa8a755b122230faceb49852779cb47637460f7c8600c991eaa53c50cd7a1ef5328aa9ec71fb73cff7381006a250cab5f2a69a735810611c0af73e1ed34bb4b334eaddd8ca90ea13a36dc50df851cf347bacfea67259e6d477f63e9f301af6cc0672736fd814741d91de77930ee4bc00f5c44f3b33caff7d2a382269bccb7458634a21eef0ebe36d2a4638985a06c57c65fb9fb1db7a202fa6dc650f345a885ef178e4f437eefee6e0848ead9c9eb38a29dcb18ad16b9e7aa75f712d67910327b1da73fa5c3684f65159444d7323a94f5774c4aac3391554bdd2e2b0223cb339b16836d3284a4caefdc5fa5d9456850483da2f7ec14341f36895fc6a9009f85041471f9ed349f4b1b6871fa7b8d2db5e07dc8112f76f56e4f5b29e9f8cb4503e6a5657620b80cc563401330979d5d00f332e9f1d103539673d4dd7a2f771c955a663a94a495083acc384baa98986006d78a8df31cfede977840ac7e8f5f5cb91e20ef056f02e04cbdcc18023f40233e1a6a1d697b8fd51e1b371ba2f97e3765db1d2f15ca464043d0aced13f13654ba00bfdf6b7a2031edeef9358714894dc47bb19cb4200b9b2ccc84cbde4b83d6ba231e3c2c40e4dbffadffc9758d7a3f52e18ff4c81a79778a3fea6f3894f50802a9ffc45a537381132783d2ad6dc4653df942b837ce55b6b4ad96cbb86e1f4d316dbe029c882db33568ef3f63e07f9aac20f3c520ea97f84c195d91d4e507dd46af744df77fa5da493ab965255101a710bc4ec3560911a06e058a1a9641fb9b6b9b5c9b5630636b6650c28f55263441a672bcc60edac3cdb9af08f59127f7f0abd0a3715f90800b0428c8193991342636af702ff558429cbae9a9c9acccff5e7f2c580bbf1417d331f6bf04709b1ac66e3c4ed8c4e3bac908e49d19f0ea436ca05f26176af7f7ea9ba02a55aabadda0a25a7e571f824d1f9a1f982627b8b71b1bc2e44cc1038c372f9ee2db7787cc5ae88fc38814c61c44baaa4ecab1cb4d1bc7155a263ebcfcd09bbbe93c7a780884cbf69863223de4def978222bc593430e821acd13ecb4ac131ca93d48ee227ceffab70f99641bcdc4fd9b0b7fcb144b4d69afdb3c664e35b76d5265de0add7a7fa98749be6a09adb3ae060c3cf65a45f1a29bb97dc1e4e75e208202884b785f2cdf8c1f93fc4b250b2bb02f89876b06d27dc5afd6bf65e417ace3751d86d5626c9dd2930e0e45ce9cff9996768f8665f212d9f102528519d8a9cebea794d6514db614a4074dbb6a84a0b270ada395dc1b0d639634d95b341f45caabf876af2ed34786ece43d9988a6ab3fdf0edbdb4555bcc219ffa08fef987d71ee18209c183ec7aa158572753f1e5bc953669640fb030ad68ac01c9818f40df4f2f4ee2436fbda8f970d2d4ddcf693355f7b843157991ef386275674ca8f812014c170e7e74c3cf5eb564c3edb232fc88a76cca2fe150bea4f6a7e1850e606508ca9c08398f4bc2dbb76acf686d68ec060880cec0a63de2ef2930eb692f60755faeebb45ab4b49dca49f58745d097742e258cbc9445347c0dfe518d9235ec49fa57e67f6be5593f0de8764a1271749a8fadfd71fd4bf69c50b454c9bfc4a725e11ccb8219485526c5799ad9171aa883a0d41801be790786b4e6a17d975e384f242f467af0440cbfbbd2b80d15bd0cb2cf40cb5fd28171936a0f22e00c8dac6d99f077e1454ed0f4efe4de1c050cdb16371eb7dc0bad79e84f571ccec7c20033ac697297b1ac7512e847404a8dc181819ff9bfa5ffe9aa356a8c4f4a44fecebb9dd8e9128ff6818bbeb597f159f9a0709811e6e8a1effc331544ce5bd4669982572403d07c43453c23cab0834d7f08922503188cf5ac069f2a9ba593ff4d35051c1e641bfa9bce387eb91e10b47e9393b631782ff49a12e7ce6273a1823ad761d554b6d6eeaa73a68c9d023f613e628f24638bec9fe6a74cc45e9c8687536a07498b817a94cb974012189c1a2084db5979f9c410e5099c91528ac5d8d805f8dcfdd3cda32ea5513c46076c7b7fdcd5570dc282cd029678081ff78a6c60691e3276dbb604eb0d75fb48a0aa53a6b8322c8f11fdf269ce5b7bf160123c3ad5bfb6fb3254f355d6c9da9214dcea5db070ca6744ae937174c695c6666bc13a5f2404f820c1394e072144717d1b7bd6c082fc30d5e4d25b53fbcef6f5f49bb81f61b0b8b012d89116e89d94236047c7e8341459fc6dc1908639dc01e0e214676bca7d5a8be728fed81236b2373e5bf9440fa61195af83cce23345cf6bfdf8a98ef133ddae426e9e1caaef18610c70e4d778890b474d6efd11f8744f9ab275f43d726f9164d5e471b087551f3ed886e1e1f5774c8175834d7840e7052bf566bd7d9447b515db6bbbd2d231c40230a89023e8e10949a4f8de188c20d6017f4a0d115a011639136a775f524c4c6e659e02f7a0ae597c9af4c2c297794cabb8bdacdad0a451693cca74897ad3a1051531a25fb971dfd8e71071f32fd859683b63fda483435001a52125593865d53b0f577b9ab99c40f1618396d125832bd3976f8729d39edad0379797342cd817e41db3b929e1f36073f08d654d43a380810f1c8c2c1446cdf1120e387fd9394d136d6ab9866e3f5e65d40a22695b767a748ce39f8da47b89ded44cd122f989b82a43504ed664561eaeff0f6b7785de5a6acfcbba9ea644438445e0d77d1757a13805cf62eaf07dcf030e8b98b88b50b79bdbc03c0a542a283782656af1e84efdda45dcea1209cb3690adb648fbffaf165caf0e315d360f2054a0c22a73cbc5d4cc214343cbb8617bb2125cf7587f7d4dea35d6468e382dc4a39c78de6f1e1ffd674dc7e781d8b57d7b3779dd487a3256c7db4ec9b765d6eccc2e6a6eadc67cade0c2a469a5622ac2af0cef40931c44356518c1d13bfc9ec00ba27167a9edd31cf1fe6a1b0a104489c10276a08f51475082841530d4e341f536bebac40b4e1f1f630e080455b6a080cb73358aa74242beec04b59c2bf8b2200dde41be9d9a1a280211e06ed5797ba79ae986550a0207925df281cdf1fd14eb880d56f4fb8cfb0a286be78e5ba4169ae09f50b57e47a6ef7a5f99e0991dede32529aa1a4cfc4351b1df867fab81a96ea4f1e9055e65fa7f9a946d5edd62eca6cb8b65dad0a43703593e744713cb9140221e0b0e4847e33547da6149688aeda3869f27480c4b8c3f0f220ceb3e28533d0f2abcc5015bb9bb01d3172264e6c85c2d804cd37e32237ad3fb8834743cd197b85f5320ccc5413d9d5981603e1d7a5db11d734ff95e52fba31841e3a80dd04d042d29ed72cb1c1de8ec5122d6e4c60297eef71efd301d1ba456c7f7d6d3d193251792d83edc250974de6b9af5563d3c282c5cc171309167a0fb05c8298dfac8abe07ae4887a3920b35f5734c990b57f88183a02c0d65d1182b573119410afb1d22c99781b9bdff1f0069a4baaf575253d05240e5f82df5b0315620857d1e625dd7cb2f11d33207c79fd38d3cc45f70ea73075bafa660e0dd97db646819ec2e7a1f010680382b6e161e7afc7f29eadc26d71a177770c33550d18ead904b06af8d2a047e0ba9fe4c4963829fc0c4e11a64e5f7b46566d02e55d247daf7a61b23a5e3dc2e643493742009a5c64fb0ec65d1c64173c419440640003f59fe9a34ef44cab7338eabfbe221547b7f6c9b8f1e0cc4aa1d826640a7af7922baeb6565b1491db3aabb3379d2d02297962eee28880dcf2501de14636cf9ccc15f45181d119623a2647de2582397a9f2a24af12baeb710667a5d6e8133c60006fa0c0af2553c59afcfe969af82cfb41de18429287128d277e3f0b2703e7aaefe7d031c1e36c920f359784d68617b44ebeedc3e4450378022e0dfabd5b0eb4ea25b57c7118d3cabbedf0c683ed07a48268383336d9fc3719cf24745196a0ced6eecc38670ae6e00f0d9c9b9ec2ab917511588246798df53efcf002e4b8fb7f4b20be74489ecaf8b3e02a92883b8b2a381f286b5ee41bba1154ea0f6c12eacbb629c24188dfb3da7b4f5ce242ca9fd552a67763ca9f797f2dd43d7cd5684944f2135ffb1ec813ec99b86fef40465b91593159a4b92aaa0bbe9ca8e7717ebb71e5f2e0cb0ab3c15c79034dbc64b95f4303fb9fd726d49e655383d20200a89d04f576c7b86a3be897af569fcc7ea5eee22441adc6e7c177d2348d67a37c61de4a70c30e975bd88800117823a3a2b90791e4769e9fdd8295d8ce9093fbfe458037113417ff948a2555bca7d2b0d208de886b7cdb9d6feaa82fae1cd77e694c4f671f16866e62ac56c9e999ddb8b86c01a67b35e3246b4e56f7aecbdac5bd5fc3b21c33b00aa4bbaac91b7916ca42800daacc8e339e13827c20e5a154e8fe5090f33a44f25dfbcf138c0bdd8f833c1172f2d478e180b5636f795b841e7ea6080c816722c1dab64f11e8db8fb9f0710564b77323f112d0e26c3f1e7220349b9b3e0bcb082d22a50a022a4486b98d06ece427b73f96868a3749e6084ac9f4f2c35fcb2506c03385b8ac033f8d1a161f8d9a795f43717337a111b11df69c342dbacc360709de71fdae3260d87126bd8daeb79d10c6d177e57e6c0a1e15301a33a8d50287726bd0314202e5e05d34e6137f15b35049f6b7560902f482e6710a8f4409e884970509d57c7c8f3c728fe06712dba979fe817d40431ebb57de971346e9b13f8cf0078b4d5750b462329513f025d8eb2aa7b1acae3c875d8e05b7dcef4af9d1614b7167c87f4ce16007836d911de4fc14e19ad22f8e7bee0edb2cdf8c1053aa325652a39bc98cc2460f3a808487707941f3fdc3a632860b06e86ea8369aa9f1f45301135c2c4ae2b57bbe840bbfff888b9f6e4e4f9e8821158ab1749702e25bf7b737df6f5d973c854c47a52dd42fa6d4242a18752231278cce0b970e674f917a48ba384b0b986b5303dbc3615c94553771f89c84d1c14a2651a40ee96e0f9af36c7adc0d00a17022f7e55e40d1dcff0e2276e9c57ab1250a81dbb7c9aaa80ed66c1b2a4a4dbb683a07d58a2c7d81c023510b94ad63700d033133a021b1ba918dba0eb0a7f3b082e337578cb38d721533c17316828e23f4f88f41c3018e833d43f78d27b33c412c1973346a86f28752aa152726d35bced882924639123d612d5c2fc883dc13aa65de86356a04ea9d455f1a925756ca0b95a8fa6a2ec4d3c1a7521b6515043a12a4d3168640c9a6c7470cd835e87ceb11818823def93e5b83b6c73832a2dc8173640be08142c4a3a16a0004445750fb2fce9a3d772a50da4e8d9990b69278054579296287b39a12574f512f160911ef973cdafbfbf5606e08ef4856c7c8371c23231b7c0cfcb1b2839f25e0e90290fbf37f723ce01fde7ebee3b2b733ee80e975f61e9f3166b7a450d5d00a7b6d9ce33052da5a4bacab389a79f03d76aedc562e356ac029cc112ea5b577af49ffa3a596024fe9de7dc922a32972b03366a26a6667e5e6c6c78f6fc60bc1ba86b1961e8ddeafe83a748268210cbfeeca99497bda74e0168786f5e6e8c8f0e2bf8209963b5a69f874d16dd38091ba5ac80aca27facdca7b7725ac4666a4586ba906798ff71c0c5422ab02398ca78818592a754b8a26d3d287c5bbc70d786d9b8299cf188a8e678495676ac2aa7d32a1716a894819b065ca918f3c41fa129959feb270cbdd519900e8d0f870238190caacd032fe962277dee280eb6a86f65adff19c5c00df869971b336ab3310d67f4223d42a2152f82d8c0033203f62d7d553c127b1072144138654d1242eff7b477196129fe8e87d20f2af5c95667762e47b13d859278ef874b2ccc46d40a8048f55d4ad61ce3026f5c01f1cf8e2831bc72b342800900f5bba5c8acf3c78ada4c7c79289d6e16c80389517f037bfe42ef7db5c0733bd4076446195643cbe1d3eeef87a347c445424bc132c782490269491812b74f4b76ee92c3131340d4b263d7c69890ed22e157ab8201763cd61224533e6b5648daa022e9dae273b9ccf2d5b9bba39c0bb4d6098312f88047d5ddbb7d431f52b9f42ad2aeb49d58af81536d4746444a145bd502b67fcb8a5c6f60a319585bc97bd49b0a53bbca50f4ad7f6f2794f48b6b313f6601fb84cb3df28d480535a9b3ab220b83fc83489725c453689f3c606493292d356889f8ce89c0b1be6efe6c6ba5bb08887a417fd5d08dc79ae0f9a7af0db5218285732b005fae4a6e028d6c0f8faa81cee019c1c1b238021b5a3ee2a5b6b8e9758378feb5f7c3a8a3f9f25614e02deb893fc9db5f62bb0127992d9624d4abeb6550c582adccfdc9114b9a1e37555f924ecb69446b34a9636bdd2d2ce3e3c4ee9387dda870a9adc09630b92725053202e98801cd671d6fe817bf8ab214ba0b0ec8ec5a708fc58df7407258aeb47d3eda3b130558c4f0b0be53101d647dfef219944b6c09f352a76460ad227f227d91da79d65319251f19162162b80a6942f18f6fb7fc96e5237cdf63bd17c5b025c7695e8897bb5b4f5bfe59023aac272295bb0b61b89d79534f6478fac602a86c500ca0f79083cb0a6a9cbd48d952245f97a62125785b291386518e5c3384da8fdbf9662e0b6689fe572e76163ce3284cad68793ac04a5f5edb02727ddf57a79f5c04f2b55fbab96003a3574c29938c931f2157b2dfa611a0ac55a9d38b5053a1e039abb9061dcbfad2ff13f1d67fb96f99f0778d0724cf10ae1d099df38d96965292d120d1bb7c8bd66632742059a4694e7db2f6738e15506dc2c60680263e8a117590f86bc1b94ec080ecafdd27d8339ea9efb1c8d78e08efa71ed9b5bd3df1c442204d63ed9848c9b957e3890b76b8f1d7aed8f5d611aca9b72a52c8bd4f316936a3f973de69c84891d2a3c86491902bf247c809f9977157200190becbdc250da5b8be76024ef73b8a8e2cbec0d6f7dca5461bee6746f15eadc773084d2d1747f8dcd994aa8d7b7cbcde88ea6731b3aa3ed669fcbcbc1a72d5d47e0731658cc3c02c7d5996bf3b6b71d6535387adcdfe1c9c9078b614869c7dd8bc09a8d611813f2bfe0f0b99e27765601d35578dc531dd351f1682c550eb53d17af664e5210e24e9e2c1456bef6d8cfbd87d3e82ef79a1078b08172ca8b8fa10f4c767f8c0dec2cb28cde62829dc21df96c2590ea34966487e4fc40441511568bc92bd4269533d66441e009cc18c3b4266c2456b25057c1cac0cc870898022ba92894b32096e9990d7d7752f78ed2920c20a39ead7eb9a45b333689f920003ab08e8591e42aa549bf9cad308e41cdb48f433822fc139ce1ddbe40d47e51dbb6b4a88caf9af486b2a57bd0ece2847194579c38fb852f48f81210884a4b6304be81d23825db5d59dc4656848c42599f7223278fc0aaf638e7541287cd15718e155e4dea656aae8662e1b93f97450f08bd49db366ac2dc9187cad4894fb630e76e0c88507a1fed3bb5ea0459670b4efd3770bc54f86ed7df3beeb79b709cb1f45c3f5c25478305da49c94065835be50e6475a364bef1e40f62600d76eb391b549fcffdb572d9af15aacc839c4a045127761f0d1c11e45c7b820a247fee06d85b7e1d21816b4eb7f4819befcd4c0bc4a8d6cc61da6d303eda803abd39e40c525887c075f9b3b1217a8a1954af99bcd38ec13fa14a1772be5d78acb022438a268b57473c862d0bdb83cda2c9cca7de026340c570a8943d99f69218ac34f58e872d106dec2363c5b1eb9f021169dbd149e8dc391007b8f8c1232016ee57bc633ad0a8a98462952150cfc2eec274b232ded2da08701fc181a9f7bcdecf485f50775ffe27a64be5ecc23b0502af6413747552806a38ee867f08ef14467ba0e8a9140858da980d5ec0f462c89f0cc4042f9b9de073b58438e2aadcbf83e9e78fe43857df2ede28fbf8038fa7436a15bb45424b713599f25e367e2efcc840c0b16cfa036aca9396285549d40ec87943bbec0e7a44347ff08ab0111ccaa2d1270df8a96edf1db8bb0b75cad8f9fc0eb6e4051ac6820304319d511ab5005a50dc55572b6ed9d0518ffe80f34576724ea64169a23022bea6583f3e93b0028a29eb7ae7a02a5f68e023912759880846b06687581ba3cf8762d33e5b81ba6651b62bee94b8ca4d999ac4f6f4fb02994da2d181c9e1e9e1827c1644e68c47f8343d24d82a50f178879d296f8a228613e92426977e0678230ccb355e5713cff87a9dbe72acf08eaae4c483ae1d7e007da423ee6a5cd8f5a129b9b19c93311a436402d892f663580a2f6f7bdef4f551480822cf7c10d31c98ee9a46c130218b454c0d40922c80f7ebc4951be20868e1416e92572d9839bdecc257b65c07de734c7f12d5895f1415ac73105ffa94cf9c8af91e83fd607979586d36b58dd1a5c6819d5a3cdf4870f099cd80946259ff8d46ab0641fe1b6cdf09d378e8a2ec9943ffe8491501274d108b517070df3b8d74130ff7e1ae5a39a51a7584af19fdf7707310c935ac6d3c5132f66e493d889e3a4273a1b222882b4f57c6604df60a8973e0fc318ac0561f5da5b478fd1aa9e81521073051b79718d282523e036f8296e04502e9c54326bef1336e70a6e55a57ac4bc0a28ea697b9d992f73abbd148bccbd18eb93c925a11d451db94575c151c54608ea644517d55134590317e4e8481148928f078ba0d06e76b41b197bb2e2689fc7f4e30fabaf8f71a180899d70b9306c7998908cd495f8f5521fba9e428ab1ab07a85a841d255865fe4906e1de70a4cb6365dd444dd28e76c2b4e32dec6eeb2c6743fb6fa9a2a36515aa46feb78abbd05ea07ebc7f52a543898a6ddd3257ccbd43e4713043b603b6fb362e5867cb92e53c12a16a737451324e2fcf3061252997a4e9986bc0d43ec099a9f773f4fbdba866a78de1864b8cbbbb6a5c5f3cee1b0e3406228f310152987abde3451d1d1669eb8dc5d2edb854167a7a2a39060e6cc936a2b568283317216e7872be95e64390eed110899868a069f90b9c44ad188c80976b777c3b8c4869b540042ecb93c3bfea5b942d8ff75b0fbb2f555150a3876c71056bbc383ab774a5de815ae2b8f35132d036d9b74f245d455683a83f0d26ad0da4a3916cf61e9d07989775cb809ab2b0242c6c4477733c0d104cb4a5dee2e5c58da6d5399b1d7362a080b7f789d2a790e061073d1aea0addd1e2db74ded478f0654bf80b9425c05fb4cdf187baaa441e66cd70f39fc109b6a0e805bc0708463f679d28e4af5e328f215ba3421879f16793a0ab09629ff9a7c3e0e1e5ec407305dbba8588ca2011cff0c374370f0825032d77d1b371c83f7e9e8cb6b18df9f91cfda2872c706c904bb3e84d1edbb51e22bfa52ad91ef0746a2e8c6bd030fba66a9c1bb87b29319bf79e5064028602356905569d425cc41b99160cb991e6f1cfdb30cb27e869c61bcf60cd1b75e8816f963123b4c78ca0a45bbe7b96271e8fd44998a3168c9f78b2fd34d11c3a0c4949b6ff6b45c5d99e6de26ebfd5445f1087992abc2ba935552e326ee23f0cbcb82c79dbc662b958f385796f423eb23f6ed783c5c8af9d5cefeb6ac26f007012d29fbb362b68965dbb1d79c19b6268f8ea9c7d9cc37fa5dc94062a90b2654d3ee80d6edf564636df7af35b66a32cebc642a1ae5ff1fa85fb8a1378bd06d19bafe9e1444c7edff6cd03bf890a5a771e2972f4b8f390b1887cfcda11a2b9f5e7bc63d8e4f50b6941d2a2092f7b04a47eaa7ceaacbf7ba32373d4dc0bb57787ab6d1f0b6c89531580a667289012cc029ca1dbbff57a9fe7cd07570ac7d6b9124ba359cd35104d55783331ecfd1283626dc00d9fa2226421c45c1c0cd2785c849faccff15c66e9e83fedd40297249f2688ac2e45f7bfeede9bf32ee234fc4edeb148cf377eeabe8993615caddd40867c102e96ff442c055d7e0952745c9435cf9aeb89a4211dc058c53af09b3cbec15815bbdeb492c70d21104fd68c2f83c7a9428beeae9d4aa0324d6886cf7eb5a7f15ab6eb3cb9c51a5432605211e18d60023920d13eefda0075e0b7425c49d57e7cad5b78ce9b16a0f4d360dd499301ad5481643f06550e1595b8a77998dc3904dbd0a18444a643a78b913d906a994693b8fe0558652284292ea7e4e513be5b531347f05c13e36521532233ee7b1a5a019380a5654b131ff3ea7969df22f2683d4a335716c1f5defe32b83e062275d90f4a705ff798ac346062d2bea5f86d1b89b28575e26cd390431a20b7c4fd5749d102ad989fd2ef1c072cb44b8e852a296a8ad75544e33fcd05e2954f868873eb230eb393544f72db5fbe31048e3bfb2609fe6dc5bb69f83699acd7e8ff0db4fc4cc5139f86c985eab0ac569456cc040ec2fe030f2311b07edd1afc6422990e49401a5c0e708a586faaa7acc62614a1301ae4b1501cac4173655e64617f18c9e13de6be8ce8ad5c1471a40c53ded21d86c171e2c7ab8db01032971c823addb22c0fcadb3287ccf01c6853ee0499efedeb28a82441f231784002d57635b1c1ef9e1e6c853065ed8c96d84bde9fda5eca67fa059993ea4ee1f8cc8710e534c8e0824adbc7d91f6405541f800ff9e3185d919c9766b7f2cc834e26f4b26ab5a58057f80cb121b5b22ae970b5fd6e676a9da930e6e49f1b4cc66616f130dfaf4d01dbdc247b165b49284542da88dde0732a7633121e84042842239f10e29988e8970c25b715f2ce4d3c69cd7e18d0d1028c4b9b830e43afc220192298a5a0786a8de82ef3faee5cdb9f8f2d19c0af04949a30591223fdc0a4e5ce1e9547f9f80f5e8cdaab3347c1e329800520116e8b21ec73b485e72207bcad9331ad4843b566859218097b338a8c35bd2cb6f844809ef97769e2bddabaf581251716b2d45da3089e2b78c0e6d80251ee178db646b6c1ce69a5bba1d259410aa8ac7feb7dfafafe3963bced9516809bda81b68f078353b9a63e716ceec3de4e2981094a32f3fd93647abdedf2dc6d2c6c89964f1ca2b2e1cde80a1a9df72cf44ff077c90a98b3d4c948a48a44118b1c9dd7f929c05fb2813d147fb6af5a3c20132520d79407b917a9fcc920cef0bd0d63b863f879801d013773a0b60613510b005ded0eb39da482f7c8e671c5697ac57a121451a07d355f92e0b0c0cb67a140064590c50d5e4226c6689f0f5a978795404de2aa027d62fe13e57d43a3314947b039cae3665844720b293badc757ab4427377df6fb668e2913bd56a56bf0cd189dc75428b769fa6aa5f270f3ac60b2e3cfba32b0f597a2d206eebf9fccfb0fdb6a2904f7915b163a2a0f482242f6d514199961bd89002461b322d24cdd5f863c424643727fef9169663007a138e058b2bd85b7e3ab54529377cd983e508816cb4dc0a387a8201143b98a6e17352941c452999f2a349c3b05f213806740c655d79719e7b2052a30b4834965b973cd901a2c75aaae6ffcb4523b1a71cdab4ea322e8d6b07e07e71fe37571a11fc8fe2c5dca993dd4e376db884cc0bf8178276eaa10f35a40ecda5d2fb18f3baf9b185dbe66fc34fbc1eed69af954c228ec9eb242fc276637d5660981ee958d585f5d2894e8d54f09e1a6be46e0fddec1da500c4d9e76d6c73dddf32b97f40fb2ef3207ac5175ec0d5d4422c7c6dfe542b73a3b325682039c8529d7bf04a09d8794264ec080b1073f36f932df12ed20d1fc623222958d2802e9af5c6d71886e765f9fd994f471a498678b6cacc23162a027cf076cd52166fbc1cd237a14fb463ffe98bd7696518a4cce40125c17166a82935ba2d571a6fb7077bc076db39050c4697f17d12595d5195713731e250f3171d4eb50ee382b313bb1e22e1befb39d49f606aed15f6fea2d8b7f92adf064b8d62355a8d0d1e9d30094935c63a760057d9f4012973dfaa739a7b5e8b7929465ae71d9c537d7ee55f4d660f72392c5ab8a91a5bc5145bcaad312611ae9020a74702a79936daf4e5559a7573ec5496baa7b9ca0d13876caa24866cad1eda80f90921bec2328b59b3ef362e515ed76ec1fd4ac0f9330bb261d0248457a55efb88ade5d3f3b737e016711d50548647bb49a963ef08d0e7ecbb91642cfae138c1b7fcf93c03efb439de0cf588d5bc6202f41d5f4d77877e0ee1f57f055bf65587ea7ee0d16148584a6355d82b76208378e7ad5b7795a85aa5dcb305a9c4474aa9453b0ca628eae942c90a692a8bf8b09fac1267d37634c6526839cad0717d22ed956cfb3eced60a9b3f1babe8e3d46ee2b3d1f2650cd6c39980b35d813e93783e4261c9637bbc56230e743e342ab1483a4afa39470216ca7912855f01b82ed5ed76238f08a33baabf3fc6904dfccbf326d111af8a4b727eba6a31a11dee6f59c069d009e5c370723a5f67df9bbf1f881b1a617d8a164afaa976b505f6dc6fdb27be26436368d70a74ed6b9edb5594e8da86f47ba62ae495b89422246b02a88e5cccfcbfb4f38584c4e48c93a35c5fea9fe3b4e372d45f8db48411e94fe6fce8bac5180f776946236a46f843eff9bcb9a38b63b6deb547199c60aa1a0d8bc660f5744de0302172dc09206bf99c70e2d5ac12fdac7e5f2271cecbe431b655808c3a7a461247697458c146ac19c3297918c6d1ca2ae314f5dfeb8a8b14e25c1a3b6ab7a8b06d88b7b54722c86ddec2f6434d19b8ee69c72aeb95dc7e3f663b79545aeaa099cbe9d05088a801381b9c6cc4b0e04968c5dea3697c7a2945590d92f83941dda00c6077db987cab71a8d05232a8066d3b4cbd1d7f16a0192a05cd8883fbd12f173e9947319edd03eb30c2d75fd404d4e33085d0b91ba3473315eb0433a4fffaa10f1f4bbe4d6c186deba7bd9961d70ef3a607be896dca09e5c33d90c2581ff53aa23a1bfe3f65f503f8f5e352ed88d16f5d34284bd4abcdfc7444d348f9df26adbcf3c68038cd13aaf910a8644ca5a91d9d4966a15e2a864bccae1726390e30c1849bc1a8ed7add1bfee7cf2ba6ad524d5dd47ca0240f03aa5cd86988999fa255be552d36e3c72754b1e6c8897cbefb75578799229d3849f26118355d28fcd2240da98ac5898c5927e86c88fd13afa87c37ab0a57635cf7bbb55eb8e29096d220c669093c10f3b4f495724f95d84c191c2e30f2d2b84f50eae68399a1cfa6515041313b406eb69d4d6d2c6c18b45390fdcbc2a0cbce295ca3a7fbfe436fc2873de46694e9f323bed181ebe16ab5d2679d671072b1a7eb9f184821fb5e68c53e4355652cbc81d3afb25652209a5702ab09718a12eee9c94c631bc032e8fe6efe915b316a5e9151353d5c6c1f6e5b6e3c486ea55efc163cc8555eb7cabf4aa6f0929e387131ef97854c2994003e07c17ecad1317c42f712ba185ce0e35d30947100abb27cc92971283cecbc393148fe01d54cc505cb5c31c6c68022b4e9a93720df277bc48ee1938b10007db7a1e9177d2b61d68ce832df4fa4a66598d2cb66cd278594e359b43972731c55f70173ff842aaf0465daa2a9d2c09ce234f56b31f811054acaa168e0c7165f97e8664702f63f333605fa45089e2cca9ebe37b78b1f5d4bdfcd4f07d1ec489977622418ce2643a854fe41488038dfd4bb441d4a9d0fdf29777656757105adc0de9a416160e43047da88946a8ac9d30b62da83db17cbe27b2a2cea914cee112546376841224b3adfda4daea9043e6784357a90fd245a83b7a711a66ab8c175e316701578043e055da2fe70ea202b2d222899a5a2cf32b1ed0780f7abaa341761fb243d74a1324145fb252df197a50f0d9ed34d777d6f242d212940963edb8204d04872b191bb16c44cdd931bbb70c72e7cefb4e0966b4e8a9520019635093323775b46eab42784060ab03b4397271ac661f18861f5dd251a9c4ce899ee4129023f4f65129b10c60075ede5f84805a56c16e6a62a2626171ef4f8f668eff7d3e7f2a45fa360828c8bc8dfc740defae64b9b01e8dc73e01d80f6376cbdd98e2711d784e05c33076b0cd2a0533894c98fe0b891994a79a2ce7370b58df823c24ca6c26ae93c88e211d47f383d0ad14f7c9bcf3765f813585c528bdeb8526dfa32516da38c45f1e28e504bb45a25b500a54cbe33a0b1276a368540b892d06a0969815d361523b76a01c7e3430fb56406b2c58686be5b7331e00f1234c48aa8e512db02bf2189aebbb0d56409d4ac5ba58116bda764f38745b969aeabdeb6a2f65cc744fb48a6edbde36706826894d8760166bb7bafe537efaacb05f276f1cc2d375f670e912eda176b2d757bf2d5720aaf2c8805635aab304034419836c019bd64a0a41a1bd3887e0399815066cdb3c2632450bc52a287ca951a74c22dad97560685693b2d0e4164bbf508e3d3057946ba3dd64962448580e778223f59576ec64b6e421d6e156f72b662e26f652ec65affac434d67b1b697c514d25eb58348149060a0c62411766ea60e2b9c86201f8ffc19ffc952c8faf7079087417de4c54dd48d853b4b0bfe761e0e186c3b4031cfb88443b7eabab8c580fc2283239c7fd365410baa5cbb816bf0533359ccb565711d68d7391ba50d702b0b7b7afa094ace8cf593e4b384ffc54958414eec5c37943fc2b5407df48ed2af82b73a230141700be5d5ea41862c36a3ab7f2777b3b0ebd3ad6609edbdb3b9514560d0e3d0492710";
var PREFIX_HEX_LENGTH = 16;
var burnSet;
function isListedMainnetBurn(txid) {
  if (!burnSet) {
    burnSet = /* @__PURE__ */ new Set();
    for (let i = 0; i < MAINNET_BURN_TXID_PREFIXES.length; i += PREFIX_HEX_LENGTH) {
      burnSet.add(MAINNET_BURN_TXID_PREFIXES.substring(i, i + PREFIX_HEX_LENGTH));
    }
  }
  return burnSet.has(txid.substring(0, PREFIX_HEX_LENGTH).toLowerCase());
}

// ../../up/ordpool-space_ordpool-parser/src/counterparty/counterparty-parser.service.helper.ts
var CNTRPRTY_PREFIX = new Uint8Array([67, 78, 84, 82, 80, 82, 84, 89]);
var UNSPENDABLE_MAINNET_SCRIPTPUBKEY = "76a914818895f3dc2c178629d3d2d8fa3ec4a3f817982188ac";
var BURN_START_MAINNET = 278310;
var BURN_END_MAINNET = 283810;
function hasCntrprtyPrefix(decrypted) {
  if (decrypted.length < 8) {
    return false;
  }
  for (let i = 0; i < 8; i++) {
    if (decrypted[i] !== CNTRPRTY_PREFIX[i]) {
      return false;
    }
  }
  return true;
}
function isData(el) {
  return typeof el !== "number";
}
var SHORT_TX_TYPE_ID_BLOCK = 489956;
function parseMessageTypeId(data2, blockHeight) {
  const shortTypeEnabled = blockHeight === void 0 || blockHeight >= SHORT_TX_TYPE_ID_BLOCK;
  if (data2.length > 1 && shortTypeEnabled) {
    const id = data2[0];
    if (id > 0) {
      return { messageTypeId: id, messageData: data2.subarray(1) };
    }
  }
  if (data2.length > 4) {
    const messageTypeId = bigEndianBytesToNumber(data2.subarray(0, 4)) >>> 0;
    return { messageTypeId, messageData: data2.subarray(4) };
  }
  return null;
}
function mapMessageType(id) {
  switch (id) {
    case 0:
      return "send";
    // send1.py — classic send (4-byte ID encoding)
    case 2:
      return "enhanced_send";
    // versions/enhancedsend.py
    case 3:
      return "mpma";
    // versions/mpma.py — Multi-Peer Multi-Asset
    case 4:
      return "sweep";
    // sweep.py
    case 10:
      return "order";
    // order.py
    case 11:
      return "btcpay";
    // btcpay.py
    case 12:
      return "dispenser";
    // dispenser.py
    case 13:
      return "dispense";
    // dispenser.py — DISPENSE_ID (auto-triggered)
    case 20:
      return "issuance";
    // issuance.py — standard issuance
    case 21:
      return "issuance_subasset";
    // issuance.py — SUBASSET_ID
    case 22:
      return "issuance";
    // issuance.py — LR_ISSUANCE_ID (lock/reset)
    case 23:
      return "issuance_subasset";
    // issuance.py — LR_SUBASSET_ID (lock/reset)
    case 30:
      return "broadcast";
    // broadcast.py
    case 40:
      return "bet";
    // bet.py
    case 50:
      return "dividend";
    // dividend.py
    // 60 (burn.py ID) is deliberately absent: messagetype.py's `type_by_id`
    // has no entry for it, so a data message with type id 60 is "unknown".
    // A burn is classified by destination instead (tryDetectBurn), or, before
    // 333500, by the plaintext "CNTRPRTY\x00\x00\x00<ProofOfBurn" payload
    // (messagetype.py:86-91), which only the legacy parser reads.
    case 70:
      return "cancel";
    // cancel.py
    case 80:
      return "rps";
    // rps.py
    case 81:
      return "rps_resolve";
    // rpsresolve.py
    case 90:
      return "fairminter";
    // fairminter.py
    case 91:
      return "fairmint";
    // fairmint.py
    case 100:
      return "utxo";
    // utxo.py — was the active utxo-message format from
    // Aug 27, 2024 (introduced) through Oct 30, 2024 (split
    // into attach 101 / detach 102). Real mainnet txs exist
    // in that 64-day window (e.g. 5c5496c4..., block 866,026).
    // Format: source|destination_utxo|asset|quantity (UTF-8,
    // pipe-separated). After Oct 30, 2024 the protocol uses
    // 101/102; pure UTXO moves (no message data) are tracked
    // statefully via the indexer's UTXO->asset ledger.
    case 101:
      return "attach";
    // attach.py
    case 102:
      return "detach";
    // detach.py
    case 110:
      return "destroy";
    // destroy.py
    default:
      return "unknown";
  }
}
function tryDetectBurn(txid, vout, blockHeight) {
  if (blockHeight === void 0 || blockHeight < BURN_START_MAINNET || blockHeight > BURN_END_MAINNET) {
    return null;
  }
  if (!isListedMainnetBurn(txid)) {
    return null;
  }
  for (const output of vout) {
    if (output.scriptpubkey === UNSPENDABLE_MAINNET_SCRIPTPUBKEY) {
      return {
        encoding: "destination",
        messageTypeId: 60,
        messageType: "burn",
        messageData: new Uint8Array(0)
      };
    }
  }
  return null;
}
var OP_EQUAL = 135;
var OP_HASH160 = 169;
var OP_CHECKSIG = 172;
var OP_CHECKMULTISIG = 174;
var CP_MULTISIG_ADDRESSES_BLOCK = 333500;
var CP_P2SH_ADDRESSES_BLOCK = 423888;
var CP_SEGWIT_BLOCK = 557236;
var CP_P2SH_ENCODING_BLOCK = 585538;
var CP_P2SH_DISABLED_BLOCK = 902e3;
var CP_TAPROOT_SUPPORT_BLOCK = 902e3;
var CP_CORRECT_TRANSACTION_FEE_BLOCK = 966200;
function enabledAt(activation, blockHeight) {
  return blockHeight === void 0 || blockHeight >= activation;
}
function instructions(script2) {
  const result = [];
  let pointer = 0;
  while (pointer < script2.length) {
    let ins;
    try {
      ins = readInstruction(script2, pointer);
    } catch {
      return null;
    }
    const isNumberOp = ins.opcode === OP_1NEGATE || ins.opcode >= OP_PUSHNUM_1 && ins.opcode <= OP_PUSHNUM_16;
    result.push(ins.data !== null && !isNumberOp ? { push: ins.data } : { op: ins.opcode });
    pointer = ins.next;
  }
  return result;
}
function pushOf(i) {
  return i !== void 0 && "push" in i ? i.push : null;
}
function isOp(i, op) {
  return i !== void 0 && "op" in i && i.op === op;
}
function decryptLengthPrefixedChunk(key, encrypted) {
  const bytes = new Arc4(key).processBytes(encrypted);
  if (bytes.length <= CNTRPRTY_PREFIX.length || !hasCntrprtyPrefix(bytes.subarray(1))) {
    return null;
  }
  const chunkLen = Math.min(bytes[0], bytes.length - 1);
  if (chunkLen < CNTRPRTY_PREFIX.length) {
    return new Uint8Array(0);
  }
  return bytes.slice(1 + CNTRPRTY_PREFIX.length, 1 + chunkLen);
}
function multisigDataPubkeys(ins) {
  const n = ins.length;
  const pk = (i) => pushOf(ins[i]);
  const allPush = (from, to) => {
    for (let i = from; i <= to; i++) {
      if (!pk(i)) {
        return false;
      }
    }
    return true;
  };
  if (n === 5) {
    if (allPush(0, 3)) {
      return [pk(1), pk(2)];
    }
    if ((isOp(ins[0], OP_PUSHNUM_1) || isOp(ins[0], OP_PUSHNUM_2) || isOp(ins[0], OP_PUSHNUM_3)) && allPush(1, 2) && isOp(ins[3], OP_PUSHNUM_2)) {
      return [pk(1), pk(2)];
    }
    return null;
  }
  if (n === 6) {
    if (allPush(0, 4)) {
      return [pk(1), pk(2), pk(3)];
    }
    if ((isOp(ins[0], OP_PUSHNUM_1) || isOp(ins[0], OP_PUSHNUM_2) || isOp(ins[0], OP_PUSHNUM_3)) && allPush(1, 3) && isOp(ins[4], OP_PUSHNUM_3)) {
      return [pk(1), pk(2), pk(3)];
    }
  }
  return null;
}
function parseVout(scriptpubkey, key, blockHeight) {
  const script2 = hexToBytes(scriptpubkey);
  const ins = instructions(script2);
  const last = ins && ins.length ? ins[ins.length - 1] : void 0;
  if (script2.length > 0 && script2[0] === OP_RETURN2) {
    const pb = ins && ins.length === 2 && isOp(ins[0], OP_RETURN2) ? pushOf(ins[1]) : null;
    if (pb) {
      if (enabledAt(CP_TAPROOT_SUPPORT_BLOCK, blockHeight) && isAscii(pb, "CNTRPRTY")) {
        return { kind: "data", data: pb, encoding: "p2tr" };
      }
      const bytes = new Arc4(key).processBytes(pb);
      if (hasCntrprtyPrefix(bytes)) {
        return { kind: "data", data: bytes.slice(CNTRPRTY_PREFIX.length), encoding: "opreturn" };
      }
    }
    return { kind: "error" };
  }
  if (!ins) {
    return { kind: "error" };
  }
  if (isOp(last, OP_CHECKSIG)) {
    if (ins.length < 3) {
      return { kind: "error" };
    }
    const third = ins[2];
    const pb = "push" in third ? third.push : new Uint8Array([third.op === OP_PUSHNUM_1 ? 1 : third.op]);
    const data2 = decryptLengthPrefixedChunk(key, pb);
    if (data2) {
      return { kind: "data", data: data2, encoding: "pubkeyhash" };
    }
    return { kind: "destination", unspendable: scriptpubkey === UNSPENDABLE_MAINNET_SCRIPTPUBKEY };
  }
  if (isOp(last, OP_CHECKMULTISIG)) {
    const pubkeys = multisigDataPubkeys(ins);
    if (!pubkeys) {
      return { kind: "error" };
    }
    const parts = [];
    for (const pubkey of pubkeys.slice(0, -1)) {
      if (pubkey.length < 2) {
        return { kind: "error" };
      }
      parts.push(pubkey.subarray(1, pubkey.length - 1));
    }
    const data2 = decryptLengthPrefixedChunk(key, concatUint8Arrays(parts));
    if (data2) {
      return { kind: "data", data: data2, encoding: "multisig" };
    }
    return { kind: "destination", unspendable: false };
  }
  const isP2sh = ins.length === 3 && isOp(ins[0], OP_HASH160) && pushOf(ins[1]) !== null && isOp(ins[2], OP_EQUAL);
  if (isP2sh && enabledAt(CP_P2SH_ADDRESSES_BLOCK, blockHeight)) {
    return { kind: "destination", unspendable: false };
  }
  const first = ins[0];
  const emptyPush = first !== void 0 && "push" in first && first.push.length === 0;
  const pushnum1 = first !== void 0 && "op" in first && (first.op === OP_PUSHNUM_1 || first.op >= OP_PUSHNUM_10 && first.op <= OP_PUSHNUM_16);
  const taproot = enabledAt(CP_TAPROOT_SUPPORT_BLOCK, blockHeight);
  if (enabledAt(CP_SEGWIT_BLOCK, blockHeight) && emptyPush || taproot && (emptyPush || pushnum1)) {
    return segwitAddressDerivable(script2, taproot) ? { kind: "destination", unspendable: false } : { kind: "error" };
  }
  return { kind: "error" };
}
function isWitnessProgram(script2) {
  if (script2.length < 4 || script2.length > 42) {
    return false;
  }
  const version = script2[0];
  const push = script2[1];
  return (version === 0 || version >= OP_PUSHNUM_1 && version <= OP_PUSHNUM_16) && push >= 2 && push <= 40 && script2.length - 2 === push;
}
function segwitAddressDerivable(script2, taproot) {
  if (!isWitnessProgram(script2)) {
    return false;
  }
  if (taproot) {
    const programLength = script2.length - 2;
    return script2[0] !== 0 || programLength === 20 || programLength === 32;
  }
  return script2.length >= 22;
}
function isAscii(bytes, expected) {
  if (bytes.length !== expected.length) {
    return false;
  }
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] !== expected.charCodeAt(i)) {
      return false;
    }
  }
  return true;
}
function parseCounterpartyOutputs(transaction, blockHeight) {
  if (!transaction.vin.length) {
    return null;
  }
  if (!transaction.vout.some((v) => v.scriptpubkey.startsWith("6a") || v.scriptpubkey.endsWith("ac") || v.scriptpubkey.endsWith("ae"))) {
    return null;
  }
  const key = hexToBytes(transaction.vin[0].txid);
  const chunks = [];
  let encoding;
  let destinationIsUnspendableOnly = false;
  let destinationCount = 0;
  for (const vout of transaction.vout) {
    const result = parseVout(vout.scriptpubkey, key, blockHeight);
    if (result.kind === "error") {
      return null;
    }
    const hasData = chunks.length > 0;
    if (result.kind === "destination") {
      if (!hasData && !(destinationCount === 1 && destinationIsUnspendableOnly)) {
        destinationCount++;
        destinationIsUnspendableOnly = destinationCount === 1 && result.unspendable;
        continue;
      }
      break;
    }
    if (enabledAt(CP_TAPROOT_SUPPORT_BLOCK, blockHeight) && isAscii(result.data, "CNTRPRTY") && transaction.vin[0].witness?.length === 3) {
      const fromWitness = extractDataFromWitness(transaction.vin[0].witness[1]);
      if (fromWitness === null) {
        return null;
      }
      if (fromWitness.length > 0) {
        chunks.push(fromWitness);
        encoding = encoding ?? "p2tr";
      }
      continue;
    }
    chunks.push(result.data);
    encoding = encoding ?? result.encoding;
  }
  let data2 = concatUint8Arrays(chunks);
  if (encoding !== void 0 && isAscii(data2, "P2SH") && enabledAt(CP_P2SH_ENCODING_BLOCK, blockHeight) && !enabledAt(CP_P2SH_DISABLED_BLOCK, blockHeight)) {
    const fromInputs = dataFromP2shInputs(transaction.vin);
    if (fromInputs === null) {
      return null;
    }
    data2 = fromInputs;
    encoding = "p2sh";
  }
  if (data2.length === 0 || encoding === void 0) {
    return null;
  }
  if (hasCntrprtyPrefix(data2)) {
    data2 = data2.subarray(CNTRPRTY_PREFIX.length);
  }
  const parsed = parseMessageTypeId(data2, blockHeight);
  if (!parsed) {
    return null;
  }
  return {
    encoding,
    messageTypeId: parsed.messageTypeId,
    messageType: mapMessageType(parsed.messageTypeId),
    messageData: parsed.messageData
  };
}
function extractDataFromWitness(scriptHex) {
  let elements;
  try {
    elements = parseScript(hexToBytes(scriptHex));
  } catch {
    return null;
  }
  if (elements.length < 5 || elements[0] !== 0 || elements[1] !== 99 || elements[elements.length - 1] !== 172) {
    return null;
  }
  const isOrd = elements.length >= 7 && isPushString(elements[2], "ord") && isSingleBytePush(elements[3], 7);
  if (!isOrd) {
    const dataChunks = [];
    for (let i = 2; i < elements.length - 3; i++) {
      const el = elements[i];
      if (isData(el)) {
        dataChunks.push(el);
      }
    }
    return concatUint8Arrays(dataChunks);
  }
  return extractOrdEnvelopeData(elements);
}
function isPushString(el, expected) {
  return isData(el) && isAscii(el, expected);
}
function isSingleBytePush(el, value) {
  return isData(el) && el.length === 1 && el[0] === value;
}
function extractOrdEnvelopeData(elements) {
  let mimeType = "";
  if (elements.length > 6 && isData(elements[6])) {
    try {
      mimeType = new TextDecoder("utf-8", { fatal: true }).decode(elements[6]);
    } catch {
      mimeType = "";
    }
  }
  const metadataChunks = [];
  const descriptionChunks = [];
  let currentSection = "none";
  for (let i = 7; i < elements.length - 3; i++) {
    const el = elements[i];
    if (isData(el)) {
      if (el.length === 1 && el[0] === 5) {
        currentSection = "metadata";
        continue;
      }
      if (el.length === 1 && el[0] === 0 || el.length === 0) {
        currentSection = "description";
        continue;
      }
    } else if (el === 0) {
      currentSection = "description";
      continue;
    }
    if (currentSection !== "none" && isData(el)) {
      if (currentSection === "metadata") {
        metadataChunks.push(el);
      } else {
        descriptionChunks.push(el);
      }
    }
  }
  if (metadataChunks.length === 0) {
    return null;
  }
  let decoded;
  try {
    decoded = CBOR.decode(concatUint8Arrays(metadataChunks), void 0, void 0, false, false, true);
  } catch {
    return null;
  }
  if (!Array.isArray(decoded) || decoded.length === 0) {
    return null;
  }
  const typeId = decoded[0];
  if (typeof typeId !== "number" || !Number.isInteger(typeId)) {
    return null;
  }
  const remaining = decoded.slice(1);
  remaining.push(mimeType);
  if (descriptionChunks.length > 0) {
    remaining.push(concatUint8Arrays(descriptionChunks));
  }
  let reEncoded;
  try {
    reEncoded = new Uint8Array(CBOR.encode(remaining));
  } catch {
    return null;
  }
  return concatUint8Arrays([new Uint8Array([typeId & 255]), reEncoded]);
}
var OP_DROP = 117;
var OP_DEPTH = 116;
var OP_CHECKSIGVERIFY = 173;
var OP_CHECKMULTISIGVERIFY = 175;
var OP_PUSHDATA12 = 76;
var OP_PUSHDATA22 = 77;
var OP_PUSHDATA42 = 78;
var OP_PUSHNUM_152 = 95;
function at(bytes, i) {
  if (i < 0 || i >= bytes.length) {
    throw new Error("index out of range");
  }
  return bytes[i];
}
function decodeDataPush(arr, pos) {
  let pushlen = 0;
  const opcode = at(arr, pos);
  if (opcode > 0 && opcode < OP_PUSHDATA12) {
    pushlen = opcode;
    pos += 1;
  } else if (opcode === OP_PUSHDATA12) {
    pushlen = at(arr, pos + 1);
    pos += 2;
  } else if (opcode === OP_PUSHDATA22) {
    const b = arr.subarray(pos + 1, pos + 3);
    if (b.length !== 2) {
      throw new Error("struct.error");
    }
    pushlen = b[0] | b[1] << 8;
    pos += 3;
  } else if (opcode === OP_PUSHDATA42) {
    const b = arr.subarray(pos + 1, pos + 5);
    if (b.length !== 4) {
      throw new Error("struct.error");
    }
    pushlen = (b[0] | b[1] << 8 | b[2] << 16) + b[3] * 16777216;
    pos += 5;
  }
  return [pos + pushlen, arr.slice(pos, pos + pushlen)];
}
function decodeDataRedeemScript(redeemScript) {
  const len = redeemScript.length;
  const empty = new Uint8Array(0);
  if (len === 41 && redeemScript[0] === OP_DROP && redeemScript[35] === OP_CHECKSIGVERIFY && redeemScript[37] === OP_DROP && redeemScript[38] === OP_DEPTH && redeemScript[39] === 0 && redeemScript[40] === OP_EQUAL) {
    return { valid: true, data: empty };
  }
  if (len > 41 && redeemScript[0] === OP_DROP && redeemScript[len - 4] === OP_DROP && redeemScript[len - 3] === OP_DEPTH && redeemScript[len - 2] === 0 && redeemScript[len - 1] === OP_EQUAL) {
    return { valid: true, data: empty };
  }
  try {
    const first = at(redeemScript, 0);
    if (!(first > 0 && first < OP_PUSHDATA12 || first === OP_PUSHDATA12 || first === OP_PUSHDATA22 || first === OP_PUSHDATA42)) {
      return { valid: false, data: empty };
    }
    const [afterData, foundData] = decodeDataPush(redeemScript, 0);
    let pos = afterData;
    if (at(redeemScript, pos) !== OP_DROP) {
      return { valid: false, data: foundData };
    }
    pos += 1;
    let validSig;
    const opcode = at(redeemScript, pos);
    if (opcode >= OP_PUSHNUM_2 && opcode <= OP_PUSHNUM_152) {
      pos += 1;
      let numSigs = 0;
      for (; ; ) {
        [pos] = decodeDataPush(redeemScript, pos);
        numSigs += 1;
        if (at(redeemScript, pos) - OP_PUSHNUM_1 + 1 === numSigs) {
          break;
        }
        if (numSigs > len) {
          return { valid: false, data: foundData };
        }
      }
      pos += 1;
      validSig = at(redeemScript, pos) === OP_CHECKMULTISIGVERIFY;
    } else {
      [pos] = decodeDataPush(redeemScript, pos);
      validSig = at(redeemScript, pos) === OP_CHECKSIGVERIFY;
    }
    pos += 1;
    if (!validSig) {
      return { valid: false, data: foundData };
    }
    let uniqueOffsetLength = 0;
    for (let i = pos + 1; i < len; i++) {
      if (redeemScript[i] === OP_DROP) {
        uniqueOffsetLength = i - pos - 1;
        break;
      }
    }
    const valid = at(redeemScript, pos + 1 + uniqueOffsetLength) === OP_DROP && at(redeemScript, pos + 2 + uniqueOffsetLength) === OP_DEPTH && at(redeemScript, pos + 3 + uniqueOffsetLength) === 0 && at(redeemScript, pos + 4 + uniqueOffsetLength) === OP_EQUAL;
    return { valid, data: foundData };
  } catch {
    return { valid: false, data: empty };
  }
}
function dataFromP2shInputs(vin) {
  const parts = [];
  for (const input of vin) {
    const ins = instructions(hexToBytes(input.scriptsig ?? ""));
    if (ins === null || ins.length === 0) {
      return null;
    }
    const last = ins[ins.length - 1];
    const redeemScript = "push" in last ? last.push : new Uint8Array([last.op]);
    const { valid, data: data2 } = decodeDataRedeemScript(redeemScript);
    if (!valid || data2.length === 0) {
      continue;
    }
    if (!hasCntrprtyPrefix(data2)) {
      return null;
    }
    parts.push(data2.subarray(CNTRPRTY_PREFIX.length));
  }
  return concatUint8Arrays(parts);
}

// ../../up/ordpool-space_ordpool-parser/src/counterparty/counterparty-parser.service.ts
var CounterpartyParserService = class _CounterpartyParserService {
  /**
   * Parses a transaction and returns a ParsedCounterparty if Counterparty data is found.
   *
   * Message data first; the burn check is the fallback for a tx that carries
   * no message.
   */
  static parse(transaction, onError) {
    assertEsploraShape(transaction, "CounterpartyParserService.parse");
    try {
      if (!transaction.vin.length) {
        return null;
      }
      const blockHeight = transaction.status?.block_height;
      let result = parseCounterpartyOutputs(transaction, blockHeight);
      if (!result) {
        result = tryDetectBurn(transaction.txid, transaction.vout, transaction.status?.block_height);
      }
      if (!result) {
        return null;
      }
      const messageData = result.messageData;
      return {
        type: "Counterparty" /* Counterparty */,
        uniqueId: `${"Counterparty" /* Counterparty */}-${transaction.txid}`,
        transactionId: transaction.txid,
        messageType: result.messageType,
        messageTypeId: result.messageTypeId,
        encoding: result.encoding,
        getMessageData: () => {
          return messageData;
        }
      };
    } catch (ex) {
      onError?.(ex);
      return null;
    }
  }
  /**
   * Returns true if a Counterparty message or burn is found in the
   * transaction, by the same rules as `parse`.
   */
  static hasCounterparty(transaction) {
    return _CounterpartyParserService.parse(transaction) !== null;
  }
};

// ../../up/ordpool-space_ordpool-parser/src/lib/brotli-decode.ts
var MAX_HUFFMAN_TABLE_SIZE = Int32Array.from([256, 402, 436, 468, 500, 534, 566, 598, 630, 662, 694, 726, 758, 790, 822, 854, 886, 920, 952, 984, 1016, 1048, 1080]);
var CODE_LENGTH_CODE_ORDER = Int32Array.from([1, 2, 3, 4, 0, 5, 17, 6, 16, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
var DISTANCE_SHORT_CODE_INDEX_OFFSET = Int32Array.from([0, 3, 2, 1, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3]);
var DISTANCE_SHORT_CODE_VALUE_OFFSET = Int32Array.from([0, 0, 0, 0, -1, 1, -2, 2, -3, 3, -1, 1, -2, 2, -3, 3]);
var FIXED_TABLE = Int32Array.from([131072, 131076, 131075, 196610, 131072, 131076, 131075, 262145, 131072, 131076, 131075, 196610, 131072, 131076, 131075, 262149]);
var BLOCK_LENGTH_OFFSET = Int32Array.from([1, 5, 9, 13, 17, 25, 33, 41, 49, 65, 81, 97, 113, 145, 177, 209, 241, 305, 369, 497, 753, 1265, 2289, 4337, 8433, 16625]);
var BLOCK_LENGTH_N_BITS = Int32Array.from([2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 6, 6, 7, 8, 9, 10, 11, 12, 13, 24]);
var INSERT_LENGTH_N_BITS = Int16Array.from([0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 7, 8, 9, 10, 12, 14, 24]);
var COPY_LENGTH_N_BITS = Int16Array.from([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 7, 8, 9, 10, 24]);
var CMD_LOOKUP = new Int16Array(2816);
{
  unpackCommandLookupTable(CMD_LOOKUP);
}
function log2floor(i) {
  let result = -1;
  let step = 16;
  while (step > 0) {
    if (i >>> step !== 0) {
      result += step;
      i = i >>> step;
    }
    step = step >> 1;
  }
  return result + i;
}
function calculateDistanceAlphabetSize(npostfix, ndirect, maxndistbits) {
  return 16 + ndirect + 2 * (maxndistbits << npostfix);
}
function calculateDistanceAlphabetLimit(maxDistance, npostfix, ndirect) {
  if (maxDistance < ndirect + (2 << npostfix)) {
    throw new Error("maxDistance is too small");
  }
  const offset = (maxDistance - ndirect >> npostfix) + 4;
  const ndistbits = log2floor(offset) - 1;
  const group = ndistbits - 1 << 1 | offset >> ndistbits & 1;
  return (group - 1 << npostfix) + (1 << npostfix) + ndirect + 16;
}
function unpackCommandLookupTable(cmdLookup) {
  const insertLengthOffsets = new Int16Array(24);
  const copyLengthOffsets = new Int16Array(24);
  copyLengthOffsets[0] = 2;
  for (let i = 0; i < 23; ++i) {
    insertLengthOffsets[i + 1] = insertLengthOffsets[i] + (1 << INSERT_LENGTH_N_BITS[i]);
    copyLengthOffsets[i + 1] = copyLengthOffsets[i] + (1 << COPY_LENGTH_N_BITS[i]);
  }
  for (let cmdCode = 0; cmdCode < 704; ++cmdCode) {
    let rangeIdx = cmdCode >>> 6;
    let distanceContextOffset = -4;
    if (rangeIdx >= 2) {
      rangeIdx -= 2;
      distanceContextOffset = 0;
    }
    const insertCode = (170064 >>> rangeIdx * 2 & 3) << 3 | cmdCode >>> 3 & 7;
    const copyCode = (156228 >>> rangeIdx * 2 & 3) << 3 | cmdCode & 7;
    const copyLengthOffset = copyLengthOffsets[copyCode];
    const distanceContext = distanceContextOffset + (copyLengthOffset > 4 ? 3 : copyLengthOffset - 2);
    const index = cmdCode * 4;
    cmdLookup[index] = INSERT_LENGTH_N_BITS[insertCode] | COPY_LENGTH_N_BITS[copyCode] << 8;
    cmdLookup[index + 1] = insertLengthOffsets[insertCode];
    cmdLookup[index + 2] = copyLengthOffsets[copyCode];
    cmdLookup[index + 3] = distanceContext;
  }
}
function decodeWindowBits(s) {
  const largeWindowEnabled = s.isLargeWindow;
  s.isLargeWindow = 0;
  if (s.bitOffset >= 16) {
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
  }
  if (readFewBits(s, 1) === 0) {
    return 16;
  }
  let n = readFewBits(s, 3);
  if (n !== 0) {
    return 17 + n;
  }
  n = readFewBits(s, 3);
  if (n !== 0) {
    if (n === 1) {
      if (largeWindowEnabled === 0) {
        return -1;
      }
      s.isLargeWindow = 1;
      if (readFewBits(s, 1) === 1) {
        return -1;
      }
      n = readFewBits(s, 6);
      if (n < 10 || n > 30) {
        return -1;
      }
      return n;
    } else {
      return 8 + n;
    }
  }
  return 17;
}
function attachDictionaryChunk(s, data2) {
  if (s.runningState !== 1) {
    throw new Error("State MUST be freshly initialized");
  }
  if (s.cdNumChunks === 0) {
    s.cdChunks = new Array(16);
    s.cdChunkOffsets = new Int32Array(16);
    s.cdBlockBits = -1;
  }
  if (s.cdNumChunks === 15) {
    throw new Error("Too many dictionary chunks");
  }
  s.cdChunks[s.cdNumChunks] = data2;
  s.cdNumChunks++;
  s.cdTotalSize += data2.length;
  s.cdChunkOffsets[s.cdNumChunks] = s.cdTotalSize;
}
function initState(s) {
  if (s.runningState !== 0) {
    throw new Error("State MUST be uninitialized");
  }
  s.blockTrees = new Int32Array(3091);
  s.blockTrees[0] = 7;
  s.distRbIdx = 3;
  const maxDistanceAlphabetLimit = calculateDistanceAlphabetLimit(2147483644, 3, 120);
  s.distExtraBits = new Int8Array(maxDistanceAlphabetLimit);
  s.distOffset = new Int32Array(maxDistanceAlphabetLimit);
  initBitReader(s);
  s.runningState = 1;
}
function close(s) {
  if (s.runningState === 0) {
    throw new Error("State MUST be initialized");
  }
  if (s.runningState === 11) {
    return;
  }
  s.runningState = 11;
  s.input = null;
}
function decodeVarLenUnsignedByte(s) {
  if (s.bitOffset >= 16) {
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
  }
  if (readFewBits(s, 1) !== 0) {
    const n = readFewBits(s, 3);
    if (n === 0) {
      return 1;
    } else {
      return readFewBits(s, n) + (1 << n);
    }
  }
  return 0;
}
function decodeMetaBlockLength(s) {
  if (s.bitOffset >= 16) {
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
  }
  s.inputEnd = readFewBits(s, 1);
  s.metaBlockLength = 0;
  s.isUncompressed = 0;
  s.isMetadata = 0;
  if (s.inputEnd !== 0 && readFewBits(s, 1) !== 0) {
    return;
  }
  const sizeNibbles = readFewBits(s, 2) + 4;
  if (sizeNibbles === 7) {
    s.isMetadata = 1;
    if (readFewBits(s, 1) !== 0) {
      throw new Error("Corrupted reserved bit");
    }
    const sizeBytes = readFewBits(s, 2);
    if (sizeBytes === 0) {
      return;
    }
    for (let i = 0; i < sizeBytes; i++) {
      if (s.bitOffset >= 16) {
        s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
        s.bitOffset -= 16;
      }
      const bits = readFewBits(s, 8);
      if (bits === 0 && i + 1 === sizeBytes && sizeBytes > 1) {
        throw new Error("Exuberant nibble");
      }
      s.metaBlockLength |= bits << i * 8;
    }
  } else {
    for (let i = 0; i < sizeNibbles; i++) {
      if (s.bitOffset >= 16) {
        s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
        s.bitOffset -= 16;
      }
      const bits = readFewBits(s, 4);
      if (bits === 0 && i + 1 === sizeNibbles && sizeNibbles > 4) {
        throw new Error("Exuberant nibble");
      }
      s.metaBlockLength |= bits << i * 4;
    }
  }
  s.metaBlockLength++;
  if (s.inputEnd === 0) {
    s.isUncompressed = readFewBits(s, 1);
  }
}
function readSymbol(tableGroup, tableIdx, s) {
  let offset = tableGroup[tableIdx];
  const val = s.accumulator32 >>> s.bitOffset;
  offset += val & 255;
  const bits = tableGroup[offset] >> 16;
  const sym = tableGroup[offset] & 65535;
  if (bits <= 8) {
    s.bitOffset += bits;
    return sym;
  }
  offset += sym;
  const mask = (1 << bits) - 1;
  offset += (val & mask) >>> 8;
  s.bitOffset += (tableGroup[offset] >> 16) + 8;
  return tableGroup[offset] & 65535;
}
function readBlockLength(tableGroup, tableIdx, s) {
  if (s.bitOffset >= 16) {
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
  }
  const code = readSymbol(tableGroup, tableIdx, s);
  const n = BLOCK_LENGTH_N_BITS[code];
  if (s.bitOffset >= 16) {
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
  }
  return BLOCK_LENGTH_OFFSET[code] + (n <= 16 ? readFewBits(s, n) : readManyBits(s, n));
}
function moveToFront(v, index) {
  const value = v[index];
  for (; index > 0; index--) {
    v[index] = v[index - 1];
  }
  v[0] = value;
}
function inverseMoveToFrontTransform(v, vLen) {
  const mtf = new Int32Array(256);
  for (let i = 0; i < 256; i++) {
    mtf[i] = i;
  }
  for (let i = 0; i < vLen; i++) {
    const index = v[i] & 255;
    v[i] = mtf[index];
    if (index !== 0) {
      moveToFront(mtf, index);
    }
  }
}
function readHuffmanCodeLengths(codeLengthCodeLengths, numSymbols, codeLengths, s) {
  let symbol = 0;
  let prevCodeLen = 8;
  let repeat = 0;
  let repeatCodeLen = 0;
  let space = 32768;
  const table = new Int32Array(33);
  const tableIdx = table.length - 1;
  buildHuffmanTable(table, tableIdx, 5, codeLengthCodeLengths, 18);
  while (symbol < numSymbols && space > 0) {
    if (s.halfOffset > 2030) {
      doReadMoreInput(s);
    }
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    const p = s.accumulator32 >>> s.bitOffset & 31;
    s.bitOffset += table[p] >> 16;
    const codeLen = table[p] & 65535;
    if (codeLen < 16) {
      repeat = 0;
      codeLengths[symbol++] = codeLen;
      if (codeLen !== 0) {
        prevCodeLen = codeLen;
        space -= 32768 >> codeLen;
      }
    } else {
      const extraBits = codeLen - 14;
      let newLen = 0;
      if (codeLen === 16) {
        newLen = prevCodeLen;
      }
      if (repeatCodeLen !== newLen) {
        repeat = 0;
        repeatCodeLen = newLen;
      }
      const oldRepeat = repeat;
      if (repeat > 0) {
        repeat -= 2;
        repeat <<= extraBits;
      }
      if (s.bitOffset >= 16) {
        s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
        s.bitOffset -= 16;
      }
      repeat += readFewBits(s, extraBits) + 3;
      const repeatDelta = repeat - oldRepeat;
      if (symbol + repeatDelta > numSymbols) {
        throw new Error("symbol + repeatDelta > numSymbols");
      }
      for (let i = 0; i < repeatDelta; i++) {
        codeLengths[symbol++] = repeatCodeLen;
      }
      if (repeatCodeLen !== 0) {
        space -= repeatDelta << 15 - repeatCodeLen;
      }
    }
  }
  if (space !== 0) {
    throw new Error("Unused space");
  }
  codeLengths.fill(0, symbol, numSymbols);
}
function checkDupes(symbols, length) {
  for (let i = 0; i < length - 1; ++i) {
    for (let j = i + 1; j < length; ++j) {
      if (symbols[i] === symbols[j]) {
        throw new Error("Duplicate simple Huffman code symbol");
      }
    }
  }
}
function readSimpleHuffmanCode(alphabetSizeMax, alphabetSizeLimit, tableGroup, tableIdx, s) {
  const codeLengths = new Int32Array(alphabetSizeLimit);
  const symbols = new Int32Array(4);
  const maxBits = 1 + log2floor(alphabetSizeMax - 1);
  const numSymbols = readFewBits(s, 2) + 1;
  for (let i = 0; i < numSymbols; i++) {
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    const symbol = readFewBits(s, maxBits);
    if (symbol >= alphabetSizeLimit) {
      throw new Error("Can't readHuffmanCode");
    }
    symbols[i] = symbol;
  }
  checkDupes(symbols, numSymbols);
  let histogramId = numSymbols;
  if (numSymbols === 4) {
    histogramId += readFewBits(s, 1);
  }
  switch (histogramId) {
    case 1:
      codeLengths[symbols[0]] = 1;
      break;
    case 2:
      codeLengths[symbols[0]] = 1;
      codeLengths[symbols[1]] = 1;
      break;
    case 3:
      codeLengths[symbols[0]] = 1;
      codeLengths[symbols[1]] = 2;
      codeLengths[symbols[2]] = 2;
      break;
    case 4:
      codeLengths[symbols[0]] = 2;
      codeLengths[symbols[1]] = 2;
      codeLengths[symbols[2]] = 2;
      codeLengths[symbols[3]] = 2;
      break;
    case 5:
      codeLengths[symbols[0]] = 1;
      codeLengths[symbols[1]] = 2;
      codeLengths[symbols[2]] = 3;
      codeLengths[symbols[3]] = 3;
      break;
    default:
      break;
  }
  return buildHuffmanTable(tableGroup, tableIdx, 8, codeLengths, alphabetSizeLimit);
}
function readComplexHuffmanCode(alphabetSizeLimit, skip, tableGroup, tableIdx, s) {
  const codeLengths = new Int32Array(alphabetSizeLimit);
  const codeLengthCodeLengths = new Int32Array(18);
  let space = 32;
  let numCodes = 0;
  for (let i = skip; i < 18 && space > 0; i++) {
    const codeLenIdx = CODE_LENGTH_CODE_ORDER[i];
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    const p = s.accumulator32 >>> s.bitOffset & 15;
    s.bitOffset += FIXED_TABLE[p] >> 16;
    const v = FIXED_TABLE[p] & 65535;
    codeLengthCodeLengths[codeLenIdx] = v;
    if (v !== 0) {
      space -= 32 >> v;
      numCodes++;
    }
  }
  if (space !== 0 && numCodes !== 1) {
    throw new Error("Corrupted Huffman code histogram");
  }
  readHuffmanCodeLengths(codeLengthCodeLengths, alphabetSizeLimit, codeLengths, s);
  return buildHuffmanTable(tableGroup, tableIdx, 8, codeLengths, alphabetSizeLimit);
}
function readHuffmanCode(alphabetSizeMax, alphabetSizeLimit, tableGroup, tableIdx, s) {
  if (s.halfOffset > 2030) {
    doReadMoreInput(s);
  }
  if (s.bitOffset >= 16) {
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
  }
  const simpleCodeOrSkip = readFewBits(s, 2);
  if (simpleCodeOrSkip === 1) {
    return readSimpleHuffmanCode(alphabetSizeMax, alphabetSizeLimit, tableGroup, tableIdx, s);
  } else {
    return readComplexHuffmanCode(alphabetSizeLimit, simpleCodeOrSkip, tableGroup, tableIdx, s);
  }
}
function decodeContextMap(contextMapSize, contextMap, s) {
  if (s.halfOffset > 2030) {
    doReadMoreInput(s);
  }
  const numTrees = decodeVarLenUnsignedByte(s) + 1;
  if (numTrees === 1) {
    contextMap.fill(0, 0, contextMapSize);
    return numTrees;
  }
  if (s.bitOffset >= 16) {
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
  }
  const useRleForZeros = readFewBits(s, 1);
  let maxRunLengthPrefix = 0;
  if (useRleForZeros !== 0) {
    maxRunLengthPrefix = readFewBits(s, 4) + 1;
  }
  const alphabetSize = numTrees + maxRunLengthPrefix;
  const tableSize = MAX_HUFFMAN_TABLE_SIZE[alphabetSize + 31 >> 5];
  const table = new Int32Array(tableSize + 1);
  const tableIdx = table.length - 1;
  readHuffmanCode(alphabetSize, alphabetSize, table, tableIdx, s);
  for (let i = 0; i < contextMapSize; ) {
    if (s.halfOffset > 2030) {
      doReadMoreInput(s);
    }
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    const code = readSymbol(table, tableIdx, s);
    if (code === 0) {
      contextMap[i] = 0;
      i++;
    } else if (code <= maxRunLengthPrefix) {
      if (s.bitOffset >= 16) {
        s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
        s.bitOffset -= 16;
      }
      let reps = (1 << code) + readFewBits(s, code);
      while (reps !== 0) {
        if (i >= contextMapSize) {
          throw new Error("Corrupted context map");
        }
        contextMap[i] = 0;
        i++;
        reps--;
      }
    } else {
      contextMap[i] = code - maxRunLengthPrefix;
      i++;
    }
  }
  if (s.bitOffset >= 16) {
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
  }
  if (readFewBits(s, 1) === 1) {
    inverseMoveToFrontTransform(contextMap, contextMapSize);
  }
  return numTrees;
}
function decodeBlockTypeAndLength(s, treeType, numBlockTypes) {
  const ringBuffers = s.rings;
  const offset = 4 + treeType * 2;
  if (s.bitOffset >= 16) {
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
  }
  let blockType = readSymbol(s.blockTrees, 2 * treeType, s);
  const result = readBlockLength(s.blockTrees, 2 * treeType + 1, s);
  if (blockType === 1) {
    blockType = ringBuffers[offset + 1] + 1;
  } else if (blockType === 0) {
    blockType = ringBuffers[offset];
  } else {
    blockType -= 2;
  }
  if (blockType >= numBlockTypes) {
    blockType -= numBlockTypes;
  }
  ringBuffers[offset] = ringBuffers[offset + 1];
  ringBuffers[offset + 1] = blockType;
  return result;
}
function decodeLiteralBlockSwitch(s) {
  s.literalBlockLength = decodeBlockTypeAndLength(s, 0, s.numLiteralBlockTypes);
  const literalBlockType = s.rings[5];
  s.contextMapSlice = literalBlockType << 6;
  s.literalTreeIdx = s.contextMap[s.contextMapSlice] & 255;
  const contextMode = s.contextModes[literalBlockType];
  s.contextLookupOffset1 = contextMode << 9;
  s.contextLookupOffset2 = s.contextLookupOffset1 + 256;
}
function decodeCommandBlockSwitch(s) {
  s.commandBlockLength = decodeBlockTypeAndLength(s, 1, s.numCommandBlockTypes);
  s.commandTreeIdx = s.rings[7];
}
function decodeDistanceBlockSwitch(s) {
  s.distanceBlockLength = decodeBlockTypeAndLength(s, 2, s.numDistanceBlockTypes);
  s.distContextMapSlice = s.rings[9] << 2;
}
function maybeReallocateRingBuffer(s) {
  let newSize = s.maxRingBufferSize;
  if (newSize > s.expectedTotalSize) {
    const minimalNewSize = s.expectedTotalSize;
    while (newSize >> 1 > minimalNewSize) {
      newSize >>= 1;
    }
    if (s.inputEnd === 0 && newSize < 16384 && s.maxRingBufferSize >= 16384) {
      newSize = 16384;
    }
  }
  if (newSize <= s.ringBufferSize) {
    return;
  }
  const ringBufferSizeWithSlack = newSize + 37;
  const newBuffer = new Int8Array(ringBufferSizeWithSlack);
  if (s.ringBuffer.length !== 0) {
    newBuffer.set(s.ringBuffer.subarray(0, s.ringBufferSize), 0);
  }
  s.ringBuffer = newBuffer;
  s.ringBufferSize = newSize;
}
function readNextMetablockHeader(s) {
  if (s.inputEnd !== 0) {
    s.nextRunningState = 10;
    s.runningState = 12;
    return;
  }
  s.literalTreeGroup = new Int32Array(0);
  s.commandTreeGroup = new Int32Array(0);
  s.distanceTreeGroup = new Int32Array(0);
  if (s.halfOffset > 2030) {
    doReadMoreInput(s);
  }
  decodeMetaBlockLength(s);
  if (s.metaBlockLength === 0 && s.isMetadata === 0) {
    return;
  }
  if (s.isUncompressed !== 0 || s.isMetadata !== 0) {
    jumpToByteBoundary(s);
    s.runningState = s.isMetadata !== 0 ? 5 : 6;
  } else {
    s.runningState = 3;
  }
  if (s.isMetadata !== 0) {
    return;
  }
  s.expectedTotalSize += s.metaBlockLength;
  if (s.expectedTotalSize > 1 << 30) {
    s.expectedTotalSize = 1 << 30;
  }
  if (s.ringBufferSize < s.maxRingBufferSize) {
    maybeReallocateRingBuffer(s);
  }
}
function readMetablockPartition(s, treeType, numBlockTypes) {
  let offset = s.blockTrees[2 * treeType];
  if (numBlockTypes <= 1) {
    s.blockTrees[2 * treeType + 1] = offset;
    s.blockTrees[2 * treeType + 2] = offset;
    return 1 << 28;
  }
  const blockTypeAlphabetSize = numBlockTypes + 2;
  offset += readHuffmanCode(blockTypeAlphabetSize, blockTypeAlphabetSize, s.blockTrees, 2 * treeType, s);
  s.blockTrees[2 * treeType + 1] = offset;
  const blockLengthAlphabetSize = 26;
  offset += readHuffmanCode(blockLengthAlphabetSize, blockLengthAlphabetSize, s.blockTrees, 2 * treeType + 1, s);
  s.blockTrees[2 * treeType + 2] = offset;
  return readBlockLength(s.blockTrees, 2 * treeType + 1, s);
}
function calculateDistanceLut(s, alphabetSizeLimit) {
  const distExtraBits = s.distExtraBits;
  const distOffset = s.distOffset;
  const npostfix = s.distancePostfixBits;
  const ndirect = s.numDirectDistanceCodes;
  const postfix = 1 << npostfix;
  let bits = 1;
  let half = 0;
  let i = 16;
  for (let j = 0; j < ndirect; ++j) {
    distExtraBits[i] = 0;
    distOffset[i] = j + 1;
    ++i;
  }
  while (i < alphabetSizeLimit) {
    const base = ndirect + ((2 + half << bits) - 4 << npostfix) + 1;
    for (let j = 0; j < postfix; ++j) {
      distExtraBits[i] = bits;
      distOffset[i] = base + j;
      ++i;
    }
    bits = bits + half;
    half = half ^ 1;
  }
}
function readMetablockHuffmanCodesAndContextMaps(s) {
  s.numLiteralBlockTypes = decodeVarLenUnsignedByte(s) + 1;
  s.literalBlockLength = readMetablockPartition(s, 0, s.numLiteralBlockTypes);
  s.numCommandBlockTypes = decodeVarLenUnsignedByte(s) + 1;
  s.commandBlockLength = readMetablockPartition(s, 1, s.numCommandBlockTypes);
  s.numDistanceBlockTypes = decodeVarLenUnsignedByte(s) + 1;
  s.distanceBlockLength = readMetablockPartition(s, 2, s.numDistanceBlockTypes);
  if (s.halfOffset > 2030) {
    doReadMoreInput(s);
  }
  if (s.bitOffset >= 16) {
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
  }
  s.distancePostfixBits = readFewBits(s, 2);
  s.numDirectDistanceCodes = readFewBits(s, 4) << s.distancePostfixBits;
  s.contextModes = new Int8Array(s.numLiteralBlockTypes);
  for (let i = 0; i < s.numLiteralBlockTypes; ) {
    const limit = Math.min(i + 96, s.numLiteralBlockTypes);
    for (; i < limit; ++i) {
      if (s.bitOffset >= 16) {
        s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
        s.bitOffset -= 16;
      }
      s.contextModes[i] = readFewBits(s, 2);
    }
    if (s.halfOffset > 2030) {
      doReadMoreInput(s);
    }
  }
  s.contextMap = new Int8Array(s.numLiteralBlockTypes << 6);
  const numLiteralTrees = decodeContextMap(s.numLiteralBlockTypes << 6, s.contextMap, s);
  s.trivialLiteralContext = 1;
  for (let j = 0; j < s.numLiteralBlockTypes << 6; j++) {
    if (s.contextMap[j] !== j >> 6) {
      s.trivialLiteralContext = 0;
      break;
    }
  }
  s.distContextMap = new Int8Array(s.numDistanceBlockTypes << 2);
  const numDistTrees = decodeContextMap(s.numDistanceBlockTypes << 2, s.distContextMap, s);
  s.literalTreeGroup = decodeHuffmanTreeGroup(256, 256, numLiteralTrees, s);
  s.commandTreeGroup = decodeHuffmanTreeGroup(704, 704, s.numCommandBlockTypes, s);
  let distanceAlphabetSizeMax = calculateDistanceAlphabetSize(s.distancePostfixBits, s.numDirectDistanceCodes, 24);
  let distanceAlphabetSizeLimit = distanceAlphabetSizeMax;
  if (s.isLargeWindow === 1) {
    distanceAlphabetSizeMax = calculateDistanceAlphabetSize(s.distancePostfixBits, s.numDirectDistanceCodes, 62);
    distanceAlphabetSizeLimit = calculateDistanceAlphabetLimit(2147483644, s.distancePostfixBits, s.numDirectDistanceCodes);
  }
  s.distanceTreeGroup = decodeHuffmanTreeGroup(distanceAlphabetSizeMax, distanceAlphabetSizeLimit, numDistTrees, s);
  calculateDistanceLut(s, distanceAlphabetSizeLimit);
  s.contextMapSlice = 0;
  s.distContextMapSlice = 0;
  s.contextLookupOffset1 = s.contextModes[0] * 512;
  s.contextLookupOffset2 = s.contextLookupOffset1 + 256;
  s.literalTreeIdx = 0;
  s.commandTreeIdx = 0;
  s.rings[4] = 1;
  s.rings[5] = 0;
  s.rings[6] = 1;
  s.rings[7] = 0;
  s.rings[8] = 1;
  s.rings[9] = 0;
}
function copyUncompressedData(s) {
  const ringBuffer = s.ringBuffer;
  if (s.metaBlockLength <= 0) {
    reload(s);
    s.runningState = 2;
    return;
  }
  const chunkLength = Math.min(s.ringBufferSize - s.pos, s.metaBlockLength);
  copyRawBytes(s, ringBuffer, s.pos, chunkLength);
  s.metaBlockLength -= chunkLength;
  s.pos += chunkLength;
  if (s.pos === s.ringBufferSize) {
    s.nextRunningState = 6;
    s.runningState = 12;
    return;
  }
  reload(s);
  s.runningState = 2;
}
function writeRingBuffer(s) {
  const toWrite = Math.min(s.outputLength - s.outputUsed, s.ringBufferBytesReady - s.ringBufferBytesWritten);
  if (toWrite !== 0) {
    s.output.set(s.ringBuffer.subarray(s.ringBufferBytesWritten, s.ringBufferBytesWritten + toWrite), s.outputOffset + s.outputUsed);
    s.outputUsed += toWrite;
    s.ringBufferBytesWritten += toWrite;
  }
  if (s.outputUsed < s.outputLength) {
    return 1;
  } else {
    return 0;
  }
}
function decodeHuffmanTreeGroup(alphabetSizeMax, alphabetSizeLimit, n, s) {
  const maxTableSize = MAX_HUFFMAN_TABLE_SIZE[alphabetSizeLimit + 31 >> 5];
  const group = new Int32Array(n + n * maxTableSize);
  let next = n;
  for (let i = 0; i < n; ++i) {
    group[i] = next;
    next += readHuffmanCode(alphabetSizeMax, alphabetSizeLimit, group, i, s);
  }
  return group;
}
function calculateFence(s) {
  let result = s.ringBufferSize;
  if (s.isEager !== 0) {
    result = Math.min(result, s.ringBufferBytesWritten + s.outputLength - s.outputUsed);
  }
  return result;
}
function doUseDictionary(s, fence) {
  if (s.distance > 2147483644) {
    throw new Error("Invalid backward reference");
  }
  const address = s.distance - s.maxDistance - 1 - s.cdTotalSize;
  if (address < 0) {
    initializeCompoundDictionaryCopy(s, -address - 1, s.copyLength);
    s.runningState = 14;
  } else {
    const dictionaryData = data;
    const wordLength = s.copyLength;
    if (wordLength > 31) {
      throw new Error("Invalid backward reference");
    }
    const shift = sizeBits[wordLength];
    if (shift === 0) {
      throw new Error("Invalid backward reference");
    }
    let offset = offsets[wordLength];
    const mask = (1 << shift) - 1;
    const wordIdx = address & mask;
    const transformIdx = address >>> shift;
    offset += wordIdx * wordLength;
    const transforms = RFC_TRANSFORMS;
    if (transformIdx >= transforms.numTransforms) {
      throw new Error("Invalid backward reference");
    }
    const len = transformDictionaryWord(s.ringBuffer, s.pos, dictionaryData, offset, wordLength, transforms, transformIdx);
    s.pos += len;
    s.metaBlockLength -= len;
    if (s.pos >= fence) {
      s.nextRunningState = 4;
      s.runningState = 12;
      return;
    }
    s.runningState = 4;
  }
}
function initializeCompoundDictionary(s) {
  s.cdBlockMap = new Int8Array(256);
  let blockBits = 8;
  while (s.cdTotalSize - 1 >>> blockBits !== 0) {
    blockBits++;
  }
  blockBits -= 8;
  s.cdBlockBits = blockBits;
  let cursor = 0;
  let index = 0;
  while (cursor < s.cdTotalSize) {
    while (s.cdChunkOffsets[index + 1] < cursor) {
      index++;
    }
    s.cdBlockMap[cursor >>> blockBits] = index;
    cursor += 1 << blockBits;
  }
}
function initializeCompoundDictionaryCopy(s, address, length) {
  if (s.cdBlockBits === -1) {
    initializeCompoundDictionary(s);
  }
  let index = s.cdBlockMap[address >>> s.cdBlockBits];
  while (address >= s.cdChunkOffsets[index + 1]) {
    index++;
  }
  if (s.cdTotalSize > address + length) {
    throw new Error("Invalid backward reference");
  }
  s.distRbIdx = s.distRbIdx + 1 & 3;
  s.rings[s.distRbIdx] = s.distance;
  s.metaBlockLength -= length;
  s.cdBrIndex = index;
  s.cdBrOffset = address - s.cdChunkOffsets[index];
  s.cdBrLength = length;
  s.cdBrCopied = 0;
}
function copyFromCompoundDictionary(s, fence) {
  let pos = s.pos;
  const origPos = pos;
  while (s.cdBrLength !== s.cdBrCopied) {
    const space = fence - pos;
    const chunkLength = s.cdChunkOffsets[s.cdBrIndex + 1] - s.cdChunkOffsets[s.cdBrIndex];
    const remChunkLength = chunkLength - s.cdBrOffset;
    let length = s.cdBrLength - s.cdBrCopied;
    if (length > remChunkLength) {
      length = remChunkLength;
    }
    if (length > space) {
      length = space;
    }
    s.ringBuffer.set(s.cdChunks[s.cdBrIndex].slice(s.cdBrOffset, s.cdBrOffset + length), pos);
    pos += length;
    s.cdBrOffset += length;
    s.cdBrCopied += length;
    if (length === remChunkLength) {
      s.cdBrIndex++;
      s.cdBrOffset = 0;
    }
    if (pos >= fence) {
      break;
    }
  }
  return pos - origPos;
}
function decompress(s) {
  if (s.runningState === 0) {
    throw new Error("Can't decompress until initialized");
  }
  if (s.runningState === 11) {
    throw new Error("Can't decompress after close");
  }
  if (s.runningState === 1) {
    const windowBits = decodeWindowBits(s);
    if (windowBits === -1) {
      throw new Error("Invalid 'windowBits' code");
    }
    s.maxRingBufferSize = 1 << windowBits;
    s.maxBackwardDistance = s.maxRingBufferSize - 16;
    s.runningState = 2;
  }
  let fence = calculateFence(s);
  let ringBufferMask = s.ringBufferSize - 1;
  let ringBuffer = s.ringBuffer;
  while (s.runningState !== 10) {
    switch (s.runningState) {
      case 2:
        if (s.metaBlockLength < 0) {
          throw new Error("Invalid metablock length");
        }
        readNextMetablockHeader(s);
        fence = calculateFence(s);
        ringBufferMask = s.ringBufferSize - 1;
        ringBuffer = s.ringBuffer;
        continue;
      // Fallthrough case in switch is intentional.
      // tslint:disable-next-line:ban-ts-suppressions
      // @ts-ignore error TS7029: Fallthrough case in switch.
      case 3:
        readMetablockHuffmanCodesAndContextMaps(s);
        s.runningState = 4;
      // Fallthrough case in switch is intentional.
      // tslint:disable-next-line:ban-ts-suppressions
      // @ts-ignore error TS7029: Fallthrough case in switch.
      case 4:
        if (s.metaBlockLength <= 0) {
          s.runningState = 2;
          continue;
        }
        if (s.halfOffset > 2030) {
          doReadMoreInput(s);
        }
        if (s.commandBlockLength === 0) {
          decodeCommandBlockSwitch(s);
        }
        s.commandBlockLength--;
        if (s.bitOffset >= 16) {
          s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
          s.bitOffset -= 16;
        }
        const cmdCode = readSymbol(s.commandTreeGroup, s.commandTreeIdx, s) << 2;
        const insertAndCopyExtraBits = CMD_LOOKUP[cmdCode];
        const insertLengthOffset = CMD_LOOKUP[cmdCode + 1];
        const copyLengthOffset = CMD_LOOKUP[cmdCode + 2];
        s.distanceCode = CMD_LOOKUP[cmdCode + 3];
        if (s.bitOffset >= 16) {
          s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
          s.bitOffset -= 16;
        }
        const insertLengthExtraBits = insertAndCopyExtraBits & 255;
        s.insertLength = insertLengthOffset + (insertLengthExtraBits <= 16 ? readFewBits(s, insertLengthExtraBits) : readManyBits(s, insertLengthExtraBits));
        if (s.bitOffset >= 16) {
          s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
          s.bitOffset -= 16;
        }
        const copyLengthExtraBits = insertAndCopyExtraBits >> 8;
        s.copyLength = copyLengthOffset + (copyLengthExtraBits <= 16 ? readFewBits(s, copyLengthExtraBits) : readManyBits(s, copyLengthExtraBits));
        s.j = 0;
        s.runningState = 7;
      // Fallthrough case in switch is intentional.
      // tslint:disable-next-line:ban-ts-suppressions
      // @ts-ignore error TS7029: Fallthrough case in switch.
      case 7:
        if (s.trivialLiteralContext !== 0) {
          while (s.j < s.insertLength) {
            if (s.halfOffset > 2030) {
              doReadMoreInput(s);
            }
            if (s.literalBlockLength === 0) {
              decodeLiteralBlockSwitch(s);
            }
            s.literalBlockLength--;
            if (s.bitOffset >= 16) {
              s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
              s.bitOffset -= 16;
            }
            ringBuffer[s.pos] = readSymbol(s.literalTreeGroup, s.literalTreeIdx, s);
            s.pos++;
            s.j++;
            if (s.pos >= fence) {
              s.nextRunningState = 7;
              s.runningState = 12;
              break;
            }
          }
        } else {
          let prevByte1 = ringBuffer[s.pos - 1 & ringBufferMask] & 255;
          let prevByte2 = ringBuffer[s.pos - 2 & ringBufferMask] & 255;
          while (s.j < s.insertLength) {
            if (s.halfOffset > 2030) {
              doReadMoreInput(s);
            }
            if (s.literalBlockLength === 0) {
              decodeLiteralBlockSwitch(s);
            }
            const literalContext = LOOKUP[s.contextLookupOffset1 + prevByte1] | LOOKUP[s.contextLookupOffset2 + prevByte2];
            const literalTreeIdx = s.contextMap[s.contextMapSlice + literalContext] & 255;
            s.literalBlockLength--;
            prevByte2 = prevByte1;
            if (s.bitOffset >= 16) {
              s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
              s.bitOffset -= 16;
            }
            prevByte1 = readSymbol(s.literalTreeGroup, literalTreeIdx, s);
            ringBuffer[s.pos] = prevByte1;
            s.pos++;
            s.j++;
            if (s.pos >= fence) {
              s.nextRunningState = 7;
              s.runningState = 12;
              break;
            }
          }
        }
        if (s.runningState !== 7) {
          continue;
        }
        s.metaBlockLength -= s.insertLength;
        if (s.metaBlockLength <= 0) {
          s.runningState = 4;
          continue;
        }
        let distanceCode = s.distanceCode;
        if (distanceCode < 0) {
          s.distance = s.rings[s.distRbIdx];
        } else {
          if (s.halfOffset > 2030) {
            doReadMoreInput(s);
          }
          if (s.distanceBlockLength === 0) {
            decodeDistanceBlockSwitch(s);
          }
          s.distanceBlockLength--;
          if (s.bitOffset >= 16) {
            s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
            s.bitOffset -= 16;
          }
          const distTreeIdx = s.distContextMap[s.distContextMapSlice + distanceCode] & 255;
          distanceCode = readSymbol(s.distanceTreeGroup, distTreeIdx, s);
          if (distanceCode < 16) {
            const index = s.distRbIdx + DISTANCE_SHORT_CODE_INDEX_OFFSET[distanceCode] & 3;
            s.distance = s.rings[index] + DISTANCE_SHORT_CODE_VALUE_OFFSET[distanceCode];
            if (s.distance < 0) {
              throw new Error("Negative distance");
            }
          } else {
            const extraBits = s.distExtraBits[distanceCode];
            let bits;
            if (s.bitOffset + extraBits <= 32) {
              bits = readFewBits(s, extraBits);
            } else {
              if (s.bitOffset >= 16) {
                s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
                s.bitOffset -= 16;
              }
              bits = extraBits <= 16 ? readFewBits(s, extraBits) : readManyBits(s, extraBits);
            }
            s.distance = s.distOffset[distanceCode] + (bits << s.distancePostfixBits);
          }
        }
        if (s.maxDistance !== s.maxBackwardDistance && s.pos < s.maxBackwardDistance) {
          s.maxDistance = s.pos;
        } else {
          s.maxDistance = s.maxBackwardDistance;
        }
        if (s.distance > s.maxDistance) {
          s.runningState = 9;
          continue;
        }
        if (distanceCode > 0) {
          s.distRbIdx = s.distRbIdx + 1 & 3;
          s.rings[s.distRbIdx] = s.distance;
        }
        if (s.copyLength > s.metaBlockLength) {
          throw new Error("Invalid backward reference");
        }
        s.j = 0;
        s.runningState = 8;
      case 8:
        let src = s.pos - s.distance & ringBufferMask;
        let dst = s.pos;
        const copyLength = s.copyLength - s.j;
        const srcEnd = src + copyLength;
        const dstEnd = dst + copyLength;
        if (srcEnd < ringBufferMask && dstEnd < ringBufferMask) {
          if (copyLength < 12 || srcEnd > dst && dstEnd > src) {
            for (let k = 0; k < copyLength; k += 4) {
              ringBuffer[dst++] = ringBuffer[src++];
              ringBuffer[dst++] = ringBuffer[src++];
              ringBuffer[dst++] = ringBuffer[src++];
              ringBuffer[dst++] = ringBuffer[src++];
            }
          } else {
            ringBuffer.copyWithin(dst, src, srcEnd);
          }
          s.j += copyLength;
          s.metaBlockLength -= copyLength;
          s.pos += copyLength;
        } else {
          for (; s.j < s.copyLength; ) {
            ringBuffer[s.pos] = ringBuffer[s.pos - s.distance & ringBufferMask];
            s.metaBlockLength--;
            s.pos++;
            s.j++;
            if (s.pos >= fence) {
              s.nextRunningState = 8;
              s.runningState = 12;
              break;
            }
          }
        }
        if (s.runningState === 8) {
          s.runningState = 4;
        }
        continue;
      case 9:
        doUseDictionary(s, fence);
        continue;
      case 14:
        s.pos += copyFromCompoundDictionary(s, fence);
        if (s.pos >= fence) {
          s.nextRunningState = 14;
          s.runningState = 12;
          return;
        }
        s.runningState = 4;
        continue;
      case 5:
        while (s.metaBlockLength > 0) {
          if (s.halfOffset > 2030) {
            doReadMoreInput(s);
          }
          if (s.bitOffset >= 16) {
            s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
            s.bitOffset -= 16;
          }
          readFewBits(s, 8);
          s.metaBlockLength--;
        }
        s.runningState = 2;
        continue;
      case 6:
        copyUncompressedData(s);
        continue;
      // Fallthrough case in switch is intentional.
      // tslint:disable-next-line:ban-ts-suppressions
      // @ts-ignore error TS7029: Fallthrough case in switch.
      case 12:
        s.ringBufferBytesReady = Math.min(s.pos, s.ringBufferSize);
        s.runningState = 13;
      case 13:
        if (writeRingBuffer(s) === 0) {
          return;
        }
        if (s.pos >= s.maxBackwardDistance) {
          s.maxDistance = s.maxBackwardDistance;
        }
        if (s.pos >= s.ringBufferSize) {
          if (s.pos > s.ringBufferSize) {
            ringBuffer.copyWithin(0, s.ringBufferSize, s.pos);
          }
          s.pos &= ringBufferMask;
          s.ringBufferBytesWritten = 0;
        }
        s.runningState = s.nextRunningState;
        continue;
      default:
        throw new Error("Unexpected state " + valueOf(s.runningState));
    }
  }
  if (s.runningState === 10) {
    if (s.metaBlockLength < 0) {
      throw new Error("Invalid metablock length");
    }
    jumpToByteBoundary(s);
    checkHealth(s, 1);
  }
}
var Transforms = class {
  numTransforms = 0;
  triplets = new Int32Array(0);
  prefixSuffixStorage = new Int8Array(0);
  prefixSuffixHeads = new Int32Array(0);
  params = new Int16Array(0);
  constructor(numTransforms, prefixSuffixLen, prefixSuffixCount) {
    this.numTransforms = numTransforms;
    this.triplets = new Int32Array(numTransforms * 3);
    this.params = new Int16Array(numTransforms);
    this.prefixSuffixStorage = new Int8Array(prefixSuffixLen);
    this.prefixSuffixHeads = new Int32Array(prefixSuffixCount + 1);
  }
};
var RFC_TRANSFORMS = new Transforms(121, 167, 50);
function unpackTransforms(prefixSuffix, prefixSuffixHeads, transforms, prefixSuffixSrc, transformsSrc) {
  const n = prefixSuffixSrc.length;
  let index = 1;
  let j = 0;
  for (let i = 0; i < n; ++i) {
    const c = prefixSuffixSrc.charCodeAt(i);
    if (c === 35) {
      prefixSuffixHeads[index++] = j;
    } else {
      prefixSuffix[j++] = c;
    }
  }
  for (let i = 0; i < 363; ++i) {
    transforms[i] = transformsSrc.charCodeAt(i) - 32;
  }
}
{
  unpackTransforms(RFC_TRANSFORMS.prefixSuffixStorage, RFC_TRANSFORMS.prefixSuffixHeads, RFC_TRANSFORMS.triplets, `# #s #, #e #.# the #.com/#\xC2\xA0# of # and # in # to #"#">#
#]# for # a # that #. # with #'# from # by #. The # on # as # is #ing #
	#:#ed #(# at #ly #="# of the #. This #,# not #er #al #='#ful #ive #less #est #ize #ous #`, `     !! ! ,  *!  &!  " !  ) *   * -  ! # !  #!*!  +  ,$ !  -  %  .  / #   0  1 .  "   2  3!*   4%  ! # /   5  6  7  8 0  1 &   $   9 +   :  ;  < '  !=  >  ?! 4  @ 4  2  &   A *# (   B  C& ) %  ) !*# *-% A +! *.  D! %'  & E *6  F  G% ! *A *%  H! D  I!+!  J!+   K +- *4! A  L!*4  M  N +6  O!*% +.! K *G  P +%(  ! G *D +D  Q +# *K!*G!+D!+# +G +A +4!+% +K!+4!*D!+K!*K`);
}
function transformDictionaryWord(dst, dstOffset, src, srcOffset, len, transforms, transformIndex) {
  let offset = dstOffset;
  const triplets = transforms.triplets;
  const prefixSuffixStorage = transforms.prefixSuffixStorage;
  const prefixSuffixHeads = transforms.prefixSuffixHeads;
  const transformOffset = 3 * transformIndex;
  const prefixIdx = triplets[transformOffset];
  const transformType = triplets[transformOffset + 1];
  const suffixIdx = triplets[transformOffset + 2];
  let prefix = prefixSuffixHeads[prefixIdx];
  const prefixEnd = prefixSuffixHeads[prefixIdx + 1];
  let suffix = prefixSuffixHeads[suffixIdx];
  const suffixEnd = prefixSuffixHeads[suffixIdx + 1];
  let omitFirst = transformType - 11;
  let omitLast = transformType;
  if (omitFirst < 1 || omitFirst > 9) {
    omitFirst = 0;
  }
  if (omitLast < 1 || omitLast > 9) {
    omitLast = 0;
  }
  while (prefix !== prefixEnd) {
    dst[offset++] = prefixSuffixStorage[prefix++];
  }
  if (omitFirst > len) {
    omitFirst = len;
  }
  srcOffset += omitFirst;
  len -= omitFirst;
  len -= omitLast;
  let i = len;
  while (i > 0) {
    dst[offset++] = src[srcOffset++];
    i--;
  }
  if (transformType === 10 || transformType === 11) {
    let uppercaseOffset = offset - len;
    if (transformType === 10) {
      len = 1;
    }
    while (len > 0) {
      const c0 = dst[uppercaseOffset] & 255;
      if (c0 < 192) {
        if (c0 >= 97 && c0 <= 122) {
          dst[uppercaseOffset] ^= 32;
        }
        uppercaseOffset += 1;
        len -= 1;
      } else if (c0 < 224) {
        dst[uppercaseOffset + 1] ^= 32;
        uppercaseOffset += 2;
        len -= 2;
      } else {
        dst[uppercaseOffset + 2] ^= 5;
        uppercaseOffset += 3;
        len -= 3;
      }
    }
  } else if (transformType === 21 || transformType === 22) {
    let shiftOffset = offset - len;
    const param = transforms.params[transformIndex];
    let scalar = (param & 32767) + (16777216 - (param & 32768));
    while (len > 0) {
      let step = 1;
      const c0 = dst[shiftOffset] & 255;
      if (c0 < 128) {
        scalar += c0;
        dst[shiftOffset] = scalar & 127;
      } else if (c0 < 192) {
      } else if (c0 < 224) {
        if (len >= 2) {
          const c1 = dst[shiftOffset + 1];
          scalar += c1 & 63 | (c0 & 31) << 6;
          dst[shiftOffset] = 192 | scalar >> 6 & 31;
          dst[shiftOffset + 1] = c1 & 192 | scalar & 63;
          step = 2;
        } else {
          step = len;
        }
      } else if (c0 < 240) {
        if (len >= 3) {
          const c1 = dst[shiftOffset + 1];
          const c2 = dst[shiftOffset + 2];
          scalar += c2 & 63 | (c1 & 63) << 6 | (c0 & 15) << 12;
          dst[shiftOffset] = 224 | scalar >> 12 & 15;
          dst[shiftOffset + 1] = c1 & 192 | scalar >> 6 & 63;
          dst[shiftOffset + 2] = c2 & 192 | scalar & 63;
          step = 3;
        } else {
          step = len;
        }
      } else if (c0 < 248) {
        if (len >= 4) {
          const c1 = dst[shiftOffset + 1];
          const c2 = dst[shiftOffset + 2];
          const c3 = dst[shiftOffset + 3];
          scalar += c3 & 63 | (c2 & 63) << 6 | (c1 & 63) << 12 | (c0 & 7) << 18;
          dst[shiftOffset] = 240 | scalar >> 18 & 7;
          dst[shiftOffset + 1] = c1 & 192 | scalar >> 12 & 63;
          dst[shiftOffset + 2] = c2 & 192 | scalar >> 6 & 63;
          dst[shiftOffset + 3] = c3 & 192 | scalar & 63;
          step = 4;
        } else {
          step = len;
        }
      }
      shiftOffset += step;
      len -= step;
      if (transformType === 21) {
        len = 0;
      }
    }
  }
  while (suffix !== suffixEnd) {
    dst[offset++] = prefixSuffixStorage[suffix++];
  }
  return offset - dstOffset;
}
function getNextKey(key, len) {
  let step = 1 << len - 1;
  while ((key & step) !== 0) {
    step >>= 1;
  }
  return (key & step - 1) + step;
}
function replicateValue(table, offset, step, end, item) {
  do {
    end -= step;
    table[offset + end] = item;
  } while (end > 0);
}
function nextTableBitSize(count, len, rootBits) {
  let left = 1 << len - rootBits;
  while (len < 15) {
    left -= count[len];
    if (left <= 0) {
      break;
    }
    len++;
    left <<= 1;
  }
  return len - rootBits;
}
function buildHuffmanTable(tableGroup, tableIdx, rootBits, codeLengths, codeLengthsSize) {
  const tableOffset = tableGroup[tableIdx];
  let key;
  const sorted = new Int32Array(codeLengthsSize);
  const count = new Int32Array(16);
  const offset = new Int32Array(16);
  let symbol;
  for (symbol = 0; symbol < codeLengthsSize; symbol++) {
    count[codeLengths[symbol]]++;
  }
  offset[1] = 0;
  for (let len = 1; len < 15; len++) {
    offset[len + 1] = offset[len] + count[len];
  }
  for (symbol = 0; symbol < codeLengthsSize; symbol++) {
    if (codeLengths[symbol] !== 0) {
      sorted[offset[codeLengths[symbol]]++] = symbol;
    }
  }
  let tableBits = rootBits;
  let tableSize = 1 << tableBits;
  let totalSize = tableSize;
  if (offset[15] === 1) {
    for (key = 0; key < totalSize; key++) {
      tableGroup[tableOffset + key] = sorted[0];
    }
    return totalSize;
  }
  key = 0;
  symbol = 0;
  for (let len = 1, step = 2; len <= rootBits; len++, step <<= 1) {
    for (; count[len] > 0; count[len]--) {
      replicateValue(tableGroup, tableOffset + key, step, tableSize, len << 16 | sorted[symbol++]);
      key = getNextKey(key, len);
    }
  }
  const mask = totalSize - 1;
  let low = -1;
  let currentOffset = tableOffset;
  for (let len = rootBits + 1, step = 2; len <= 15; len++, step <<= 1) {
    for (; count[len] > 0; count[len]--) {
      if ((key & mask) !== low) {
        currentOffset += tableSize;
        tableBits = nextTableBitSize(count, len, rootBits);
        tableSize = 1 << tableBits;
        totalSize += tableSize;
        low = key & mask;
        tableGroup[tableOffset + low] = tableBits + rootBits << 16 | currentOffset - tableOffset - low;
      }
      replicateValue(tableGroup, currentOffset + (key >> rootBits), step, tableSize, len - rootBits << 16 | sorted[symbol++]);
      key = getNextKey(key, len);
    }
  }
  return totalSize;
}
function doReadMoreInput(s) {
  if (s.endOfStreamReached !== 0) {
    if (halfAvailable(s) >= -2) {
      return;
    }
    throw new Error("No more input");
  }
  const readOffset = s.halfOffset << 1;
  let bytesInBuffer = 4096 - readOffset;
  s.byteBuffer.copyWithin(0, readOffset, 4096);
  s.halfOffset = 0;
  while (bytesInBuffer < 4096) {
    const spaceLeft = 4096 - bytesInBuffer;
    const len = readInput(s, s.byteBuffer, bytesInBuffer, spaceLeft);
    if (len <= 0) {
      s.endOfStreamReached = 1;
      s.tailBytes = bytesInBuffer;
      bytesInBuffer += 1;
      break;
    }
    bytesInBuffer += len;
  }
  bytesToNibbles(s, bytesInBuffer);
}
function checkHealth(s, endOfStream) {
  if (s.endOfStreamReached === 0) {
    return;
  }
  const byteOffset = (s.halfOffset << 1) + (s.bitOffset + 7 >> 3) - 4;
  if (byteOffset > s.tailBytes) {
    throw new Error("Read after end");
  }
  if (endOfStream !== 0 && byteOffset !== s.tailBytes) {
    throw new Error("Unused bytes after end");
  }
}
function readFewBits(s, n) {
  const val = s.accumulator32 >>> s.bitOffset & (1 << n) - 1;
  s.bitOffset += n;
  return val;
}
function readManyBits(s, n) {
  const low = readFewBits(s, 16);
  s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
  s.bitOffset -= 16;
  return low | readFewBits(s, n - 16) << 16;
}
function initBitReader(s) {
  s.byteBuffer = new Int8Array(4160);
  s.accumulator32 = 0;
  s.shortBuffer = new Int16Array(2080);
  s.bitOffset = 32;
  s.halfOffset = 2048;
  s.endOfStreamReached = 0;
  prepare(s);
}
function prepare(s) {
  if (s.halfOffset > 2030) {
    doReadMoreInput(s);
  }
  checkHealth(s, 0);
  s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
  s.bitOffset -= 16;
  s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
  s.bitOffset -= 16;
}
function reload(s) {
  if (s.bitOffset === 32) {
    prepare(s);
  }
}
function jumpToByteBoundary(s) {
  const padding = 32 - s.bitOffset & 7;
  if (padding !== 0) {
    const paddingBits = readFewBits(s, padding);
    if (paddingBits !== 0) {
      throw new Error("Corrupted padding bits");
    }
  }
}
function halfAvailable(s) {
  let limit = 2048;
  if (s.endOfStreamReached !== 0) {
    limit = s.tailBytes + 1 >> 1;
  }
  return limit - s.halfOffset;
}
function copyRawBytes(s, data2, offset, length) {
  if ((s.bitOffset & 7) !== 0) {
    throw new Error("Unaligned copyBytes");
  }
  while (s.bitOffset !== 32 && length !== 0) {
    data2[offset++] = s.accumulator32 >>> s.bitOffset;
    s.bitOffset += 8;
    length--;
  }
  if (length === 0) {
    return;
  }
  const copyNibbles = Math.min(halfAvailable(s), length >> 1);
  if (copyNibbles > 0) {
    const readOffset = s.halfOffset << 1;
    const delta = copyNibbles << 1;
    data2.set(s.byteBuffer.subarray(readOffset, readOffset + delta), offset);
    offset += delta;
    length -= delta;
    s.halfOffset += copyNibbles;
  }
  if (length === 0) {
    return;
  }
  if (halfAvailable(s) > 0) {
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    while (length !== 0) {
      data2[offset++] = s.accumulator32 >>> s.bitOffset;
      s.bitOffset += 8;
      length--;
    }
    checkHealth(s, 0);
    return;
  }
  while (length > 0) {
    const len = readInput(s, data2, offset, length);
    if (len <= 0) {
      throw new Error("Unexpected end of input");
    }
    offset += len;
    length -= len;
  }
}
function bytesToNibbles(s, byteLen) {
  const byteBuffer = s.byteBuffer;
  const halfLen = byteLen >> 1;
  const shortBuffer = s.shortBuffer;
  for (let i = 0; i < halfLen; ++i) {
    shortBuffer[i] = byteBuffer[i * 2] & 255 | (byteBuffer[i * 2 + 1] & 255) << 8;
  }
}
var LOOKUP = new Int32Array(2048);
function unpackLookupTable(lookup, map2, rle) {
  for (let i = 0; i < 256; ++i) {
    lookup[i] = i & 63;
    lookup[512 + i] = i >> 2;
    lookup[1792 + i] = 2 + (i >> 6);
  }
  for (let i = 0; i < 128; ++i) {
    lookup[1024 + i] = 4 * (map2.charCodeAt(i) - 32);
  }
  for (let i = 0; i < 64; ++i) {
    lookup[1152 + i] = i & 1;
    lookup[1216 + i] = 2 + (i & 1);
  }
  let offset = 1280;
  for (let k = 0; k < 19; ++k) {
    const value = k & 3;
    const rep = rle.charCodeAt(k) - 32;
    for (let i = 0; i < rep; ++i) {
      lookup[offset++] = value;
    }
  }
  for (let i = 0; i < 16; ++i) {
    lookup[1792 + i] = 1;
    lookup[2032 + i] = 6;
  }
  lookup[1792] = 0;
  lookup[2047] = 7;
  for (let i = 0; i < 256; ++i) {
    lookup[1536 + i] = lookup[1792 + i] << 3;
  }
}
{
  unpackLookupTable(LOOKUP, `         !!  !                  "#$##%#$&'##(#)#++++++++++((&*'##,---,---,-----,-----,-----&#'###.///.///./////./////./////&#'# `, "A/*  ':  & : $  \x81 @");
}
var State = class {
  // TS 5.7+ made `Int8Array` etc. generic over `ArrayBufferLike`. The
  // default narrowed to `Int8Array<ArrayBuffer>`; assigning the wider
  // result of `decodeHuffmanTreeGroup` / `unpackDictionaryData` (which
  // produce `<ArrayBufferLike>`) then fails. Widening these fields keeps
  // the original behaviour and unblocks fresh installs on TS 5.7+.
  ringBuffer = new Int8Array(0);
  contextModes = new Int8Array(0);
  contextMap = new Int8Array(0);
  distContextMap = new Int8Array(0);
  distExtraBits = new Int8Array(0);
  output = new Int8Array(0);
  byteBuffer = new Int8Array(0);
  shortBuffer = new Int16Array(0);
  intBuffer = new Int32Array(0);
  rings = new Int32Array(0);
  blockTrees = new Int32Array(0);
  literalTreeGroup = new Int32Array(0);
  commandTreeGroup = new Int32Array(0);
  distanceTreeGroup = new Int32Array(0);
  distOffset = new Int32Array(0);
  accumulator64 = 0;
  runningState = 0;
  nextRunningState = 0;
  accumulator32 = 0;
  bitOffset = 0;
  halfOffset = 0;
  tailBytes = 0;
  endOfStreamReached = 0;
  metaBlockLength = 0;
  inputEnd = 0;
  isUncompressed = 0;
  isMetadata = 0;
  literalBlockLength = 0;
  numLiteralBlockTypes = 0;
  commandBlockLength = 0;
  numCommandBlockTypes = 0;
  distanceBlockLength = 0;
  numDistanceBlockTypes = 0;
  pos = 0;
  maxDistance = 0;
  distRbIdx = 0;
  trivialLiteralContext = 0;
  literalTreeIdx = 0;
  commandTreeIdx = 0;
  j = 0;
  insertLength = 0;
  contextMapSlice = 0;
  distContextMapSlice = 0;
  contextLookupOffset1 = 0;
  contextLookupOffset2 = 0;
  distanceCode = 0;
  numDirectDistanceCodes = 0;
  distancePostfixBits = 0;
  distance = 0;
  copyLength = 0;
  maxBackwardDistance = 0;
  maxRingBufferSize = 0;
  ringBufferSize = 0;
  expectedTotalSize = 0;
  outputOffset = 0;
  outputLength = 0;
  outputUsed = 0;
  ringBufferBytesWritten = 0;
  ringBufferBytesReady = 0;
  isEager = 0;
  isLargeWindow = 0;
  cdNumChunks = 0;
  cdTotalSize = 0;
  cdBrIndex = 0;
  cdBrOffset = 0;
  cdBrLength = 0;
  cdBrCopied = 0;
  cdChunks = new Array(0);
  cdChunkOffsets = new Int32Array(0);
  cdBlockBits = 0;
  cdBlockMap = new Int8Array(0);
  input = null;
  constructor() {
    this.ringBuffer = new Int8Array(0);
    this.rings = new Int32Array(10);
    this.rings[0] = 16;
    this.rings[1] = 15;
    this.rings[2] = 11;
    this.rings[3] = 4;
  }
};
var data = new Int8Array(0);
var offsets = new Int32Array(32);
var sizeBits = new Int32Array(32);
function setData(newData, newSizeBits) {
  if (newSizeBits.length > 31) {
    throw new Error("sizeBits length must be at most " + valueOf(31));
  }
  for (let i = 0; i < 4; ++i) {
    if (newSizeBits[i] !== 0) {
      throw new Error("first " + valueOf(4) + " must be 0");
    }
  }
  const dictionaryOffsets = offsets;
  const dictionarySizeBits = sizeBits;
  dictionarySizeBits.set(newSizeBits.subarray(0, newSizeBits.length), 0);
  let pos = 0;
  const limit = newData.length;
  for (let i = 0; i < newSizeBits.length; ++i) {
    dictionaryOffsets[i] = pos;
    const bits = dictionarySizeBits[i];
    if (bits !== 0) {
      if (bits >= 31) {
        throw new Error("newSizeBits values must be less than 31");
      }
      pos += i << bits;
      if (pos <= 0 || pos > limit) {
        throw new Error("newSizeBits is inconsistent: overflow");
      }
    }
  }
  for (let i = newSizeBits.length; i < 32; ++i) {
    dictionaryOffsets[i] = pos;
  }
  if (pos !== limit) {
    throw new Error("newSizeBits is inconsistent: underflow");
  }
  data = newData;
}
function unpackDictionaryData(dictionary, data0, data1, skipFlip, sizeBits2, sizeBitsData) {
  const dict = toUsAsciiBytes(data0 + data1);
  if (dict.length !== dictionary.length) {
    throw new Error("Corrupted brotli dictionary");
  }
  let offset = 0;
  const n = skipFlip.length;
  for (let i = 0; i < n; i += 2) {
    const skip = skipFlip.charCodeAt(i) - 36;
    const flip = skipFlip.charCodeAt(i + 1) - 36;
    for (let j = 0; j < skip; ++j) {
      dict[offset] ^= 3;
      offset++;
    }
    for (let j = 0; j < flip; ++j) {
      dict[offset] ^= 236;
      offset++;
    }
  }
  for (let i = 0; i < sizeBitsData.length; ++i) {
    sizeBits2[i] = sizeBitsData.charCodeAt(i) - 65;
  }
  dictionary.set(dict);
}
{
  const dictionaryData = new Int8Array(122784);
  const dictionarySizeBits = new Int32Array(25);
  unpackDictionaryData(dictionaryData, 'wjnfgltmojefofewab`h`lgfgbwbpkltlmozpjwf`jwzlsfmivpwojhfeqfftlqhwf{wzfbqlufqalgzolufelqnallhsobzojufojmfkfosklnfpjgfnlqftlqgolmdwkfnujftejmgsbdfgbzpevookfbgwfqnfb`kbqfbeqlnwqvfnbqhbaofvslmkjdkgbwfobmgmftpfufmmf{w`bpfalwkslpwvpfgnbgfkbmgkfqftkbwmbnfOjmhaoldpjyfabpfkfognbhfnbjmvpfq$*#(klogfmgptjwkMftpqfbgtfqfpjdmwbhfkbufdbnfpffm`boosbwktfoosovpnfmvejonsbqwiljmwkjpojpwdllgmffgtbzptfpwilapnjmgboploldlqj`kvpfpobpwwfbnbqnzellghjmdtjoofbpwtbqgafpwejqfSbdfhmltbtbz-smdnlufwkbmolbgdjufpfoemlwfnv`keffgnbmzql`hj`lmlm`follhkjgfgjfgKlnfqvofklpwbib{jmel`ovaobtpofppkboeplnfpv`kylmf233&lmfp`bqfWjnfqb`faovfelvqtffheb`fklsfdbufkbqgolpwtkfmsbqhhfswsbpppkjsqllnKWNOsobmWzsfglmfpbufhffseobdojmhplogejufwllhqbwfwltmivnswkvpgbqh`bqgejofefbqpwbzhjoowkbweboobvwlfufq-`lnwbohpklsulwfgffsnlgfqfpwwvqmalqmabmgefooqlpfvqo+phjmqlof`lnfb`wpbdfpnffwdlog-isdjwfnubqzefowwkfmpfmggqlsUjft`lsz2-3!?,b=pwlsfopfojfpwlvqsb`h-djesbpw`pp<dqbznfbm%dw8qjgfpklwobwfpbjgqlbgubq#effoilkmqj`hslqwebpw$VB.gfbg?,a=sllqajoowzsfV-P-tllgnvpw1s{8JmelqbmhtjgftbmwtbooofbgX3^8sbvotbufpvqf\'+$ tbjwnbppbqnpdlfpdbjmobmdsbjg"..#ol`hvmjwqllwtbohejqntjef{no!plmdwfpw13s{hjmgqltpwlloelmwnbjopbefpwbqnbsp`lqfqbjmeoltabazpsbmpbzp7s{85s{8bqwpellwqfbotjhjkfbwpwfswqjslqd,obhftfbhwlogElqn`bpwebmpabmhufqzqvmpivozwbph2s{8dlbodqftpoltfgdfjg>!pfwp6s{8-ip<73s{je#+pllmpfbwmlmfwvafyfqlpfmwqffgeb`wjmwldjewkbqn2;s{`bnfkjooalogyllnuljgfbpzqjmdejoosfbhjmjw`lpw0s{8ib`hwbdpajwpqloofgjwhmftmfbq?"..dqltIPLMgvwzMbnfpbofzlv#olwpsbjmibyy`logfzfpejpkttt-qjphwbapsqfu23s{qjpf16s{Aovfgjmd033/abooelqgfbqmtjogal{-ebjqob`hufqpsbjqivmfwf`kje+"sj`hfujo\'+! tbqnolqgglfpsvoo/333jgfbgqbtkvdfpslwevmgavqmkqfe`foohfzpwj`hklvqolppevfo21s{pvjwgfboQPP!bdfgdqfzDFW!fbpfbjnpdjqobjgp;s{8mbuzdqjgwjsp :::tbqpobgz`bqp*8#~sks<kfoowbootklnyk9	),	#233kboo-		B4s{8svpk`kbw3s{8`qft),?,kbpk46s{eobwqbqf#%%#wfoo`bnslmwlobjgnjppphjswfmwejmfnbofdfwpsolw733/		`lloeffw-sks?aq=fqj`nlpwdvjgafoogfp`kbjqnbwkbwln,jnd% ;1ov`h`fmw3338wjmzdlmfkwnopfoogqvdEQFFmlgfmj`h<jg>olpfmvooubpwtjmgQPP#tfbqqfozaffmpbnfgvhfmbpb`bsftjpkdvoeW109kjwppolwdbwfhj`haovqwkfz26s{$$*8*8!=npjftjmpajqgplqwafwbpffhW2;9lqgpwqffnboo53s{ebqnlupalzpX3^-$*8!SLPWafbqhjgp*8~~nbqzwfmg+VH*rvbgyk9\n.pjy....sqls$*8ojewW2:9uj`fbmgzgfaw=QPPsllomf`haoltW259gllqfuboW249ofwpebjolqbosloomlub`lopdfmf#lxplewqlnfwjooqlpp?k0=slvqebgfsjmh?wq=njmj*\x7F"+njmfyk9abqpkfbq33*8njoh#..=jqlmeqfggjphtfmwpljosvwp,ip,klozW119JPAMW139bgbnpffp?k1=iplm$/#$`lmwW129#QPPollsbpjbnllm?,s=plvoOJMFelqw`bqwW279?k2=;3s{"..?:s{8W379njhf975Ymj`fjm`kZlqhqj`fyk9\b$**8svqfnbdfsbqbwlmfalmg904Y\\le\\$^*8333/yk9\vwbmhzbqgaltoavpk965YIbub03s{	\x7F~	&@0&907YifeeF[SJ`bpkujpbdloepmltyk9rvfq-`pppj`hnfbwnjm-ajmggfookjqfsj`pqfmw905YKWWS.132elwltloeFMG#{al{967YALGZgj`h8	~	f{jw906Yubqpafbw$~*8gjfw:::8bmmf~~?,Xj^-Obmdhn.^tjqfwlzpbggppfbobof{8	\n~f`klmjmf-lqd336*wlmziftppbmgofdpqlle333*#133tjmfdfbqgldpallwdbqz`vwpwzofwfnswjlm-{no`l`hdbmd\'+$-63s{Sk-Gnjp`bobmolbmgfphnjofqzbmvmj{gjp`*8~	gvpw`ojs*-		43s{.133GUGp4^=?wbsfgfnlj((*tbdffvqlskjolswpklofEBRpbpjm.15WobapsfwpVQO#avoh`llh8~	KFBGX3^*baaqivbm+2:;ofpkwtjm?,j=plmzdvzpev`hsjsf\x7F.	"331*mgltX2^8X^8	Old#pbow	\n\nabmdwqjnabwk*x	33s{	~*8hl9\0effpbg=p9,,#X^8wloosovd+*x	x	#-ip$133sgvboalbw-ISD*8	~rvlw*8		$*8		~1327132613251324132;132:13131312131113101317131613151314131;131:130313021301130013071306130513041320132113221323133:133;133413351336133713301331133213332:::2::;2::42::52::62::72::02::12::22::32:;:2:;;2:;42:;52:;62:;72:;02:;12:;22:;32:4:2:4;2:442:452:462:472:402:412:422:432:5:2:5;2:542:552:562:572:502:512:522:532:6:2:6;2:642:652:662:672:602:612:622:632333231720:73333::::`lnln/Mpfpwffpwbsfqlwlglkb`f`bgbb/]lajfmg/Abbp/Aujgb`bpllwqlelqlplollwqb`vbogjilpjgldqbmwjslwfnbgfafbodlrv/Efpwlmbgbwqfpsl`l`bpbabilwlgbpjmlbdvbsvfpvmlpbmwfgj`fovjpfoobnbzlylmbbnlqsjpllaqb`oj`foolgjlpklqb`bpj<[<\\<Q<\\<R<P=l<\\=l=o=n<\\<Q<Y<S<R<R=n<T<[<Q<R<X<R=n<R<Z<Y<R<Q<T=i<q<\\<Y<Y<]=g<P=g<~=g=m<R<^=g<^<R<q<R<R<]<s<R<W<T<Q<T<L<H<q<Y<p=g=n=g<r<Q<T<P<X<\\<{<\\<x<\\<q=o<r<]=n<Y<t<[<Y<U<Q=o<P<P<N=g=o<Z5m5f4O5j5i4K5i4U5o5h4O5d4]4C5f4K5m5e5k5d5h5i5h5o4K5d5h5k4D4_4K5h4I5j5k5f4O5f5n4C5k5h4G5i4D5k5h5d5h5f4D5h4K5f4D5o4X5f4K5i4O5i5j4F4D5f5h5j4A4D5k5i5i4X5d4Xejqpwujgflojdkwtlqognfgjbtkjwf`olpfaob`hqjdkwpnbooallhpsob`fnvpj`ejfoglqgfqsljmwubovfofufowbaofalbqgklvpfdqlvstlqhpzfbqppwbwfwlgbztbwfqpwbqwpwzofgfbwksltfqsklmfmjdkwfqqlqjmsvwbalvwwfqnpwjwofwllopfufmwol`bowjnfpobqdftlqgpdbnfppklqwpsb`fel`vp`ofbqnlgfoaol`hdvjgfqbgjlpkbqftlnfmbdbjmnlmfzjnbdfmbnfpzlvmdojmfpobwfq`lolqdqffmeqlmw%bns8tbw`kelq`fsqj`fqvofpafdjmbewfqujpjwjppvfbqfbpafoltjmgf{wlwboklvqpobafosqjmwsqfppavjowojmhppsffgpwvgzwqbgfelvmgpfmpfvmgfqpkltmelqnpqbmdfbggfgpwjoonlufgwbhfmbalufeobpkej{fglewfmlwkfqujftp`kf`hofdboqjufqjwfnprvj`hpkbsfkvnbmf{jpwdljmdnlujfwkjqgabpj`sfb`fpwbdftjgwkoldjmjgfbptqlwfsbdfpvpfqpgqjufpwlqfaqfbhplvwkulj`fpjwfpnlmwktkfqfavjogtkj`kfbqwkelqvnwkqffpslqwsbqwz@oj`holtfqojufp`obppobzfqfmwqzpwlqzvpbdfplvmg`lvqwzlvq#ajqwkslsvswzsfpbssozJnbdfafjmdvssfqmlwfpfufqzpkltpnfbmpf{wqbnbw`kwqb`hhmltmfbqozafdbmpvsfqsbsfqmlqwkofbqmdjufmmbnfgfmgfgWfqnpsbqwpDqlvsaqbmgvpjmdtlnbmebopfqfbgzbvgjlwbhfptkjof-`ln,ojufg`bpfpgbjoz`kjogdqfbwivgdfwklpfvmjwpmfufqaqlbg`lbpw`lufqbssofejofp`z`ofp`fmfsobmp`oj`htqjwfrvffmsjf`ffnbjoeqbnflogfqsklwlojnjw`b`kf`jujop`boffmwfqwkfnfwkfqfwlv`kalvmgqlzbobphfgtklofpjm`fpwl`h#mbnfebjwkkfbqwfnswzleefqp`lsfltmfgnjdkwboavnwkjmhaollgbqqbznbilqwqvpw`bmlmvmjlm`lvmwubojgpwlmfPwzofOldjmkbsszl``vqofew9eqfpkrvjwfejonpdqbgfmffgpvqabmejdkwabpjpklufqbvwl8qlvwf-kwnonj{fgejmboZlvq#pojgfwlsj`aqltmbolmfgqbtmpsojwqfb`kQjdkwgbwfpnbq`krvlwfdllgpOjmhpglvawbpzm`wkvnaboolt`kjfezlvwkmlufo23s{8pfqufvmwjokbmgp@kf`hPsb`frvfqzibnfpfrvbowtj`f3/333Pwbqwsbmfoplmdpqlvmgfjdkwpkjewtlqwkslpwpofbgptffhpbuljgwkfpfnjofpsobmfpnbqwboskbsobmwnbqhpqbwfpsobzp`objnpbofpwf{wppwbqptqlmd?,k0=wkjmd-lqd,nvowjkfbqgSltfqpwbmgwlhfmplojg+wkjpaqjmdpkjsppwbeewqjfg`boopevoozeb`wpbdfmwWkjp#,,..=bgnjmfdzswFufmw26s{8Fnbjowqvf!`qlpppsfmwaoldpal{!=mlwfgofbuf`kjmbpjyfpdvfpw?,k7=qlalwkfbuzwqvf/pfufmdqbmg`qjnfpjdmpbtbqfgbm`fskbpf=?"..fm\\VP% 0:8133s{\\mbnfobwjmfmilzbib{-bwjlmpnjwkV-P-#klogpsfwfqjmgjbmbu!=`kbjmp`lqf`lnfpgljmdsqjlqPkbqf2::3pqlnbmojpwpibsbmeboopwqjboltmfqbdqff?,k1=bavpfbofqwlsfqb!.,,T`bqgpkjoopwfbnpSklwlwqvwk`ofbm-sks<pbjmwnfwboolvjpnfbmwsqlleaqjfeqlt!=dfmqfwqv`hollhpUbovfEqbnf-mfw,..=	?wqz#x	ubq#nbhfp`lpwpsobjmbgvowrvfpwwqbjmobalqkfosp`bvpfnbdj`nlwlqwkfjq163s{ofbpwpwfsp@lvmw`lvogdobpppjgfpevmgpklwfobtbqgnlvwknlufpsbqjpdjufpgvw`kwf{bpeqvjwmvoo/\x7F\x7FX^8wls!=	?"..SLPW!l`fbm?aq,=eollqpsfbhgfswk#pjyfabmhp`bw`k`kbqw13s{8bojdmgfboptlvog63s{8vqo>!sbqhpnlvpfNlpw#---?,bnlmdaqbjmalgz#mlmf8abpfg`bqqzgqbewqfefqsbdf\\klnf-nfwfqgfobzgqfbnsqlufiljmw?,wq=gqvdp?"..#bsqjojgfboboofmf{b`welqwk`lgfpoldj`Ujft#pffnpaobmhslqwp#+133pbufg\\ojmhdlbopdqbmwdqffhklnfpqjmdpqbwfg03s{8tklpfsbqpf+*8!#Aol`hojmv{ilmfpsj{fo$*8!=*8je+.ofewgbujgklqpfEl`vpqbjpfal{fpWqb`hfnfmw?,fn=abq!=-pq`>wltfqbow>!`baofkfmqz17s{8pfwvsjwbozpkbqsnjmlqwbpwftbmwpwkjp-qfpfwtkffodjqop,`pp,233&8`ovappwveeajaofulwfp#2333hlqfb~*8	abmgprvfvf>#x~8;3s{8`hjmdx	\n\nbkfbg`ol`hjqjpkojhf#qbwjlpwbwpElqn!zbkll*X3^8Balvwejmgp?,k2=gfavdwbphpVQO#>`foop~*+*821s{8sqjnfwfoopwvqmp3{533-isd!psbjmafb`kwb{fpnj`qlbmdfo..=?,djewppwfuf.ojmhalgz-~*8	\nnlvmw#+2::EBR?,qldfqeqbmh@obpp1;s{8effgp?k2=?p`lwwwfpwp11s{8gqjmh*#\x7F\x7F#oftjppkboo 30:8#elq#olufgtbpwf33s{8ib9npjnlm?elmwqfsoznffwpvmwfq`kfbswjdkwAqbmg*#">#gqfpp`ojspqllnplmhfznlajonbjm-Mbnf#sobwfevmmzwqffp`ln,!2-isdtnlgfsbqbnPWBQWofew#jggfm/#132*8	~	elqn-ujqvp`kbjqwqbmptlqpwSbdfpjwjlmsbw`k?"..	l.`b`ejqnpwlvqp/333#bpjbmj((*xbglaf$*X3^jg>23alwk8nfmv#-1-nj-smd!hfujm`lb`k@kjogaqv`f1-isdVQO*(-isd\x7Fpvjwfpoj`fkbqqz213!#ptffwwq=	mbnf>gjfdlsbdf#ptjpp..=		 eee8!=Old-`ln!wqfbwpkffw*#%%#27s{8poffsmwfmwejofgib9ojg>!`Mbnf!tlqpfpklwp.al{.gfowb	%ow8afbqp97;Y?gbwb.qvqbo?,b=#psfmgabhfqpklsp>#!!8sks!=`wjlm20s{8aqjbmkfoolpjyf>l>&1E#iljmnbzaf?jnd#jnd!=/#eipjnd!#!*X3^NWlsAWzsf!mftozGbmph`yf`kwqbjohmltp?,k6=ebr!=yk.`m23*8	.2!*8wzsf>aovfpwqvozgbujp-ip$8=	?"pwffo#zlv#k1=	elqn#ifpvp233&#nfmv-	\n	tbofpqjphpvnfmwggjmda.ojhwfb`kdje!#ufdbpgbmphffpwjpkrjspvlnjplaqfgfpgffmwqfwlglpsvfgfb/]lpfpw/Mwjfmfkbpwblwqlpsbqwfglmgfmvfulkb`fqelqnbnjpnlnfilqnvmglbrv/Ag/Abpp/_olbzvgbef`kbwlgbpwbmwlnfmlpgbwlplwqbppjwjlnv`klbklqbovdbqnbzlqfpwlpklqbpwfmfqbmwfpelwlpfpwbpsb/Apmvfubpbovgelqlpnfgjlrvjfmnfpfpslgfq`kjofpfq/Muf`fpgf`jqilp/Efpwbqufmwbdqvslkf`klfoolpwfmdlbnjdl`lpbpmjufodfmwfnjpnbbjqfpivojlwfnbpkb`jbebulqivmjlojaqfsvmwlavfmlbvwlqbaqjoavfmbwf{wlnbqylpbafqojpwbovfdl`/_nlfmfqlivfdlsfq/Vkbafqfpwlzmvm`bnvifqubolqevfqbojaqldvpwbjdvboulwlp`bplpdv/Absvfglplnlpbujplvpwfggfafmml`kfavp`bebowbfvqlppfqjfgj`kl`vqpl`obuf`bpbpof/_msobylobqdllaqbpujpwbbslzlivmwlwqbwbujpwl`qfbq`bnslkfnlp`jm`l`bqdlsjplplqgfmkb`fm/Mqfbgjp`lsfgql`fq`bsvfgbsbsfonfmlq/Vwjo`obqlilqdf`boofslmfqwbqgfmbgjfnbq`bpjdvffoobppjdol`l`kfnlwlpnbgqf`obpfqfpwlmj/]lrvfgbsbpbqabm`lkjilpujbifsbaol/Epwfujfmfqfjmlgfibqelmgl`bmbomlqwfofwqb`bvpbwlnbqnbmlpovmfpbvwlpujoobufmglsfpbqwjslpwfmdbnbq`loofubsbgqfvmjglubnlpylmbpbnalpabmgbnbqjbbavplnv`kbpvajqqjlibujujqdqbgl`kj`bboo/Ailufmgj`kbfpwbmwbofppbojqpvfolsfplpejmfpoobnbavp`l/Epwboofdbmfdqlsobybkvnlqsbdbqivmwbglaofjpobpalopbab/]lkbaobov`kb/mqfbgj`fmivdbqmlwbpuboofboo/M`bqdbglolqbabilfpw/Edvpwlnfmwfnbqjlejqnb`lpwlej`kbsobwbkldbqbqwfpofzfpbrvfonvpflabpfpsl`lpnjwbg`jfol`kj`lnjfgldbmbqpbmwlfwbsbgfafpsobzbqfgfppjfwf`lqwf`lqfbgvgbpgfpflujfilgfpfbbdvbp%rvlw8glnbjm`lnnlmpwbwvpfufmwpnbpwfqpzpwfnb`wjlmabmmfqqfnlufp`qloovsgbwfdolabonfgjvnejowfqmvnafq`kbmdfqfpvowsvaoj`p`qffm`kllpfmlqnbowqbufojppvfpplvq`fwbqdfwpsqjmdnlgvofnlajofptjw`ksklwlpalqgfqqfdjlmjwpfoepl`jbob`wjuf`lovnmqf`lqgelooltwjwof=fjwkfqofmdwkebnjozeqjfmgobzlvwbvwklq`qfbwfqfujftpvnnfqpfqufqsobzfgsobzfqf{sbmgsloj`zelqnbwglvaofsljmwppfqjfpsfqplmojujmdgfpjdmnlmwkpelq`fpvmjrvftfjdkwsflsoffmfqdzmbwvqfpfbq`kejdvqfkbujmd`vpwlnleepfwofwwfqtjmgltpvanjwqfmgfqdqlvspvsolbgkfbowknfwklgujgflpp`klloevwvqfpkbgltgfabwfubovfpLaif`wlwkfqpqjdkwpofbdvf`kqlnfpjnsofmlwj`fpkbqfgfmgjmdpfbplmqfslqwlmojmfprvbqfavwwlmjnbdfpfmbaofnlujmdobwfpwtjmwfqEqbm`fsfqjlgpwqlmdqfsfbwOlmglmgfwbjoelqnfggfnbmgpf`vqfsbppfgwlddofsob`fpgfuj`fpwbwj``jwjfppwqfbnzfooltbwwb`hpwqffweojdkwkjggfmjmel!=lsfmfgvpfevouboofz`bvpfpofbgfqpf`qfwpf`lmggbnbdfpslqwpf{`fswqbwjmdpjdmfgwkjmdpfeef`wejfogppwbwfpleej`fujpvbofgjwlqulovnfQfslqwnvpfvnnlujfpsbqfmwb``fppnlpwoznlwkfq!#jg>!nbqhfwdqlvmg`kbm`fpvqufzafelqfpznalonlnfmwpsff`knlwjlmjmpjgfnbwwfq@fmwfqlaif`wf{jpwpnjggofFvqlsfdqltwkofdb`znbmmfqfmlvdk`bqffqbmptfqlqjdjmslqwbo`ojfmwpfof`wqbmgln`olpfgwlsj`p`lnjmdebwkfqlswjlmpjnsozqbjpfgfp`bsf`klpfm`kvq`kgfejmfqfbplm`lqmfqlvwsvwnfnlqzjeqbnfsloj`fnlgfopMvnafqgvqjmdleefqppwzofphjoofgojpwfg`boofgpjoufqnbqdjmgfofwfafwwfqaqltpfojnjwpDolabopjmdoftjgdfw`fmwfqavgdfwmltqbs`qfgjw`objnpfmdjmfpbefwz`klj`fpsjqjw.pwzofpsqfbgnbhjmdmffgfgqvppjbsofbpff{wfmwP`qjswaqlhfmbooltp`kbqdfgjujgfeb`wlqnfnafq.abpfgwkflqz`lmejdbqlvmgtlqhfgkfosfg@kvq`kjnsb`wpklvogbotbzpoldl!#alwwlnojpw!=*xubq#sqfej{lqbmdfKfbgfq-svpk+`lvsofdbqgfmaqjgdfobvm`kQfujftwbhjmdujpjlmojwwofgbwjmdAvwwlmafbvwzwkfnfpelqdlwPfbq`kbm`klqbonlpwolbgfg@kbmdfqfwvqmpwqjmdqfolbgNlajofjm`lnfpvssozPlvq`flqgfqpujftfg%maps8`lvqpfBalvw#jpobmg?kwno#`llhjfmbnf>!bnbylmnlgfqmbguj`fjm?,b=9#Wkf#gjboldklvpfpAFDJM#Nf{j`lpwbqwp`fmwqfkfjdkwbggjmdJpobmgbppfwpFnsjqfP`kllofeelqwgjqf`wmfbqoznbmvboPfof`w-		Lmfiljmfgnfmv!=SkjojsbtbqgpkbmgofjnslqwLeej`fqfdbqgphjoopmbwjlmPslqwpgfdqfftffhoz#+f-d-afkjmggl`wlqolddfgvmjwfg?,a=?,afdjmpsobmwpbppjpwbqwjpwjppvfg033s{\x7F`bmbgbbdfm`zp`kfnfqfnbjmAqbyjopbnsofoldl!=afzlmg.p`bofb``fswpfqufgnbqjmfEllwfq`bnfqb?,k2=	\\elqn!ofbufppwqfpp!#,=	-dje!#lmolbgolbgfqL{elqgpjpwfqpvqujuojpwfmefnbofGfpjdmpjyf>!bssfbowf{w!=ofufopwkbmhpkjdkfqelq`fgbmjnbobmzlmfBeqj`bbdqffgqf`fmwSflsof?aq#,=tlmgfqsqj`fpwvqmfg\x7F\x7F#x~8nbjm!=jmojmfpvmgbztqbs!=ebjofg`fmpvpnjmvwfafb`lmrvlwfp263s{\x7Ffpwbwfqfnlwffnbjo!ojmhfgqjdkw8pjdmboelqnbo2-kwnopjdmvssqjm`feolbw9-smd!#elqvn-B``fppsbsfqpplvmgpf{wfmgKfjdkwpojgfqVWE.;!%bns8#Afelqf-#TjwkpwvgjlltmfqpnbmbdfsqlejwiRvfqzbmmvbosbqbnpalvdkwebnlvpdlldofolmdfqj((*#xjpqbfopbzjmdgf`jgfklnf!=kfbgfqfmpvqfaqbm`ksjf`fpaol`h8pwbwfgwls!=?qb`jmdqfpjyf..%dw8sb`jwzpf{vboavqfbv-isd!#23/333lawbjmwjwofpbnlvmw/#Jm`-`lnfgznfmv!#ozqj`pwlgbz-jmgffg`lvmwz\\oldl-EbnjozollhfgNbqhfwopf#jeSobzfqwvqhfz*8ubq#elqfpwdjujmdfqqlqpGlnbjm~fopfxjmpfqwAold?,ellwfqoldjm-ebpwfqbdfmwp?algz#23s{#3sqbdnbeqjgbzivmjlqgloobqsob`fg`lufqpsovdjm6/333#sbdf!=alpwlm-wfpw+bubwbqwfpwfg\\`lvmwelqvnpp`kfnbjmgf{/ejoofgpkbqfpqfbgfqbofqw+bssfbqPvanjwojmf!=algz!=	)#WkfWklvdkpffjmdifqpfzMftp?,ufqjezf{sfqwjmivqztjgwk>@llhjfPWBQW#b`qlpp\\jnbdfwkqfbgmbwjufsl`hfwal{!=	Pzpwfn#Gbujg`bm`fqwbaofpsqlufgBsqjo#qfboozgqjufqjwfn!=nlqf!=albqgp`lolqp`bnsvpejqpw#\x7F\x7F#X^8nfgjb-dvjwbqejmjpktjgwk9pkltfgLwkfq#-sks!#bppvnfobzfqptjoplmpwlqfpqfojfeptfgfm@vpwlnfbpjoz#zlvq#Pwqjmd		Tkjowbzolq`ofbq9qfplqweqfm`kwklvdk!*#(#!?algz=avzjmdaqbmgpNfnafqmbnf!=lssjmdpf`wlq6s{8!=upsb`fslpwfqnbilq#`leeffnbqwjmnbwvqfkbssfm?,mbu=hbmpbpojmh!=Jnbdfp>ebopftkjof#kpsb`f3%bns8#		Jm##sltfqSlophj.`lolqilqgbmAlwwlnPwbqw#.`lvmw1-kwnomftp!=32-isdLmojmf.qjdkwnjoofqpfmjlqJPAM#33/333#dvjgfpubovf*f`wjlmqfsbjq-{no!##qjdkwp-kwno.aol`hqfdF{s9klufqtjwkjmujqdjmsklmfp?,wq=vpjmd#	\nubq#=$*8	\n?,wg=	?,wq=	abkbpbaqbpjodbofdlnbdzbqslophjpqsphj4]4C5d\bTA\nzk\vBl\bQ\x7F\vUmGx\bSM\nmC\bTA	wQ\nd}\bW@\bTl\bTF	i@	cT\vBM\v|jBV	qw	cC\bWI\npa	fM\n{Z{X\bTF\bVV\bVK	\x7FmkF	[]\bPm\bTv\nsI\vpg	[I\bQpmx\v_W\n^M\npe\vQ}\vGu\nel\npeChBV\bTA	So\nzk\vGL\vxD\nd[JzMY\bQpli\nfl\npC{BNt\vwT	i_\bTgQQ\n|p\vXN\bQS\vxDQC\bWZ	pD\vVS\bTWNtYh\nzuKjN}	wr	Ha\n_D	j`\vQ}\vWp\nxZ{c	ji	BU\nbDa|	Tn	pV\nZd\nmC\vEV{X	c}	To\bWl\bUd	IQ	cg\vxs\nXW	wR\vek	c}	]y	Jn\nrp\neg\npV\nz\\{W\npl\nz\\\nzU	Pc	`{\bV@\nc|\bRw	i_\bVb\nwX	HvSu\bTF\v_W\vWs\vsIm\x7F\nTT\ndc	US	}f	iZ\bWz	c}MD	Be	iD\v@@\bTl\bPv	}tSwM`\vnU	kW\ved\nqo\vxY	A|\bTz\vy`BRBM	iaXU\nyun^	fL	iI\nXW	fD\bWz\bW@	yj	\x7Fm	av	BN\vb\\	pD\bTf\nY[	Jn\bQy	[^\vWc\vyuDlCJ\vWj\vHR	`V\vuW	Qy\np@\vGuplJm\bW[\nLP\nxC\n`m	wQui\x7FR\nbI	wQ	BZ	WVBR\npg	cgtiCW\n_y	Rg\bQa\vQB\vWc\nYble\ngESu\nL[	Q\x7F	ea	dj\v]W\nb~M`	wL\bTV\bVH\nt\x7F\npl	|bs_\bU|\bTaoQlvSkM`\bTv\vK}\nfl	cCoQBR	Hk	|d\bQp	HK	BZ\vHR\bPv\vLx\vEZ\bT\x7F\bTv	iDoDMU\vwBSuk`St\ntC	Pl	Kg\noi	jY\vxYh}\nzk\bWZ	\x7Fm\ve`	TB	fE\nzk	`zYh\nV|	HK	AJ	AJ\bUL	p\\	ql\nYcKd\nfyYh	[I\vDgJm\n]n\nlb\bUd\n{Z	lu	fsoQ\bTWJm\vwB	eaYhBC	sb	Tn\nzU\n_y\vxY	Q]\ngwmt	O\\\ntb\bWW\bQy	mI	V[\ny\\\naB\vRb	wQ\n]QQJ\bWg\vWa\bQj\ntC\bVH\nYm\vxs\bVK\nel\bWI\vxYCq\ntR\vHV\bTl\bVw	ay\bQa\bVV	}t	dj\nr|	p\\	wR\n{i\nTT	[I	i[	AJ\vxs\v_W	d{\vQ}	cg	Tz	A|	Cj\vLmN}m\x7F\nbK	dZ	p\\	`V	sV\np@	iD	wQ\vQ}\bTfkaJm\v@@\bV`	zp\n@NSw	iI	cg\noiSu\bVwloCy	c}\vb\\	sUBA\bWI\bTf\nxS	Vp\nd|\bTV\vbC	NoJu\nTC	|`\n{Z	D]\bU|	c}lm\bTl	Bv	Pl	c}\bQp	\x7Fm\nLk	kj\n@NSbKO	j_	p\\\nzU\bTl\bTg\bWI	cfXO\bWW\ndzli	BN\nd[\bWOMD\vKC	dj	I_\bVV\ny\\\vLmxl	xB	kV\vb\\\vJW\vVS	Vx\vxD	d{MD\bTa	|`\vPzR}\vWsBM\nsICN\bTaJm\npe	i_\npV\nrh	Rd	Hv\n~A\nxR\vWh\vWk\nxS\vAz\vwX\nbIoQ	fw\nqI\nV|\nunz\x7F\vpg	d\\\voA{D	i_xB\bT\x7F	`Vqr	TTg]CA\vuR	VJ	T`\npw\vRb	I_\nCxRo\vsICjKh	Bv	WVBBoD{D\nhcKm\v^R	QE\n{I\np@\nc|Gt	c}Dl\nzUqN	sVk}	Hh\v|j\nqou|	Q]\vek\x7FZM`St\npe	dj\bVG\veE	\x7Fm\vWc|I\n[W	fL\bT\x7F	BZSu\vKaCqNtY[\nqI\bTv	fM	i@	}fB\\	Qy\vBl\bWgXDkc\vx[\bVV	Q]	\x7Fa	Py\vxD\nfI	}foD	dj	SGls	~DCN\n{Z	\\v\n_D\nhc\vx_C[	AJ\nLM	VxCI	bj	c^	cF\ntCSx	wrXA\bU\\	|a\vK\\\bTV\bVj\nd|	fsCX\ntb\bRw	Vx	AE	A|\bT\x7FNt\vDg	Vc\bTld@\npo	\x7FM	cF\npe	iZ	Bo\bSq\nfHl`\bTx\bWf	HE\vF{	cO	fD\nlm\vfZ\nlm\veU	dGBH\bTV	SiMW\nwX\nz\\	\\cCX\nd}	l}\bQp\bTV	F~\bQ\x7F	`i\ng@nO\bUd\bTl\nL[	wQ	ji\ntC	|J\nLU\naB\vxYKj	AJuN	i[\npeSk\vDg\vx]\bVb\bVV\nea	kV\nqI\bTaSk\nAO	pD\ntb\nts\nyi\bVg	i_\v_W\nLkNt	yj	fMR\x7F	iI\bTl\vwX	sV\vMl\nyu	AJ\bVjKO	WV\vA}\vW\x7F\nrp	iD\v|olv\vsIBM	d~	CU\bVbeV\npC\vwT	j`	c}\vxs\vps\vvh	WV\vGg\vAe\vVK\v]W	rg\vWcF`	Br\vb\\	dZ\bQp\nqIkF\nLk\vAR\bWI\bTg	bs	dw\n{L\n_y	iZ\bTA	lg\bVV\bTl	dk\n`k	a{	i_{Awj	wN\v@@\bTe	i_\n_D	wL\nAH\viK\vek\n[]	p_	yj\bTv	US	[r\n{I\npsGt\vVK\nplS}\vWP	|dMD\vHV\bT\x7FR}M`\bTV\bVHlvCh\bW[Ke	R{\v^R	ab	BZ	VA	B`\nd|\nhsKe	BeOi	R{	d\\nB\bWZ	dZ	VJOs	\x7FmuQ\vhZQ@QQ\nfI\bW[B\\li\nzU\nMdM`\nxS\bVV\n\\}\vxD	\x7Fm\bTpIS\nc|	kVi~	V{\vhZ	|b\bWt\n@R\voA\vnU\bWI	ea	B`	iD	c}	TzBR\vQBNj	CP	[I\bTv	`WuN\vpg\vpg\vWc	iT	bs	wL	U_	c\\	|h\vKa	Nr	fL\nq|\nzu\nz\\	Nr\bUg	|bm`\bTv\nyd\nrp\bWf	UXBV\nzk\nd}	wQ	}fCe\ved\bTW\bSB\nxU	cn\bTb\ne\x7F	a\\	SG\bU|\npV\nN\\Kn\vnU	At	pD\v^R\vIrb[	R{	dE\vxD\vWK\vWA\bQL\bW@Su\bUd\nDM	PcCADloQ	Hswiub\n\x7Fa\bQpOb\nLP\bTlY[\vK}	AJ\bQ\x7Fn^\vsA\bSM\nqM\bWZ\n^W\vz{S|	fD\bVK\bTv\bPvBB	CPdF	id\vxsmx\vws	cC\ntC	ycM`\vW\x7F\nrh\bQp\vxD\\o\nsI_k\nzukF	fDXsXO	jp\bTvBS{B	Br\nzQ\nbI	c{BDBVnO\bTF	caJd	fL	PV	I_\nlK`o	wX\npa	gu\bP}{^\bWf\n{I	BN\npaKl\vpg	cn	fL\vvhCq\bTl\vnU\bSqCm	wR\bUJ\npe\nyd\nYgCy\vKW	fD\neaoQ	j_	BvnM\vID\bTa\nzApl\n]n\bTa	R{	fr\n_y\bUg{Xkk\vxD|Ixl\nfyCe\vwB\nLk\vd]\noi\n}h	Q]\npe\bVwHkOQ\nzk	AJ\npV\bPv\ny\\	A{Oi\bSBXA\veE	jp\nq}	iDqN\v^R	\x7Fm	iZ	Br\bVg\noi\n\\X	U_\nc|\vHV\bTf	Tn\\N\\N\nuBlv\nyu	Td\bTf\bPL\v]W	dG\nA`\nw^\ngI\npe	dw\nz\\ia\bWZ	cFJm\n{Z\bWO_kDfRR	d\\\bVV\vxsBNtilm	Td	]y\vHV	So\v|jXX	A|\vZ^\vGu\bTWM`kF\vhZ\vVK	dG\vBl	ay\nxUqEnO\bVw\nqICX\ne\x7F	Pl\bWO\vLm	dLuHCm	dTfn\vwBka\vnU\n@M\nyT	Hv	\\}Kh	d~Yhk}\neR	d\\\bWI	|b	HK	iD\bTWMY\npl\bQ_	wr\vAx	HE\bTg\bSqvp\vb\\\bWO\nOl\nsI\nfy\vID	\\c\n{Z\n^~\npe\nAO	TT\vxvk_\bWO\v|j\vwB	Qy	i@	Pl	Ha	dZk}ra	UT\vJc\ved\np@	QN\nd|	kj	HkM`\noi	wr	d\\\nlq\no_\nlb\nL[	acBBBHCm\npl	IQ\bVK\vxs\n`e\viK\npaOi	US\bTp	fD\nPGkkXA\nz\\\neg\vWh	wRqN\nqS	cnlo\nxS\n^W	BU\nt\x7F	HE	p\\	fF	fw\bVV\bW@	ak\vVKls	VJ\bVV\veE\\o\nyX\nYmM`lL\nd|\nzk	A{sE	wQXT\nt\x7F	Pl	]y\vwT{pMD\vb\\	Q]Kj	Jn\nAH\vRb	BU	HK	\\c\nfIm\x7F\nqM\n@R	So\noiBT	Hv\n_yKh	BZ	]i\bUJ	V{Sr\nbI\vGg	a_\bTR\nfI\nfl	[K	IIS|\vuW	iI\bWI\nqI\v|jBV\bVg\bWZkF\vx]\bTA	ab	fr	i@	Jd	Jd\vps\nAO\bTaxu	iD\nzk	|d	|`\bW[	lP	dG\bVV\vw}\vqO	i[\bQ\x7F\bTz\vVF	wNts	dw\bTv\neS\ngi	NryS\npe\bVV\bSq\n`m	yj	BZ\vWX\bSB	c\\\nUR	[J	c_nM\bWQ\vAx\nMd	Brui\vxY\bSM\vWc\v|j\vxs	}Q	BO\bPL\bWW	fM\nAO	Pc\veUe^\bTg\nqI	ac\bPv	cFoQ	Q\x7F\vhZka\nz\\	iK	BU\n`k	CPS|M`\n{I	S{_O	BZZiSk	ps	p\\\nYu\n]s\nxC\bWt\nbD	kV\vGuyS\nqA	[r\neKM`	dZlL\bUg\bTl\nbD	US\vb\\	pV\nccS\\	ct	`z\bPL\vWs\nA`\neg\bSquECR\vDg	`W\vz{\vWcSkSk	bW\bUg	ea\nxZ	iI	UX	VJ\nqn	S{\vRb\bTQ\nplGt\vuWuj\npF\nqI	fL	[I	iaXO\nyu\vDg\ved	q{VG\bQ\x7Fka	Vj	kV	xB\nd|\np@	QN	Pc	ps]j	kV	oU\bTp\nzUnB\vB]	a{\bV@\n]nm`	cz	R{m`\bQa\vwT\bSMMYqN	dj~s\vQ}MY\vMB	Bv	wR\bRg\vQ}	ql\vKC\nrmxuCC\vwB\vvh	BqXq\npV	i_ObuE\nbd\nqo\v{i\nC~	BL\veEuH\bVjEyGz\vzR\v{i	cf\n{Z\n]nXA\vGu\vnU	hS\vGI\nCc	HE\bTA	HBBHCj\nCc\bTF	HE\nXI	A{\bQ\x7F	c\\\vmO\vWX\nfH\np@MY\bTF\nlK	Bt\nzU	TTKm\vwT\npV\ndt\vyI	Vx	Q\x7F	Rg	Td\nzU\bRS\nLM	wAnM	Tn\ndS	]g\nLc\vwB	}t	[I	CPkX\vFm\vhZm\x7F	i[\np@\vQ}\vW\x7F	|d\nMO\nMd	f_	fD	cJ	Hz\vRb	io	PyY[\nxU	ct\v@@	ww\bPvBMFF\ntbv|\vKm	Bq	BqKh`o\nZdXU	i]	|`	StB\\\bQ\x7F\v_W	TJ\nqI	|a	A{\vuPMD	Pl\nxR	fL\vws	c{	d\\\bV`\neg	HKkc\nd|\bVV\ny\\kc	i]\bVG	`V	ss	I_	AE	bs	du\nel	pD\vW\x7F\nqslv\bSMZi\vVKia\vQB	Q\x7F\n{Z\bPt\vKl\nlK\nhs\ndS\bVKmf\nd^	kV	cO\nc|\bVH	\\]\bTv\bSq	mI\vDg	VJ	cn\ny\\\bVg\bTv\nyX\bTF	]]\bTp\noi\nhs\veU\nBf	djMr\n|p	\\g	]r\bVb{D\nd[XN	fM	O\\s_	cf	iZXN\vWc	qv\n`m	U^oD\nd|\vGg	dE\vwflou}\nd|oQ	`iOi\vxD\ndZ\nCxYw\nzk\ntb\ngw	yj	B`\nyX\vps\ntC\vpP\vqw\bPu\bPX	Dm\npwNj	ss	aG\vxs\bPt\noLGz	Ok	i@	i]eC	IQ	ii	dj\v@J	|duh\bWZ\veU\vnU\bTa	cCg]\nzkYh\bVK\nLU\np@\ntb\ntR	Cj\vNP	i@\bP{\n\\}\n{c\nwX	fL\bVG	c{	|`	AJ	|C	fDln	|d	bs\nqI{B\vAx\np@\nzk\vRbOs\vWSe^\vD_	Bv\vWd\bVb\vxs\veE\bRw\n]n\n|p\vg|	fwkc\bTIka\n\\TSp	ju\vps\npeu|\vGr\bVe	CU]MXU\vxD\bTa	IQ\vWq	CU	am	dj\bSoSw\vnUCh	Q]s_\bPt	fS\bTa	\\}\n@OYc	UZ\bTx\npe\vnU\nzU	|}	iD\nz\\\bSM\vxDBR\nzQ	QN]MYh\nLP\vFm\vLXvc\vqlka	HK\bVb\ntC\nCy\bTv\nuVoQ	`z	[I	B`\vRb	yj	sb\vWs\bTl	kV\ved\ne\x7FlL\vxN	\x7Fm\nJn	jY\vxD\bVb\bSq\vyu	wL\vXL\bTA	pg	At	nDXX	wR\npl\nhwyS\nps	cO\bW[\v|jXN	sV	p\\	Be\nb~\nAJ\n]ek`qN	dw	WV	HE\vEVJz	id	B`	zhE]	fD\bTgqN\bTa	jaCv\bSM\nhc\bUet_	ieg]	wQ\nPn\bVB	jw\bVg\vbE	BZ\vRH\bP{	jp\n\\}	a_	cC	|a\vD]	BZ	i[	fD\vxW\no_	d\\\n_D\ntb	\\c	AJ\nlKoQlo\vLx\vM@\bWZKn\vpg\nTi\nIv\n|r\v@}JzLmWhk}ln\vxD\n]sgc\vps	Br\bTW\vBMtZ\nBYDW	jf\vSWC}\nqo	dE	mv	IQ\bPP\bUblvBC\nzQ	[I\vgl\nig\bUsBT\vbC\bSq	sU	iW\nJn	SY	HK	rg\npV\vID\v|jKO	`S	|a`vbmglfmujbqnbgqjgavp`bqjmj`jlwjfnslslqrvf`vfmwbfpwbglsvfgfmivfdlp`lmwqbfpw/Mmmlnaqfwjfmfmsfqejonbmfqbbnjdlp`jvgbg`fmwqlbvmrvfsvfgfpgfmwqlsqjnfqsqf`jlpfd/Vmavfmlpuloufqsvmwlppfnbmbkba/Abbdlpwlmvfulpvmjglp`bqolpfrvjslmj/]lpnv`klpbodvmb`lqqfljnbdfmsbqwjqbqqjabnbq/Abklnaqffnsoflufqgbg`bnajlnv`kbpevfqlmsbpbglo/Amfbsbqf`fmvfubp`vqplpfpwbabrvjfqlojaqlp`vbmwlb``fplnjdvfoubqjlp`vbwqlwjfmfpdqvslppfq/Mmfvqlsbnfgjlpeqfmwfb`fq`bgfn/Mplefqwb`l`kfpnlgfoljwbojbofwqbpbod/Vm`lnsqb`vbofpf{jpwf`vfqslpjfmglsqfmpboofdbqujbifpgjmfqlnvq`jbslgq/Msvfpwlgjbqjlsvfaolrvjfqfnbmvfosqlsjl`qjpjp`jfqwlpfdvqlnvfqwfevfmwf`fqqbqdqbmgffef`wlsbqwfpnfgjgbsqlsjbleqf`fwjfqqbf.nbjoubqjbpelqnbpevwvqllaifwlpfdvjqqjfpdlmlqnbpnjpnlp/Vmj`l`bnjmlpjwjlpqby/_mgfajglsqvfabwlofglwfm/Abifp/Vpfpsfql`l`jmblqjdfmwjfmgb`jfmwl`/Mgjykbaobqpfq/Abobwjmbevfqybfpwjoldvfqqbfmwqbq/E{jwlo/_sfybdfmgbu/Agflfujwbqsbdjmbnfwqlpibujfqsbgqfpe/M`jo`bafyb/Mqfbppbojgbfmu/Alibs/_mbavplpajfmfpwf{wlpoofubqsvfgbmevfqwf`ln/Vm`obpfpkvnbmlwfmjglajoablvmjgbgfpw/Mpfgjwbq`qfbgl<X<W=c=k=n<R<V<\\<V<T<W<T=a=n<R<^=m<Y<Y<_<R<S=l<T=n<\\<V<Y=e<Y=o<Z<Y<v<\\<V<]<Y<[<]=g<W<R<Q<T<~=m<Y<S<R<X<A=n<R=n<R<P=k<Y<P<Q<Y=n<W<Y=n=l<\\<[<R<Q<\\<_<X<Y<P<Q<Y<x<W=c<s=l<T<Q<\\=m<Q<T=i=n<Y<P<V=n<R<_<R<X<^<R=n=n<\\<P<M<D<|<P<\\=c<K=n<R<^<\\=m<^<\\<P<Y<P=o<N<\\<V<X<^<\\<Q<\\<P=a=n<T=a=n=o<~<\\<P=n<Y=i<S=l<R=n=o=n<Q<\\<X<X<Q=c<~<R=n=n=l<T<Q<Y<U<~<\\=m<Q<T<P=m<\\<P=n<R=n=l=o<]<r<Q<T<P<T=l<Q<Y<Y<r<r<r<W<T=j=a=n<\\<r<Q<\\<Q<Y<P<X<R<P<P<R<U<X<^<Y<R<Q<R=m=o<X\fHy\fIk\fHU\fId\fHy\fIl\fHT\fIk\fHy\fHR\fHy\fIg\fHx\fH\\\fHF\fH\\\fHD\fIk\fHc\fHy\fHy\fHS\fHA\fIl\fHk\fHT\fHy\fH\\\fHH\fIg\fHU\fIg\fHj\fHF\fHU\fIl\fHC\fHU\fHC\fHR\fHH\fHy\fHI\fHRibdqbm\fHj\fHp\fHp\fIg\fHi\fH@\fHJ\fIg\fH{\fHd\fHp\fHR\fH{\fHc\fHU\fHB\fHk\fHD\fHY\fHU\fHC\fIk\fHI\fIk\fHI\fIl\fHt\fH\\\fHp\fH@\fHJ\fIl\fHy\fHd\fHp\fIl\fHY\fIk\fHD\fHd\fHD\fHc\fHU\fH\\\fHe\fHT\fHB\fIk\fHy\fHB\fHY\fIg\fH^\fIk\fHT\fH@\fHB\fHd\fHJ\fIk\fH\x7F\fH\\\fHj\fHB\fH@\fHT\fHA\fH\\\fH@\fHD\fHv\fH^\fHB\fHD\fHj\fH{\fHT\fIl\fH^\fIl4U5h5e4I5h5e5k4\\4K4N4B4]4U4C4C4K5h5e5k4\\5k4Y5d4]4V5f4]5o4K5j5d5h4K4D5f5j4U4]4Z4\\5h5o5k5j4K5f5d5i5n4K5h4U5h5f4K5j4K5h5o5j4A4F5e5n4D5h5d4A4E4K4B4]5m5n4[4U4D4C4]5o5j4I4\\4K5o5i4K4K4A4C4I5h4K5m5f5k4D4U4Z5o5f5m4D4A4G5d5i5j5d5k5d4O5j4K4@4C4K5h5k4K4_5h5i4U5j4C5h5f4_4U4D4]4Y5h5e5i5j4\\4D5k4K4O5j5k5i4G5h5o5j4F4K5h4K4A5f4G5i4Y4]4X4]4A4A5d5h5d5m5f4K4\\4K5h5o5h5i4]4E4K5j4F4K5h5m4O4D5d4B4K4Y4O5j4F4K5j5k4K5h5f4U4Z5d5d5n4C4K4D5j4B5f4]4D5j4F5h5o5i4X4K4M5d5k5f4K4D5d5n4Y4Y5d5i4K4]5n5i4O4A4C5j4A5j4U4C5i4]4O5f4K4A4E5o4F4D4C5d5j5f4@4D5i5j5k4F4A4F4@5k4E4_5j4E5f4F5i5o4]4E4V4^4E5j5m4_4D5f4F5h5h5k5h5j4K4F5h5o5n5h4D5h5i4K4U5j5k4O5d5h4X5f4M5j5d4]4O5i4K5m5f5o4D5o5h4\\4K4F4]4F4D4D4O5j5k5i4_4K5j5o4D5f4U5m5n4C4A4_5j5h5k5i4X4U4]4O5k5h4X5k4]5n4[4]4[5h4Dsqlejofpfquj`fgfebvowkjnpfoegfwbjop`lmwfmwpvsslqwpwbqwfgnfppbdfpv``fppebpkjlm?wjwof=`lvmwqzb``lvmw`qfbwfgpwlqjfpqfpvowpqvmmjmdsql`fpptqjwjmdlaif`wpujpjaoftfo`lnfbqwj`ofvmhmltmmfwtlqh`lnsbmzgzmbnj`aqltpfqsqjub`zsqlaofnPfquj`fqfpsf`wgjpsobzqfrvfpwqfpfquftfapjwfkjpwlqzeqjfmgplswjlmptlqhjmdufqpjlmnjoojlm`kbmmfotjmglt-bggqfppujpjwfgtfbwkfq`lqqf`wsqlgv`wfgjqf`welqtbqgzlv#`bmqfnlufgpvaif`w`lmwqlobq`kjuf`vqqfmwqfbgjmdojaqbqzojnjwfgnbmbdfqevqwkfqpvnnbqznb`kjmfnjmvwfpsqjubwf`lmwf{wsqldqbnpl`jfwzmvnafqptqjwwfmfmbaofgwqjddfqplvq`fpolbgjmdfofnfmwsbqwmfqejmboozsfqef`wnfbmjmdpzpwfnphffsjmd`vowvqf%rvlw8/ilvqmbosqlif`wpvqeb`fp%rvlw8f{sjqfpqfujftpabobm`fFmdojpk@lmwfmwwkqlvdkSofbpf#lsjmjlm`lmwb`wbufqbdfsqjnbqzujoobdfPsbmjpkdboofqzgf`ojmfnffwjmdnjppjlmslsvobqrvbojwznfbpvqfdfmfqbopsf`jfppfppjlmpf`wjlmtqjwfqp`lvmwfqjmjwjboqfslqwpejdvqfpnfnafqpklogjmdgjpsvwffbqojfqf{sqfppgjdjwbosj`wvqfBmlwkfqnbqqjfgwqbeej`ofbgjmd`kbmdfg`fmwqbouj`wlqzjnbdfp,qfbplmppwvgjfpefbwvqfojpwjmdnvpw#afp`kllopUfqpjlmvpvboozfsjplgfsobzjmddqltjmdlaujlvplufqobzsqfpfmwb`wjlmp?,vo=	tqbssfqboqfbgz`fqwbjmqfbojwzpwlqbdfbmlwkfqgfphwlsleefqfgsbwwfqmvmvpvboGjdjwbo`bsjwboTfapjwfebjovqf`lmmf`wqfgv`fgBmgqljggf`bgfpqfdvobq#%bns8#bmjnbopqfofbpfBvwlnbwdfwwjmdnfwklgpmlwkjmdSlsvobq`bswjlmofwwfqp`bswvqfp`jfm`foj`fmpf`kbmdfpFmdobmg>2%bns8Kjpwlqz#>#mft#@fmwqbovsgbwfgPsf`jboMfwtlqhqfrvjqf`lnnfmwtbqmjmd@loofdfwlloabqqfnbjmpaf`bvpffof`wfgGfvwp`kejmbm`ftlqhfqprvj`hozafwtffmf{b`wozpfwwjmdgjpfbpfPl`jfwztfbslmpf{kjajw%ow8"..@lmwqlo`obppfp`lufqfglvwojmfbwwb`hpgfuj`fp+tjmgltsvqslpfwjwof>!Nlajof#hjoojmdpkltjmdJwbojbmgqlssfgkfbujozfeef`wp.2$^*8	`lmejqn@vqqfmwbgubm`fpkbqjmdlsfmjmdgqbtjmdajoojlmlqgfqfgDfqnbmzqfobwfg?,elqn=jm`ovgftkfwkfqgfejmfgP`jfm`f`bwboldBqwj`ofavwwlmpobqdfpwvmjelqnilvqmfzpjgfabq@kj`bdlklojgbzDfmfqbosbppbdf/%rvlw8bmjnbwfeffojmdbqqjufgsbppjmdmbwvqboqlvdkoz-		Wkf#avw#mlwgfmpjwzAqjwbjm@kjmfpfob`h#lewqjavwfJqfobmg!#gbwb.eb`wlqpqf`fjufwkbw#jpOjaqbqzkvpabmgjm#eb`wbeebjqp@kbqofpqbgj`boaqlvdkwejmgjmdobmgjmd9obmd>!qfwvqm#ofbgfqpsobmmfgsqfnjvnsb`hbdfBnfqj`bFgjwjlm^%rvlw8Nfppbdfmffg#wlubovf>!`lnsof{ollhjmdpwbwjlmafojfufpnboofq.nlajofqf`lqgptbmw#wlhjmg#leEjqfel{zlv#bqfpjnjobqpwvgjfgnb{jnvnkfbgjmdqbsjgoz`ojnbwfhjmdglnfnfqdfgbnlvmwpelvmgfgsjlmffqelqnvobgzmbpwzklt#wl#Pvsslqwqfufmvff`lmlnzQfpvowpaqlwkfqplogjfqobqdfoz`boojmd-%rvlw8B``lvmwFgtbqg#pfdnfmwQlafqw#feelqwpSb`jej`ofbqmfgvs#tjwkkfjdkw9tf#kbufBmdfofpmbwjlmp\\pfbq`kbssojfgb`rvjqfnbppjufdqbmwfg9#ebopfwqfbwfgajddfpwafmfejwgqjujmdPwvgjfpnjmjnvnsfqkbspnlqmjmdpfoojmdjp#vpfgqfufqpfubqjbmw#qlof>!njppjmdb`kjfufsqlnlwfpwvgfmwplnflmff{wqfnfqfpwlqfalwwln9fuloufgboo#wkfpjwfnbsfmdojpktbz#wl##Bvdvpwpznalop@lnsbmznbwwfqpnvpj`bobdbjmpwpfqujmd~*+*8	sbznfmwwqlvaof`lm`fsw`lnsbqfsbqfmwpsobzfqpqfdjlmpnlmjwlq#$$Wkf#tjmmjmdf{solqfbgbswfgDboofqzsqlgv`fbajojwzfmkbm`f`bqffqp*-#Wkf#`loof`wPfbq`k#bm`jfmwf{jpwfgellwfq#kbmgofqsqjmwfg`lmplofFbpwfqmf{slqwptjmgltp@kbmmfojoofdbomfvwqbopvddfpw\\kfbgfqpjdmjmd-kwno!=pfwwofgtfpwfqm`bvpjmd.tfahjw`objnfgIvpwj`f`kbswfquj`wjnpWklnbp#nlyjoobsqlnjpfsbqwjfpfgjwjlmlvwpjgf9ebopf/kvmgqfgLoznsj`\\avwwlmbvwklqpqfb`kfg`kqlmj`gfnbmgppf`lmgpsqlwf`wbglswfgsqfsbqfmfjwkfqdqfbwozdqfbwfqlufqboojnsqluf`lnnbmgpsf`jbopfbq`k-tlqpkjsevmgjmdwklvdkwkjdkfpwjmpwfbgvwjojwzrvbqwfq@vowvqfwfpwjmd`ofbqozf{slpfgAqltpfqojafqbo~#`bw`kSqlif`wf{bnsofkjgf+*8EolqjgbbmptfqpbooltfgFnsfqlqgfefmpfpfqjlvpeqffglnPfufqbo.avwwlmEvqwkfqlvw#le#">#mvoowqbjmfgGfmnbqhuljg+3*,boo-ipsqfufmwQfrvfpwPwfskfm		Tkfm#lapfquf?,k1=	Nlgfqm#sqlujgf!#bow>!alqgfqp-		Elq#		Nbmz#bqwjpwpsltfqfgsfqelqnej`wjlmwzsf#lenfgj`bowj`hfwplsslpfg@lvm`jotjwmfppivpwj`fDflqdf#Afodjvn---?,b=wtjwwfqmlwbaoztbjwjmdtbqebqf#Lwkfq#qbmhjmdskqbpfpnfmwjlmpvqujufp`klobq?,s=	#@lvmwqzjdmlqfgolpp#leivpw#bpDflqdjbpwqbmdf?kfbg=?pwlssfg2$^*8	jpobmgpmlwbaofalqgfq9ojpw#le`bqqjfg233/333?,k0=	#pfufqboaf`lnfppfof`w#tfggjmd33-kwnonlmbq`klee#wkfwfb`kfqkjdkoz#ajloldzojef#lelq#fufmqjpf#le%qbrvl8sovplmfkvmwjmd+wklvdkGlvdobpiljmjmd`jq`ofpElq#wkfBm`jfmwUjfwmbnufkj`ofpv`k#bp`qzpwboubovf#>Tjmgltpfmilzfgb#pnboobppvnfg?b#jg>!elqfjdm#Boo#qjklt#wkfGjpsobzqfwjqfgkltfufqkjggfm8abwwofppffhjmd`bajmfwtbp#mlwollh#bw`lmgv`wdfw#wkfIbmvbqzkbssfmpwvqmjmdb9klufqLmojmf#Eqfm`k#ob`hjmdwzsj`bof{wqb`wfmfnjfpfufm#jedfmfqbwgf`jgfgbqf#mlw,pfbq`kafojfep.jnbdf9ol`bwfgpwbwj`-oldjm!=`lmufqwujlofmwfmwfqfgejqpw!=`jq`vjwEjmobmg`kfnjpwpkf#tbp23s{8!=bp#pv`kgjujgfg?,psbm=tjoo#afojmf#leb#dqfbwnzpwfqz,jmgf{-eboojmdgvf#wl#qbjotbz`loofdfnlmpwfqgfp`fmwjw#tjwkmv`ofbqIftjpk#sqlwfpwAqjwjpkeoltfqpsqfgj`wqfelqnpavwwlm#tkl#tbpof`wvqfjmpwbmwpvj`jgfdfmfqj`sfqjlgpnbqhfwpPl`jbo#ejpkjmd`lnajmfdqbskj`tjmmfqp?aq#,=?az#wkf#MbwvqboSqjub`z`llhjfplvw`lnfqfploufPtfgjpkaqjfeozSfqpjbmpl#nv`k@fmwvqzgfsj`wp`lovnmpklvpjmdp`qjswpmf{w#wlafbqjmdnbssjmdqfujpfgiRvfqz+.tjgwk9wjwof!=wllowjsPf`wjlmgfpjdmpWvqhjpkzlvmdfq-nbw`k+~*+*8		avqmjmdlsfqbwfgfdqffpplvq`f>Qj`kbqg`olpfozsobpwj`fmwqjfp?,wq=	`lolq9 vo#jg>!slppfppqloojmdskzpj`pebjojmdf{f`vwf`lmwfpwojmh#wlGfebvow?aq#,=	9#wqvf/`kbqwfqwlvqjpn`obppj`sql`ffgf{sobjm?,k2=	lmojmf-<{no#ufkfosjmdgjbnlmgvpf#wkfbjqojmffmg#..=*-bwwq+qfbgfqpklpwjmd eeeeeeqfbojyfUjm`fmwpjdmbop#pq`>!,Sqlgv`wgfpsjwfgjufqpfwfoojmdSvaoj`#kfog#jmIlpfsk#wkfbwqfbeef`wp?pwzof=b#obqdfglfpm$wobwfq/#Fofnfmwebuj`lm`qfbwlqKvmdbqzBjqslqwpff#wkfpl#wkbwNj`kbfoPzpwfnpSqldqbnp/#bmg##tjgwk>f%rvlw8wqbgjmdofew!=	sfqplmpDlogfm#Beebjqpdqbnnbqelqnjmdgfpwqlzjgfb#le`bpf#lelogfpw#wkjp#jp-pq`#>#`bqwllmqfdjpwq@lnnlmpNvpojnpTkbw#jpjm#nbmznbqhjmdqfufbopJmgffg/frvbooz,pklt\\blvwgllqfp`bsf+Bvpwqjbdfmfwj`pzpwfn/Jm#wkf#pjwwjmdKf#boplJpobmgpB`bgfnz	\n\n?"..Gbmjfo#ajmgjmdaol`h!=jnslpfgvwjojyfBaqbkbn+f{`fswxtjgwk9svwwjmd*-kwno+\x7F\x7F#X^8	GBWBX#)hjw`kfmnlvmwfgb`wvbo#gjbof`wnbjmoz#\\aobmh$jmpwboof{sfqwpje+wzsfJw#bopl%`lsz8#!=Wfqnpalqm#jmLswjlmpfbpwfqmwbohjmd`lm`fqmdbjmfg#lmdljmdivpwjez`qjwj`peb`wlqzjwp#ltmbppbvowjmujwfgobpwjmdkjp#ltmkqfe>!,!#qfo>!gfufols`lm`fqwgjbdqbngloobqp`ovpwfqsks<jg>bo`lklo*8~*+*8vpjmd#b=?psbm=ufppfopqfujuboBggqfppbnbwfvqbmgqljgboofdfgjoomfpptbohjmd`fmwfqprvbojeznbw`kfpvmjejfgf{wjm`wGfefmpfgjfg#jm	\n?"..#`vpwlnpojmhjmdOjwwof#Allh#lefufmjmdnjm-ip<bqf#wkfhlmwbhwwlgbz$p-kwno!#wbqdfw>tfbqjmdBoo#Qjd8	~*+*8qbjpjmd#Bopl/#`qv`jbobalvw!=gf`obqf..=	?p`ejqfel{bp#nv`kbssojfpjmgf{/#p/#avw#wzsf#>#		?"..wltbqgpQf`lqgpSqjubwfElqfjdmSqfnjfq`klj`fpUjqwvboqfwvqmp@lnnfmwSltfqfgjmojmf8slufqwz`kbnafqOjujmd#ulovnfpBmwklmzoldjm!#QfobwfgF`lmlnzqfb`kfp`vwwjmddqbujwzojef#jm@kbswfq.pkbgltMlwbaof?,wg=	#qfwvqmpwbgjvntjgdfwpubqzjmdwqbufopkfog#aztkl#bqftlqh#jmeb`vowzbmdvobqtkl#kbgbjqslqwwltm#le		Plnf#$`oj`h$`kbqdfphfztlqgjw#tjoo`jwz#le+wkjp*8Bmgqft#vmjrvf#`kf`hfglq#nlqf033s{8#qfwvqm8qpjlm>!sovdjmptjwkjm#kfqpfoePwbwjlmEfgfqboufmwvqfsvaojpkpfmw#wlwfmpjlmb`wqfpp`lnf#wlejmdfqpGvhf#lesflsof/f{soljwtkbw#jpkbqnlmzb#nbilq!9!kwwsjm#kjp#nfmv!=	nlmwkozleej`fq`lvm`jodbjmjmdfufm#jmPvnnbqzgbwf#leolzbowzejwmfppbmg#tbpfnsfqlqpvsqfnfPf`lmg#kfbqjmdQvppjbmolmdfpwBoafqwbobwfqbopfw#le#pnboo!=-bssfmggl#tjwkefgfqboabmh#leafmfbwkGfpsjwf@bsjwbodqlvmgp*/#bmg#sfq`fmwjw#eqln`olpjmd`lmwbjmJmpwfbgejewffmbp#tfoo-zbkll-qfpslmgejdkwfqlap`vqfqfeof`wlqdbmj`>#Nbwk-fgjwjmdlmojmf#sbggjmdb#tkloflmfqqlqzfbq#lefmg#le#abqqjfqtkfm#jwkfbgfq#klnf#leqfpvnfgqfmbnfgpwqlmd=kfbwjmdqfwbjmp`olvgeqtbz#le#Nbq`k#2hmltjmdjm#sbqwAfwtffmofpplmp`olpfpwujqwvboojmhp!=`qlppfgFMG#..=ebnlvp#btbqgfgOj`fmpfKfbowk#ebjqoz#tfbowkznjmjnboBeqj`bm`lnsfwfobafo!=pjmdjmdebqnfqpAqbpjo*gjp`vppqfsob`fDqfdlqzelmw#`lsvqpvfgbssfbqpnbhf#vsqlvmgfgalwk#leaol`hfgpbt#wkfleej`fp`lolvqpje+gl`vtkfm#kffmelq`fsvpk+evBvdvpw#VWE.;!=Ebmwbpzjm#nlpwjmivqfgVpvboozebqnjmd`olpvqflaif`w#gfefm`fvpf#le#Nfgj`bo?algz=	fujgfmwaf#vpfghfz@lgfpj{wffmJpobnj` 333333fmwjqf#tjgfoz#b`wjuf#+wzsflelmf#`bm`lolq#>psfbhfqf{wfmgpSkzpj`pwfqqbjm?walgz=evmfqboujftjmdnjggof#`qj`hfwsqlskfwpkjewfggl`wlqpQvppfoo#wbqdfw`lnsb`wbodfaqbpl`jbo.avoh#lenbm#bmg?,wg=	#kf#ofew*-ubo+*ebopf*8oldj`boabmhjmdklnf#wlmbnjmd#Bqjylmb`qfgjwp*8	~*8	elvmgfqjm#wvqm@loojmpafelqf#Avw#wkf`kbqdfgWjwof!=@bswbjmpsfoofgdlggfppWbd#..=Bggjmd9avw#tbpQf`fmw#sbwjfmwab`h#jm>ebopf%Ojm`lomtf#hmlt@lvmwfqIvgbjpnp`qjsw#bowfqfg$^*8	##kbp#wkfvm`ofbqFufmw$/alwk#jmmlw#boo		?"..#sob`jmdkbqg#wl#`fmwfqplqw#le`ojfmwppwqffwpAfqmbqgbppfqwpwfmg#wlebmwbpzgltm#jmkbqalvqEqffglniftfoqz,balvw--pfbq`kofdfmgpjp#nbgfnlgfqm#lmoz#lmlmoz#wljnbdf!#ojmfbq#sbjmwfqbmg#mlwqbqfoz#b`qlmzngfojufqpklqwfq33%bns8bp#nbmztjgwk>!,)#?"X@wjwof#>le#wkf#oltfpw#sj`hfg#fp`bsfgvpfp#lesflsofp#Svaoj`Nbwwkftwb`wj`pgbnbdfgtbz#elqobtp#lefbpz#wl#tjmgltpwqlmd##pjnsof~`bw`k+pfufmwkjmelal{tfmw#wlsbjmwfg`jwjyfmJ#glm$wqfwqfbw-#Plnf#tt-!*8	alnajmdnbjowl9nbgf#jm-#Nbmz#`bqqjfp\x7F\x7Fx~8tjtlqh#lepzmlmzngfefbwpebulqfglswj`bosbdfWqbvmofpp#pfmgjmdofew!=?`lnP`lqBoo#wkfiRvfqz-wlvqjpw@obppj`ebopf!#Tjokfonpvavqapdfmvjmfajpklsp-psojw+dolabo#elooltpalgz#lemlnjmbo@lmwb`wpf`vobqofew#wl`kjfeoz.kjggfm.abmmfq?,oj=		-#Tkfm#jm#alwkgjpnjppF{solqfbotbzp#ujb#wkfpsb/]lotfoebqfqvojmd#bqqbmdf`bswbjmkjp#plmqvof#lekf#wllhjwpfoe/>3%bns8+`boofgpbnsofpwl#nbhf`ln,sbdNbqwjm#Hfmmfgzb``fswpevoo#lekbmgofgAfpjgfp,,..=?,baof#wlwbqdfwpfppfm`fkjn#wl#jwp#az#`lnnlm-njmfqbowl#wbhftbzp#wlp-lqd,obgujpfgsfmbowzpjnsof9je#wkfzOfwwfqpb#pklqwKfqafqwpwqjhfp#dqlvsp-ofmdwkeojdkwplufqobspoltoz#ofppfq#pl`jbo#?,s=	\n\njw#jmwlqbmhfg#qbwf#levo=	##bwwfnswsbjq#lenbhf#jwHlmwbhwBmwlmjlkbujmd#qbwjmdp#b`wjufpwqfbnpwqbssfg!*-`pp+klpwjofofbg#wlojwwof#dqlvsp/Sj`wvqf..=		#qltp>!#laif`wjmufqpf?ellwfq@vpwlnU=?_,p`qploujmd@kbnafqpobufqztlvmgfgtkfqfbp">#$vmgelq#boosbqwoz#.qjdkw9Bqbajbmab`hfg#`fmwvqzvmjw#lenlajof.Fvqlsf/jp#klnfqjph#legfpjqfg@ojmwlm`lpw#lebdf#le#af`lnf#mlmf#les%rvlw8Njggof#fbg$*X3@qjwj`ppwvgjlp=%`lsz8dqlvs!=bppfnaonbhjmd#sqfppfgtjgdfw-sp9!#<#qfavjowaz#plnfElqnfq#fgjwlqpgfobzfg@bmlmj`kbg#wkfsvpkjmd`obpp>!avw#bqfsbqwjboAbazolmalwwln#`bqqjfq@lnnbmgjwp#vpfBp#tjwk`lvqpfpb#wkjqggfmlwfpbopl#jmKlvpwlm13s{8!=b``vpfgglvaof#dlbo#leEbnlvp#*-ajmg+sqjfpwp#Lmojmfjm#Ivozpw#(#!d`lmpvowgf`jnbokfosevoqfujufgjp#ufqzq$($jswolpjmd#efnbofpjp#boplpwqjmdpgbzp#lebqqjuboevwvqf#?laif`welq`jmdPwqjmd+!#,=	\n\nkfqf#jpfm`lgfg-##Wkf#aboollmglmf#az,`lnnlmad`lolqobt#le#Jmgjbmbbuljgfgavw#wkf1s{#0s{irvfqz-bewfq#bsloj`z-nfm#bmgellwfq.>#wqvf8elq#vpfp`qffm-Jmgjbm#jnbdf#>ebnjoz/kwws9,,#%maps8gqjufqpfwfqmbopbnf#bpmlwj`fgujftfqp~*+*8	#jp#nlqfpfbplmpelqnfq#wkf#mftjp#ivpw`lmpfmw#Pfbq`ktbp#wkftkz#wkfpkjssfgaq=?aq=tjgwk9#kfjdkw>nbgf#le`vjpjmfjp#wkbwb#ufqz#Bgnjqbo#ej{fg8mlqnbo#NjppjlmSqfpp/#lmwbqjl`kbqpfwwqz#wl#jmubgfg>!wqvf!psb`jmdjp#nlpwb#nlqf#wlwboozeboo#le~*8	##jnnfmpfwjnf#jmpfw#lvwpbwjpezwl#ejmggltm#wlolw#le#Sobzfqpjm#Ivmfrvbmwvnmlw#wkfwjnf#wlgjpwbmwEjmmjpkpq`#>#+pjmdof#kfos#leDfqnbm#obt#bmgobafofgelqfpwp`llhjmdpsb`f!=kfbgfq.tfoo#bpPwbmofzaqjgdfp,dolabo@qlbwjb#Balvw#X3^8	##jw/#bmgdqlvsfgafjmd#b*xwkqltkf#nbgfojdkwfqfwkj`boEEEEEE!alwwln!ojhf#b#fnsolzpojuf#jmbp#pffmsqjmwfqnlpw#leva.ojmhqfif`wpbmg#vpfjnbdf!=pv``ffgeffgjmdMv`ofbqjmelqnbwl#kfosTlnfm$pMfjwkfqNf{j`bmsqlwfjm?wbaof#az#nbmzkfbowkzobtpvjwgfujpfg-svpk+xpfoofqppjnsoz#Wkqlvdk-`llhjf#Jnbdf+logfq!=vp-ip!=#Pjm`f#vmjufqpobqdfq#lsfm#wl"..#fmgojfp#jm$^*8	##nbqhfwtkl#jp#+!GLN@lnbmbdfglmf#elqwzsfle#Hjmdglnsqlejwpsqlslpfwl#pklt`fmwfq8nbgf#jwgqfppfgtfqf#jmnj{wvqfsqf`jpfbqjpjmdpq`#>#$nbhf#b#pf`vqfgAbswjpwulwjmd#	\n\nubq#Nbq`k#1dqft#vs@ojnbwf-qfnlufphjoofgtbz#wkf?,kfbg=eb`f#leb`wjmd#qjdkw!=wl#tlqhqfgv`fpkbp#kbgfqf`wfgpklt+*8b`wjlm>allh#lebm#bqfb>>#!kww?kfbgfq	?kwno=`lmelqneb`jmd#`llhjf-qfoz#lmklpwfg#-`vpwlnkf#tfmwavw#elqpsqfbg#Ebnjoz#b#nfbmplvw#wkfelqvnp-ellwbdf!=Nlajo@ofnfmwp!#jg>!bp#kjdkjmwfmpf..=?"..efnbof#jp#pffmjnsojfgpfw#wkfb#pwbwfbmg#kjpebpwfpwafpjgfpavwwlm\\alvmgfg!=?jnd#Jmelal{fufmwp/b#zlvmdbmg#bqfMbwjuf#`kfbsfqWjnflvwbmg#kbpfmdjmfptlm#wkf+nlpwozqjdkw9#ejmg#b#.alwwlnSqjm`f#bqfb#lenlqf#lepfbq`k\\mbwvqf/ofdboozsfqjlg/obmg#lelq#tjwkjmgv`fgsqlujmdnjppjofol`boozBdbjmpwwkf#tbzh%rvlw8s{8!=	svpkfg#babmglmmvnfqbo@fqwbjmJm#wkjpnlqf#jmlq#plnfmbnf#jpbmg/#jm`qltmfgJPAM#3.`qfbwfpL`wlafqnbz#mlw`fmwfq#obwf#jmGfefm`ffmb`wfgtjpk#wlaqlbgoz`llojmdlmolbg>jw-#Wkfqf`lufqNfnafqpkfjdkw#bppvnfp?kwno=	sflsof-jm#lmf#>tjmgltellwfq\\b#dllg#qfhobnblwkfqp/wl#wkjp\\`llhjfsbmfo!=Olmglm/gfejmfp`qvpkfgabswjpn`lbpwbopwbwvp#wjwof!#nluf#wlolpw#jmafwwfq#jnsojfpqjuboqzpfqufqp#PzpwfnSfqkbspfp#bmg#`lmwfmgeoltjmdobpwfg#qjpf#jmDfmfpjpujft#leqjpjmd#pffn#wlavw#jm#ab`hjmdkf#tjoodjufm#bdjujmd#`jwjfp-eolt#le#Obwfq#boo#avwKjdktbzlmoz#azpjdm#lekf#glfpgjeefqpabwwfqz%bns8obpjmdofpwkqfbwpjmwfdfqwbhf#lmqfevpfg`boofg#>VP%bnsPff#wkfmbwjufpaz#wkjppzpwfn-kfbg#le9klufq/ofpajbmpvqmbnfbmg#boo`lnnlm,kfbgfq\\\\sbqbnpKbqubqg,sj{fo-qfnlubopl#olmdqlof#leiljmwozphzp`qbVmj`lgfaq#,=	Bwobmwbmv`ofvp@lvmwz/svqfoz#`lvmw!=fbpjoz#avjog#blm`oj`hb#djufmsljmwfqk%rvlw8fufmwp#fopf#x	gjwjlmpmlt#wkf/#tjwk#nbm#tkllqd,Tfalmf#bmg`buboqzKf#gjfgpfbwwof33/333#xtjmgltkbuf#wlje+tjmgbmg#jwpplofoz#n%rvlw8qfmftfgGfwqljwbnlmdpwfjwkfq#wkfn#jmPfmbwlqVp?,b=?Hjmd#leEqbm`jp.sqlgv`kf#vpfgbqw#bmgkjn#bmgvpfg#azp`lqjmdbw#klnfwl#kbufqfobwfpjajojwzeb`wjlmAveebolojmh!=?tkbw#kfeqff#wl@jwz#le`lnf#jmpf`wlqp`lvmwfglmf#gbzmfqulvpprvbqf#~8je+dljm#tkbwjnd!#bojp#lmozpfbq`k,wvfpgbzollpfozPlolnlmpf{vbo#.#?b#kqnfgjvn!GL#MLW#Eqbm`f/tjwk#b#tbq#bmgpf`lmg#wbhf#b#=			nbqhfw-kjdktbzglmf#jm`wjujwz!obpw!=laojdfgqjpf#wl!vmgfejnbgf#wl#Fbqoz#sqbjpfgjm#jwp#elq#kjpbwkofwfIvsjwfqZbkll"#wfqnfg#pl#nbmzqfbooz#p-#Wkf#b#tlnbm<ubovf>gjqf`w#qjdkw!#aj`z`ofb`jmd>!gbz#bmgpwbwjmdQbwkfq/kjdkfq#Leej`f#bqf#mltwjnfp/#tkfm#b#sbz#elqlm#wkjp.ojmh!=8alqgfqbqlvmg#bmmvbo#wkf#Mftsvw#wkf-`ln!#wbhjm#wlb#aqjfe+jm#wkfdqlvsp-8#tjgwkfmyznfppjnsof#jm#obwfxqfwvqmwkfqbszb#sljmwabmmjmdjmhp!=	+*8!#qfb#sob`f_v330@bbalvw#bwq=	\n\n``lvmw#djufp#b?P@QJSWQbjotbzwkfnfp,wlloal{AzJg+!{kvnbmp/tbw`kfpjm#plnf#je#+tj`lnjmd#elqnbwp#Vmgfq#avw#kbpkbmgfg#nbgf#azwkbm#jmefbq#legfmlwfg,jeqbnfofew#jmulowbdfjm#fb`kb%rvlw8abpf#leJm#nbmzvmgfqdlqfdjnfpb`wjlm#?,s=	?vpwlnUb8%dw8?,jnslqwplq#wkbwnlpwoz#%bns8qf#pjyf>!?,b=?,kb#`obppsbppjufKlpw#>#TkfwkfqefqwjofUbqjlvp>X^8+ev`bnfqbp,=?,wg=b`wp#bpJm#plnf=		?"lqdbmjp#?aq#,=Afjijmd`bwbo/Lgfvwp`kfvqlsfvfvphbqbdbfjodfpufmphbfpsb/]bnfmpbifvpvbqjlwqbabiln/E{j`ls/Mdjmbpjfnsqfpjpwfnbl`wvaqfgvqbmwfb/]bgjqfnsqfpbnlnfmwlmvfpwqlsqjnfqbwqbu/Epdqb`jbpmvfpwqbsql`fplfpwbglp`bojgbgsfqplmbm/Vnfqlb`vfqgln/Vpj`bnjfnaqllefqwbpbodvmlpsb/Apfpfifnsolgfqf`klbgfn/Mpsqjubglbdqfdbqfmob`fpslpjaofklwfofppfujoobsqjnfql/Vowjnlfufmwlpbq`kjul`vowvqbnvifqfpfmwqbgbbmvm`jlfnabqdlnfq`bgldqbmgfpfpwvgjlnfilqfpefaqfqlgjpf/]lwvqjpnl`/_gjdlslqwbgbfpsb`jlebnjojbbmwlmjlsfqnjwfdvbqgbqbodvmbpsqf`jlpbodvjfmpfmwjglujpjwbpw/Awvol`lml`fqpfdvmgl`lmpfileqbm`jbnjmvwlppfdvmgbwfmfnlpfef`wlpn/Mobdbpfpj/_mqfujpwbdqbmbgb`lnsqbqjmdqfpldbq`/Abb``j/_mf`vbglqrvjfmfpjm`ovplgfafq/Mnbwfqjbklnaqfpnvfpwqbslgq/Abnb/]bmb/Vowjnbfpwbnlplej`jbowbnajfmmjmd/Vmpbovglpslgfnlpnfilqbqslpjwjlmavpjmfppklnfsbdfpf`vqjwzobmdvbdfpwbmgbqg`bnsbjdmefbwvqfp`bwfdlqzf{wfqmbo`kjogqfmqfpfqufgqfpfbq`kf{`kbmdfebulqjwfwfnsobwfnjojwbqzjmgvpwqzpfquj`fpnbwfqjbosqlgv`wpy.jmgf{9`lnnfmwpplewtbqf`lnsofwf`bofmgbqsobwelqnbqwj`ofpqfrvjqfgnlufnfmwrvfpwjlmavjogjmdslojwj`pslppjaofqfojdjlmskzpj`boeffgab`hqfdjpwfqsj`wvqfpgjpbaofgsqlwl`lobvgjfm`fpfwwjmdpb`wjujwzfofnfmwpofbqmjmdbmzwkjmdbapwqb`wsqldqfpplufqujftnbdbyjmff`lmlnj`wqbjmjmdsqfppvqfubqjlvp#?pwqlmd=sqlsfqwzpklssjmdwldfwkfqbgubm`fgafkbujlqgltmolbgefbwvqfgellwaboopfof`wfgObmdvbdfgjpwbm`fqfnfnafqwqb`hjmdsbpptlqgnlgjejfgpwvgfmwpgjqf`wozejdkwjmdmlqwkfqmgbwbabpfefpwjuboaqfbhjmdol`bwjlmjmwfqmfwgqlsgltmsqb`wj`ffujgfm`fevm`wjlmnbqqjbdfqfpslmpfsqlaofnpmfdbwjufsqldqbnpbmbozpjpqfofbpfgabmmfq!=svq`kbpfsloj`jfpqfdjlmbo`qfbwjufbqdvnfmwallhnbqhqfefqqfq`kfnj`bogjujpjlm`booab`hpfsbqbwfsqlif`wp`lmeoj`wkbqgtbqfjmwfqfpwgfojufqznlvmwbjmlawbjmfg>#ebopf8elq+ubq#b``fswfg`bsb`jwz`lnsvwfqjgfmwjwzbjq`qbewfnsolzfgsqlslpfgglnfpwj`jm`ovgfpsqlujgfgklpsjwboufqwj`bo`loobspfbssqlb`ksbqwmfqpoldl!=?bgbvdkwfqbvwklq!#`vowvqboebnjojfp,jnbdfp,bppfnaozsltfqevowfb`kjmdejmjpkfggjpwqj`w`qjwj`bo`dj.ajm,svqslpfpqfrvjqfpfof`wjlmaf`lnjmdsqlujgfpb`bgfnj`f{fq`jpfb`wvbooznfgj`jmf`lmpwbmwb``jgfmwNbdbyjmfgl`vnfmwpwbqwjmdalwwln!=lapfqufg9#%rvlw8f{wfmgfgsqfujlvpPlewtbqf`vpwlnfqgf`jpjlmpwqfmdwkgfwbjofgpojdkwozsobmmjmdwf{wbqfb`vqqfm`zfufqzlmfpwqbjdkwwqbmpefqslpjwjufsqlgv`fgkfqjwbdfpkjssjmdbaplovwfqf`fjufgqfofubmwavwwlm!#ujlofm`fbmztkfqfafmfejwpobvm`kfgqf`fmwozboojbm`felooltfgnvowjsofavoofwjmjm`ovgfgl``vqqfgjmwfqmbo\'+wkjp*-qfsvaoj`=?wq=?wg`lmdqfppqf`lqgfgvowjnbwfplovwjlm?vo#jg>!gjp`lufqKlnf?,b=tfapjwfpmfwtlqhpbowklvdkfmwjqfoznfnlqjbonfppbdfp`lmwjmvfb`wjuf!=plnftkbwuj`wlqjbTfpwfqm##wjwof>!Ol`bwjlm`lmwqb`wujpjwlqpGltmolbgtjwklvw#qjdkw!=	nfbpvqfptjgwk#>#ubqjbaofjmuloufgujqdjmjbmlqnboozkbssfmfgb``lvmwppwbmgjmdmbwjlmboQfdjpwfqsqfsbqfg`lmwqlopb``vqbwfajqwkgbzpwqbwfdzleej`jbodqbskj`p`qjnjmboslppjaoz`lmpvnfqSfqplmbopsfbhjmdubojgbwfb`kjfufg-isd!#,=nb`kjmfp?,k1=	##hfztlqgpeqjfmgozaqlwkfqp`lnajmfglqjdjmbo`lnslpfgf{sf`wfgbgfrvbwfsbhjpwbmeloolt!#ubovbaof?,obafo=qfobwjufaqjmdjmdjm`qfbpfdlufqmlqsovdjmp,Ojpw#le#Kfbgfq!=!#mbnf>!#+%rvlw8dqbgvbwf?,kfbg=	`lnnfq`fnbobzpjbgjqf`wlqnbjmwbjm8kfjdkw9p`kfgvof`kbmdjmdab`h#wl#`bwkloj`sbwwfqmp`lolq9# dqfbwfpwpvssojfpqfojbaof?,vo=	\n\n?pfof`w#`jwjyfmp`olwkjmdtbw`kjmd?oj#jg>!psf`jej``bqqzjmdpfmwfm`f?`fmwfq=`lmwqbpwwkjmhjmd`bw`k+f*plvwkfqmNj`kbfo#nfq`kbmw`bqlvpfosbggjmd9jmwfqjlq-psojw+!ojybwjlmL`wlafq#*xqfwvqmjnsqlufg..%dw8		`lufqbdf`kbjqnbm-smd!#,=pvaif`wpQj`kbqg#tkbwfufqsqlabaozqf`lufqzabpfabooivgdnfmw`lmmf`w--`pp!#,=#tfapjwfqfslqwfggfebvow!,=?,b=	fof`wqj`p`lwobmg`qfbwjlmrvbmwjwz-#JPAM#3gjg#mlw#jmpwbm`f.pfbq`k.!#obmd>!psfbhfqp@lnsvwfq`lmwbjmpbq`kjufpnjmjpwfqqfb`wjlmgjp`lvmwJwbojbml`qjwfqjbpwqlmdoz9#$kwws9$p`qjsw$`lufqjmdleefqjmdbssfbqfgAqjwjpk#jgfmwjezEb`fallhmvnfqlvpufkj`ofp`lm`fqmpBnfqj`bmkbmgojmdgju#jg>!Tjoojbn#sqlujgfq\\`lmwfmwb``vqb`zpf`wjlm#bmgfqplmeof{jaof@bwfdlqzobtqfm`f?p`qjsw=obzlvw>!bssqlufg#nb{jnvnkfbgfq!=?,wbaof=Pfquj`fpkbnjowlm`vqqfmw#`bmbgjbm`kbmmfop,wkfnfp,,bqwj`oflswjlmboslqwvdboubovf>!!jmwfqubotjqfofppfmwjwofgbdfm`jfpPfbq`k!#nfbpvqfgwklvpbmgpsfmgjmd%kfoojs8mft#Gbwf!#pjyf>!sbdfMbnfnjggof!#!#,=?,b=kjggfm!=pfrvfm`fsfqplmbolufqeoltlsjmjlmpjoojmljpojmhp!=	\n?wjwof=ufqpjlmppbwvqgbzwfqnjmbojwfnsqlsfmdjmffqpf`wjlmpgfpjdmfqsqlslpbo>!ebopf!Fpsb/]loqfofbpfppvanjw!#fq%rvlw8bggjwjlmpznswlnplqjfmwfgqfplvq`fqjdkw!=?sofbpvqfpwbwjlmpkjpwlqz-ofbujmd##alqgfq>`lmwfmwp`fmwfq!=-		Plnf#gjqf`wfgpvjwbaofavodbqjb-pklt+*8gfpjdmfgDfmfqbo#`lm`fswpF{bnsofptjoojbnpLqjdjmbo!=?psbm=pfbq`k!=lsfqbwlqqfrvfpwpb#%rvlw8booltjmdGl`vnfmwqfujpjlm-#		Wkf#zlvqpfoe@lmwb`w#nj`kjdbmFmdojpk#`lovnajbsqjlqjwzsqjmwjmdgqjmhjmdeb`jojwzqfwvqmfg@lmwfmw#leej`fqpQvppjbm#dfmfqbwf.;;6:.2!jmgj`bwfebnjojbq#rvbojwznbqdjm93#`lmwfmwujftslqw`lmwb`wp.wjwof!=slqwbaof-ofmdwk#fojdjaofjmuloufpbwobmwj`lmolbg>!gfebvow-pvssojfgsbznfmwpdolppbqz		Bewfq#dvjgbm`f?,wg=?wgfm`lgjmdnjggof!=`bnf#wl#gjpsobzpp`lwwjpkilmbwkbmnbilqjwztjgdfwp-`ojmj`bowkbjobmgwfb`kfqp?kfbg=	\nbeef`wfgpvsslqwpsljmwfq8wlPwqjmd?,pnboo=lhobklnbtjoo#af#jmufpwlq3!#bow>!klojgbzpQfplvq`foj`fmpfg#+tkj`k#-#Bewfq#`lmpjgfqujpjwjmdf{solqfqsqjnbqz#pfbq`k!#bmgqljg!rvj`hoz#nffwjmdpfpwjnbwf8qfwvqm#8`lolq9 #kfjdkw>bssqlubo/#%rvlw8#`kf`hfg-njm-ip!nbdmfwj`=?,b=?,kelqf`bpw-#Tkjof#wkvqpgbzgufqwjpf%fb`vwf8kbp@obppfubovbwflqgfqjmdf{jpwjmdsbwjfmwp#Lmojmf#`lolqbglLswjlmp!`bnsafoo?"..#fmg?,psbm=??aq#,=	\\slsvsp\x7Fp`jfm`fp/%rvlw8#rvbojwz#Tjmgltp#bppjdmfgkfjdkw9#?a#`obppof%rvlw8#ubovf>!#@lnsbmzf{bnsofp?jeqbnf#afojfufpsqfpfmwpnbqpkboosbqw#le#sqlsfqoz*-		Wkf#wb{lmlnznv`k#le#?,psbm=	!#gbwb.pqwvdv/Fpp`qlooWl#sqlif`w?kfbg=	bwwlqmfzfnskbpjppslmplqpebm`zal{tlqog$p#tjogojef`kf`hfg>pfppjlmpsqldqbnns{8elmw.#Sqlif`wilvqmbopafojfufgub`bwjlmwklnsplmojdkwjmdbmg#wkf#psf`jbo#alqgfq>3`kf`hjmd?,walgz=?avwwlm#@lnsofwf`ofbqej{	?kfbg=	bqwj`of#?pf`wjlmejmgjmdpqlof#jm#slsvobq##L`wlafqtfapjwf#f{slpvqfvpfg#wl##`kbmdfplsfqbwfg`oj`hjmdfmwfqjmd`lnnbmgpjmelqnfg#mvnafqp##?,gju=`qfbwjmdlmPvanjwnbqzobmg`loofdfpbmbozwj`ojpwjmdp`lmwb`w-olddfgJmbgujplqzpjaojmdp`lmwfmw!p%rvlw8*p-#Wkjp#sb`hbdfp`kf`hal{pvddfpwpsqfdmbmwwlnlqqltpsb`jmd>j`lm-smdibsbmfpf`lgfabpfavwwlm!=dbnaojmdpv`k#bp#/#tkjof#?,psbm=#njpplvqjpslqwjmdwls92s{#-?,psbm=wfmpjlmptjgwk>!1obyzolbgmlufnafqvpfg#jm#kfjdkw>!`qjsw!=	%maps8?,?wq=?wg#kfjdkw91,sqlgv`w`lvmwqz#jm`ovgf#ellwfq!#%ow8"..#wjwof!=?,irvfqz-?,elqn=	+\vBl\bQ\x7F*+\vUmGx*kqubwphjjwbojbmlqln/Nm(ow/Pqh/Kf4K4]4C5dwbnaj/Emmlwj`jbpnfmpbifpsfqplmbpgfqf`klpmb`jlmbopfquj`jl`lmwb`wlvpvbqjlpsqldqbnbdlajfqmlfnsqfpbpbmvm`jlpubofm`jb`lolnajbgfpsv/Epgfslqwfpsqlzf`wlsqlgv`wls/Vaoj`lmlplwqlpkjpwlqjbsqfpfmwfnjoolmfpnfgjbmwfsqfdvmwbbmwfqjlqqf`vqplpsqlaofnbpbmwjbdlmvfpwqlplsjmj/_mjnsqjnjqnjfmwqbpbn/Eqj`bufmgfglqpl`jfgbgqfpsf`wlqfbojybqqfdjpwqlsbobaqbpjmwfq/Epfmwlm`fpfpsf`jbonjfnaqlpqfbojgbg`/_qglabybqbdlybs/Mdjmbppl`jbofpaolrvfbqdfpwj/_mborvjofqpjpwfnbp`jfm`jbp`lnsofwlufqpj/_m`lnsofwbfpwvgjlps/Vaoj`blaifwjulboj`bmwfavp`bglq`bmwjgbgfmwqbgbpb``jlmfpbq`kjulppvsfqjlqnbzlq/Abbofnbmjbevm`j/_m/Vowjnlpkb`jfmglbrvfoolpfgj`j/_mefqmbmglbnajfmwfeb`fallhmvfpwqbp`ojfmwfpsql`fplpabpwbmwfsqfpfmwbqfslqwbq`lmdqfplsvaoj`bq`lnfq`jl`lmwqbwli/_ufmfpgjpwqjwlw/E`mj`b`lmivmwlfmfqd/Abwqbabibqbpwvqjbpqf`jfmwfvwjojybqalofw/Ampboubglq`lqqf`wbwqbabilpsqjnfqlpmfdl`jlpojafqwbggfwboofpsbmwboobsq/_{jnlbonfq/Abbmjnbofprvj/Emfp`lqby/_mpf``j/_mavp`bmglls`jlmfpf{wfqjlq`lm`fswlwlgbu/Abdbofq/Abfp`qjajqnfgj`jmboj`fm`jb`lmpvowbbpsf`wlp`q/Awj`bg/_obqfpivpwj`jbgfafq/Mmsfq/Alglmf`fpjwbnbmwfmfqsfrvf/]lqf`jajgbwqjavmbowfmfqjef`bm`j/_m`bmbqjbpgfp`bqdbgjufqplpnboolq`bqfrvjfqfw/E`mj`lgfafq/Abujujfmgbejmbmybpbgfobmwfevm`jlmb`lmpfilpgje/A`jo`jvgbgfpbmwjdvbpbubmybgbw/Eqnjmlvmjgbgfpp/Mm`kfy`bnsb/]bplewlmj`qfujpwbp`lmwjfmfpf`wlqfpnlnfmwlpeb`vowbg`q/Egjwlgjufqpbppvsvfpwleb`wlqfppfdvmglpsfrvf/]b<_<R<X<\\<Y=m<W<T<Y=m=n=`<]=g<W<R<]=g=n=`=a=n<R<P<y=m<W<T=n<R<_<R<P<Y<Q=c<^=m<Y=i=a=n<R<U<X<\\<Z<Y<]=g<W<T<_<R<X=o<X<Y<Q=`=a=n<R=n<]=g<W<\\=m<Y<]=c<R<X<T<Q=m<Y<]<Y<Q<\\<X<R=m<\\<U=n=h<R=n<R<Q<Y<_<R=m<^<R<T=m<^<R<U<T<_=l=g=n<R<Z<Y<^=m<Y<P=m<^<R=b<W<T=d=`=a=n<T=i<S<R<V<\\<X<Q<Y<U<X<R<P<\\<P<T=l<\\<W<T<]<R=n<Y<P=o=i<R=n=c<X<^=o=i=m<Y=n<T<W=b<X<T<X<Y<W<R<P<T=l<Y=n<Y<]=c=m<^<R<Y<^<T<X<Y=k<Y<_<R=a=n<T<P=m=k<Y=n=n<Y<P=g=j<Y<Q=g=m=n<\\<W<^<Y<X=`=n<Y<P<Y<^<R<X=g=n<Y<]<Y<^=g=d<Y<Q<\\<P<T=n<T<S<\\=n<R<P=o<S=l<\\<^<W<T=j<\\<R<X<Q<\\<_<R<X=g<[<Q<\\=b<P<R<_=o<X=l=o<_<^=m<Y<U<T<X<Y=n<V<T<Q<R<R<X<Q<R<X<Y<W<\\<X<Y<W<Y=m=l<R<V<T=b<Q=c<^<Y=m=`<y=m=n=`=l<\\<[<\\<Q<\\=d<T4K5h5h5k4K5h4F5f4@5i5f4U4B4K4Y4E4K5h4\\5f4U5h5f5k4@4C5f4C4K5h4N5j4K5h4]4C4F4A5o5i4Y5m4A4E5o4K5j4F4K5h5h5f5f5o5d5j4X4D5o4E5m5f5k4K4D5j4K4F4A5d4K4M4O5o4G4]4B5h4K5h4K5h4A4D4C5h5f5h4C4]5d4_4K4Z4V4[4F5o5d5j5k5j4K5o4_4K4A4E5j4K4C5f4K5h4[4D4U5h5f5o4X5o4]4K5f5i5o5j5i5j5k4K4X4]5o4E4]4J5f4_5j4X5f4[5i4K4\\4K4K5h5m5j4X4D4K4D4F4U4D4]4]4A5i4E5o4K5m4E5f5n5d5h5i4]5o4^5o5h5i4E4O4A5i4C5n5h4D5f5f4U5j5f4Y5d4]4E4[4]5f5n4X4K4]5o4@5d4K5h4O4B4]5e5i4U5j4K4K4D4A4G4U4]5d4Z4D4X5o5h5i4_4@5h4D5j4K5j4B4K5h4C5o4F4K4D5o5h5f4E4D4C5d5j4O5f4Z4K5f5d4@4C5m4]5f5n5o4F4D4F4O5m4Z5h5i4[4D4B4K5o4G4]4D4K4]5o4K5m4Z5h4K4A5h5e5j5m4_5k4O5f4K5i4]4C5d4C4O5j5k4K4C5f5j4K4K5h4K5j5i4U4]4Z4F4U5h5i4C4K4B5h5i5i5o5j\x07\x07\x07\x07\0\x07\x07\0\v\n	\b\r\f\f\r\b	\n\v\x1B\x1B\0\v\v\v\v\0\x07qfplvq`fp`lvmwqjfprvfpwjlmpfrvjsnfmw`lnnvmjwzbubjobaofkjdkojdkwGWG,{kwnonbqhfwjmdhmltofgdfplnfwkjmd`lmwbjmfqgjqf`wjlmpvap`qjafbgufqwjpf`kbqb`wfq!#ubovf>!?,pfof`w=Bvpwqbojb!#`obpp>!pjwvbwjlmbvwklqjwzelooltjmdsqjnbqjozlsfqbwjlm`kboofmdfgfufolsfgbmlmznlvpevm`wjlm#evm`wjlmp`lnsbmjfppwqv`wvqfbdqffnfmw!#wjwof>!slwfmwjbofgv`bwjlmbqdvnfmwppf`lmgbqz`lszqjdkwobmdvbdfpf{`ovpjuf`lmgjwjlm?,elqn=	pwbwfnfmwbwwfmwjlmAjldqbskz~#fopf#x	plovwjlmptkfm#wkf#Bmbozwj`pwfnsobwfpgbmdfqlvppbwfoojwfgl`vnfmwpsvaojpkfqjnslqwbmwsqlwlwzsfjmeovfm`f%qbrvl8?,feef`wjufdfmfqboozwqbmpelqnafbvwjevowqbmpslqwlqdbmjyfgsvaojpkfgsqlnjmfmwvmwjo#wkfwkvnambjoMbwjlmbo#-el`vp+*8lufq#wkf#njdqbwjlmbmmlvm`fgellwfq!=	f{`fswjlmofpp#wkbmf{sfmpjufelqnbwjlmeqbnftlqhwfqqjwlqzmgj`bwjlm`vqqfmwoz`obppMbnf`qjwj`jpnwqbgjwjlmfopftkfqfBof{bmgfqbssljmwfgnbwfqjbopaqlbg`bpwnfmwjlmfgbeejojbwf?,lswjlm=wqfbwnfmwgjeefqfmw,gfebvow-Sqfpjgfmwlm`oj`h>!ajldqbskzlwkfqtjpfsfqnbmfmwEqbm/KbjpKlooztllgf{sbmpjlmpwbmgbqgp?,pwzof=	qfgv`wjlmGf`fnafq#sqfefqqfg@bnaqjgdflsslmfmwpAvpjmfpp#`lmevpjlm=	?wjwof=sqfpfmwfgf{sobjmfgglfp#mlw#tlqogtjgfjmwfqeb`fslpjwjlmpmftpsbsfq?,wbaof=	nlvmwbjmpojhf#wkf#fppfmwjboejmbm`jbopfof`wjlmb`wjlm>!,babmglmfgFgv`bwjlmsbqpfJmw+pwbajojwzvmbaof#wl?,wjwof=	qfobwjlmpMlwf#wkbwfeej`jfmwsfqelqnfgwtl#zfbqpPjm`f#wkfwkfqfelqftqbssfq!=bowfqmbwfjm`qfbpfgAbwwof#lesfq`fjufgwqzjmd#wlmf`fppbqzslqwqbzfgfof`wjlmpFojybafwk?,jeqbnf=gjp`lufqzjmpvqbm`fp-ofmdwk8ofdfmgbqzDfldqbskz`bmgjgbwf`lqslqbwfplnfwjnfppfquj`fp-jmkfqjwfg?,pwqlmd=@lnnvmjwzqfojdjlvpol`bwjlmp@lnnjwwffavjogjmdpwkf#tlqogml#olmdfqafdjmmjmdqfefqfm`f`bmmlw#afeqfrvfm`zwzsj`boozjmwl#wkf#qfobwjuf8qf`lqgjmdsqfpjgfmwjmjwjboozwf`kmjrvfwkf#lwkfqjw#`bm#aff{jpwfm`fvmgfqojmfwkjp#wjnfwfofsklmfjwfnp`lsfsqb`wj`fpbgubmwbdf*8qfwvqm#Elq#lwkfqsqlujgjmdgfnl`qb`zalwk#wkf#f{wfmpjufpveefqjmdpvsslqwfg`lnsvwfqp#evm`wjlmsqb`wj`bopbjg#wkbwjw#nbz#afFmdojpk?,eqln#wkf#p`kfgvofggltmolbgp?,obafo=	pvpsf`wfgnbqdjm9#3psjqjwvbo?,kfbg=		nj`qlplewdqbgvboozgjp`vppfgkf#af`bnff{f`vwjufirvfqz-ipklvpfklog`lmejqnfgsvq`kbpfgojwfqboozgfpwqlzfgvs#wl#wkfubqjbwjlmqfnbjmjmdjw#jp#mlw`fmwvqjfpIbsbmfpf#bnlmd#wkf`lnsofwfgbodlqjwknjmwfqfpwpqfafoojlmvmgfejmfgfm`lvqbdfqfpjybaofjmuloujmdpfmpjwjufvmjufqpbosqlujpjlm+bowklvdkefbwvqjmd`lmgv`wfg*/#tkj`k#`lmwjmvfg.kfbgfq!=Efaqvbqz#mvnfqlvp#lufqeolt9`lnslmfmweqbdnfmwpf{`foofmw`lopsbm>!wf`kmj`bomfbq#wkf#Bgubm`fg#plvq`f#lef{sqfppfgKlmd#Hlmd#Eb`fallhnvowjsof#nf`kbmjpnfofubwjlmleefmpjuf?,elqn=	\npslmplqfggl`vnfmw-lq#%rvlw8wkfqf#bqfwklpf#tklnlufnfmwpsql`fppfpgjeej`vowpvanjwwfgqf`lnnfmg`lmujm`fgsqlnlwjmd!#tjgwk>!-qfsob`f+`obppj`bo`lbojwjlmkjp#ejqpwgf`jpjlmpbppjpwbmwjmgj`bwfgfulovwjlm.tqbssfq!fmlvdk#wlbolmd#wkfgfojufqfg..=	?"..Bnfqj`bm#sqlwf`wfgMlufnafq#?,pwzof=?evqmjwvqfJmwfqmfw##lmaovq>!pvpsfmgfgqf`jsjfmwabpfg#lm#Nlqflufq/balojpkfg`loof`wfgtfqf#nbgffnlwjlmbofnfqdfm`zmbqqbwjufbgul`bwfps{8alqgfq`lnnjwwfggjq>!owq!fnsolzffpqfpfbq`k-#pfof`wfgpv``fpplq`vpwlnfqpgjpsobzfgPfswfnafqbgg@obpp+Eb`fallh#pvddfpwfgbmg#obwfqlsfqbwjmdfobalqbwfPlnfwjnfpJmpwjwvwf`fqwbjmozjmpwboofgelooltfqpIfqvpbofnwkfz#kbuf`lnsvwjmddfmfqbwfgsqlujm`fpdvbqbmwffbqajwqbqzqf`ldmjyftbmwfg#wls{8tjgwk9wkflqz#leafkbujlvqTkjof#wkffpwjnbwfgafdbm#wl#jw#af`bnfnbdmjwvgfnvpw#kbufnlqf#wkbmGjqf`wlqzf{wfmpjlmpf`qfwbqzmbwvqboozl``vqqjmdubqjbaofpdjufm#wkfsobwelqn-?,obafo=?ebjofg#wl`lnslvmgphjmgp#le#pl`jfwjfpbolmdpjgf#..%dw8		plvwktfpwwkf#qjdkwqbgjbwjlmnbz#kbuf#vmfp`bsf+pslhfm#jm!#kqfe>!,sqldqbnnflmoz#wkf#`lnf#eqlngjqf`wlqzavqjfg#jmb#pjnjobqwkfz#tfqf?,elmw=?,Mlqtfdjbmpsf`jejfgsqlgv`jmdsbppfmdfq+mft#Gbwfwfnslqbqzej`wjlmboBewfq#wkffrvbwjlmpgltmolbg-qfdvobqozgfufolsfqbaluf#wkfojmhfg#wlskfmlnfmbsfqjlg#lewllowjs!=pvapwbm`fbvwlnbwj`bpsf`w#leBnlmd#wkf`lmmf`wfgfpwjnbwfpBjq#Elq`fpzpwfn#lelaif`wjufjnnfgjbwfnbhjmd#jwsbjmwjmdp`lmrvfqfgbqf#pwjoosql`fgvqfdqltwk#lekfbgfg#azFvqlsfbm#gjujpjlmpnlof`vofpeqbm`kjpfjmwfmwjlmbwwqb`wfg`kjogkllgbopl#vpfggfgj`bwfgpjmdbslqfgfdqff#leebwkfq#le`lmeoj`wp?,b=?,s=	`bnf#eqlntfqf#vpfgmlwf#wkbwqf`fjujmdF{f`vwjuffufm#nlqfb``fpp#wl`lnnbmgfqSlojwj`bonvpj`jbmpgfoj`jlvpsqjplmfqpbgufmw#leVWE.;!#,=?"X@GBWBX!=@lmwb`wPlvwkfqm#ad`lolq>!pfqjfp#le-#Jw#tbp#jm#Fvqlsfsfqnjwwfgubojgbwf-bssfbqjmdleej`jboppfqjlvpoz.obmdvbdfjmjwjbwfgf{wfmgjmdolmd.wfqnjmeobwjlmpv`k#wkbwdfw@llhjfnbqhfg#az?,avwwlm=jnsofnfmwavw#jw#jpjm`qfbpfpgltm#wkf#qfrvjqjmdgfsfmgfmw..=	?"..#jmwfqujftTjwk#wkf#`lsjfp#le`lmpfmpvptbp#avjowUfmfyvfob+elqnfqozwkf#pwbwfsfqplmmfopwqbwfdj`ebulvq#lejmufmwjlmTjhjsfgjb`lmwjmfmwujqwvbooztkj`k#tbpsqjm`jsof@lnsofwf#jgfmwj`bopklt#wkbwsqjnjwjufbtbz#eqlnnlof`vobqsqf`jpfozgjpploufgVmgfq#wkfufqpjlm>!=%maps8?,Jw#jp#wkf#Wkjp#jp#tjoo#kbuflqdbmjpnpplnf#wjnfEqjfgqj`ktbp#ejqpwwkf#lmoz#eb`w#wkbwelqn#jg>!sqf`fgjmdWf`kmj`boskzpj`jpwl``vqp#jmmbujdbwlqpf`wjlm!=psbm#jg>!plvdkw#wlafolt#wkfpvqujujmd~?,pwzof=kjp#gfbwkbp#jm#wkf`bvpfg#azsbqwjboozf{jpwjmd#vpjmd#wkftbp#djufmb#ojpw#leofufop#lemlwjlm#leLeej`jbo#gjpnjppfgp`jfmwjpwqfpfnaofpgvsoj`bwff{solpjufqf`lufqfgboo#lwkfqdboofqjfpxsbggjmd9sflsof#leqfdjlm#lebggqfppfpbppl`jbwfjnd#bow>!jm#nlgfqmpklvog#afnfwklg#leqfslqwjmdwjnfpwbnsmffgfg#wlwkf#Dqfbwqfdbqgjmdpffnfg#wlujftfg#bpjnsb`w#lmjgfb#wkbwwkf#Tlqogkfjdkw#lef{sbmgjmdWkfpf#bqf`vqqfmw!=`bqfevooznbjmwbjmp`kbqdf#le@obppj`bobggqfppfgsqfgj`wfgltmfqpkjs?gju#jg>!qjdkw!=	qfpjgfm`fofbuf#wkf`lmwfmw!=bqf#lewfm##~*+*8	sqlabaoz#Sqlefpplq.avwwlm!#qfpslmgfgpbzp#wkbwkbg#wl#afsob`fg#jmKvmdbqjbmpwbwvp#lepfqufp#bpVmjufqpbof{f`vwjlmbddqfdbwfelq#tkj`kjmef`wjlmbdqffg#wlkltfufq/#slsvobq!=sob`fg#lm`lmpwqv`wfof`wlqbopznalo#lejm`ovgjmdqfwvqm#wlbq`kjwf`w@kqjpwjbmsqfujlvp#ojujmd#jmfbpjfq#wlsqlefpplq	%ow8"..#feef`w#lebmbozwj`ptbp#wbhfmtkfqf#wkfwllh#lufqafojfe#jmBeqjhbbmpbp#ebq#bpsqfufmwfgtlqh#tjwkb#psf`jbo?ejfogpfw@kqjpwnbpQfwqjfufg		Jm#wkf#ab`h#jmwlmlqwkfbpwnbdbyjmfp=?pwqlmd=`lnnjwwffdlufqmjmddqlvsp#lepwlqfg#jmfpwbaojpkb#dfmfqbojwp#ejqpwwkfjq#ltmslsvobwfgbm#laif`w@bqjaafbmboolt#wkfgjpwqj`wptjp`lmpjmol`bwjlm-8#tjgwk9#jmkbajwfgPl`jbojpwIbmvbqz#2?,ellwfq=pjnjobqoz`klj`f#lewkf#pbnf#psf`jej`#avpjmfpp#Wkf#ejqpw-ofmdwk8#gfpjqf#wlgfbo#tjwkpjm`f#wkfvpfqBdfmw`lm`fjufgjmgf{-sksbp#%rvlw8fmdbdf#jmqf`fmwoz/eft#zfbqptfqf#bopl	?kfbg=	?fgjwfg#azbqf#hmltm`jwjfp#jmb``fpphfz`lmgfnmfgbopl#kbufpfquj`fp/ebnjoz#leP`kllo#le`lmufqwfgmbwvqf#le#obmdvbdfnjmjpwfqp?,laif`w=wkfqf#jp#b#slsvobqpfrvfm`fpbgul`bwfgWkfz#tfqfbmz#lwkfqol`bwjlm>fmwfq#wkfnv`k#nlqfqfeof`wfgtbp#mbnfglqjdjmbo#b#wzsj`botkfm#wkfzfmdjmffqp`lvog#mlwqfpjgfmwptfgmfpgbzwkf#wkjqg#sqlgv`wpIbmvbqz#1tkbw#wkfzb#`fqwbjmqfb`wjlmpsql`fpplqbewfq#kjpwkf#obpw#`lmwbjmfg!=?,gju=	?,b=?,wg=gfsfmg#lmpfbq`k!=	sjf`fp#le`lnsfwjmdQfefqfm`fwfmmfppfftkj`k#kbp#ufqpjlm>?,psbm=#??,kfbgfq=djufp#wkfkjpwlqjbmubovf>!!=sbggjmd93ujft#wkbwwldfwkfq/wkf#nlpw#tbp#elvmgpvapfw#lebwwb`h#lm`kjogqfm/sljmwp#lesfqplmbo#slpjwjlm9boofdfgoz@ofufobmgtbp#obwfqbmg#bewfqbqf#djufmtbp#pwjoop`qloojmdgfpjdm#lenbhfp#wkfnv`k#ofppBnfqj`bmp-		Bewfq#/#avw#wkfNvpfvn#leolvjpjbmb+eqln#wkfnjmmfplwbsbqwj`ofpb#sql`fppGlnjmj`bmulovnf#leqfwvqmjmdgfefmpjuf33s{\x7Fqjdknbgf#eqlnnlvpflufq!#pwzof>!pwbwfp#le+tkj`k#jp`lmwjmvfpEqbm`jp`lavjogjmd#tjwklvw#btjwk#plnftkl#tlvogb#elqn#leb#sbqw#leafelqf#jwhmltm#bp##Pfquj`fpol`bwjlm#bmg#lewfmnfbpvqjmdbmg#jw#jpsbsfqab`hubovfp#le	?wjwof=>#tjmglt-gfwfqnjmffq%rvlw8#sobzfg#azbmg#fbqoz?,`fmwfq=eqln#wkjpwkf#wkqffsltfq#bmgle#%rvlw8jmmfqKWNO?b#kqfe>!z9jmojmf8@kvq`k#lewkf#fufmwufqz#kjdkleej`jbo#.kfjdkw9#`lmwfmw>!,`dj.ajm,wl#`qfbwfbeqjhbbmpfpsfqbmwleqbm/Kbjpobwujf)Mvojfwvuj)_(`f)Mwjmb(af)Mwjmb\fUh\fT{\fTN\n{I\np@Fr\vBl\bQ\x7F	A{\vUmGx	A{ypYA\0zX\bTV\bWl\bUdBM\vB{\npV\v@xB\\\np@DbGz	al\npa	fM	uD\bV~mx\vQ}\ndS	p\\\bVK\bS]\bU|oD	kV\ved\vHR\nb~M`\nJpoD|Q\nLPSw\bTl\nAI\nxC\bWt	BqF`Cm\vLm	Kx	}t\bPv\ny\\\naB	V\x7F\nZdXUli	fr	i@	BHBDBV	`V\n[]	p_	Tn\n~A\nxR	uD	`{\bV@	Tn	HK	AJ\vxsZf\nqIZf\vBM\v|j	}t\bSM\nmC\vQ}pfquj`jlpbqw/A`volbqdfmwjmbabq`folmb`vborvjfqsvaoj`bglsqlgv`wlpslo/Awj`bqfpsvfpwbtjhjsfgjbpjdvjfmwfa/Vprvfgb`lnvmjgbgpfdvqjgbgsqjm`jsbosqfdvmwbp`lmwfmjglqfpslmgfqufmfyvfobsqlaofnbpgj`jfnaqfqfob`j/_mmlujfnaqfpjnjobqfpsqlzf`wlpsqldqbnbpjmpwjwvwlb`wjujgbgfm`vfmwqbf`lmln/Abjn/Mdfmfp`lmwb`wbqgfp`bqdbqmf`fpbqjlbwfm`j/_mwfo/Eelml`lnjpj/_m`bm`jlmfp`bsb`jgbgfm`lmwqbqbm/Mojpjpebulqjwlpw/Eqnjmlpsqlujm`jbfwjrvfwbpfofnfmwlpevm`jlmfpqfpvowbgl`bq/M`wfqsqlsjfgbgsqjm`jsjlmf`fpjgbgnvmj`jsbo`qfb`j/_mgfp`bqdbpsqfpfm`jb`lnfq`jbolsjmjlmfpfifq`j`jlfgjwlqjbopbobnbm`bdlmy/Mofygl`vnfmwlsfo/A`vobqf`jfmwfpdfmfqbofpwbqqbdlmbsq/M`wj`bmlufgbgfpsqlsvfpwbsb`jfmwfpw/E`mj`bplaifwjulp`lmwb`wlp\fHB\fIk\fHn\fH^\fHS\fHc\fHU\fId\fHn\fH{\fHC\fHR\fHT\fHR\fHI\fHc\fHY\fHn\fH\\\fHU\fIk\fHy\fIg\fHd\fHy\fIm\fHw\fH\\\fHU\fHR\fH@\fHR\fHJ\fHy\fHU\fHR\fHT\fHA\fIl\fHU\fIm\fHc\fH\\\fHU\fIl\fHB\fId\fHn\fHJ\fHS\fHD\fH@\fHR\fHHgjsolgl`p\fHT\fHB\fHC\fH\\\fIn\fHF\fHD\fHR\fHB\fHF\fHH\fHR\fHG\fHS\fH\\\fHx\fHT\fHH\fHH\fH\\\fHU\fH^\fIg\fH{\fHU\fIm\fHj\fH@\fHR\fH\\\fHJ\fIk\fHZ\fHU\fIm\fHd\fHz\fIk\fH^\fHC\fHJ\fHS\fHy\fHR\fHB\fHY\fIk\fH@\fHH\fIl\fHD\fH@\fIl\fHv\fHB\fI`\fHH\fHT\fHR\fH^\fH^\fIk\fHz\fHp\fIe\fH@\fHB\fHJ\fHJ\fHH\fHI\fHR\fHD\fHU\fIl\fHZ\fHU\fH\\\fHi\fH^\fH{\fHy\fHA\fIl\fHD\fH{\fH\\\fHF\fHR\fHT\fH\\\fHR\fHH\fHy\fHS\fHc\fHe\fHT\fIk\fH{\fHC\fIl\fHU\fIn\fHm\fHj\fH{\fIk\fHs\fIl\fHB\fHz\fIg\fHp\fHy\fHR\fH\\\fHi\fHA\fIl\fH{\fHC\fIk\fHH\fIm\fHB\fHY\fIg\fHs\fHJ\fIk\fHn\fHi\fH{\fH\\\fH|\fHT\fIk\fHB\fIk\fH^\fH^\fH{\fHR\fHU\fHR\fH^\fHf\fHF\fH\\\fHv\fHR\fH\\\fH|\fHT\fHR\fHJ\fIk\fH\\\fHp\fHS\fHT\fHJ\fHS\fH^\fH@\fHn\fHJ\fH@\fHD\fHR\fHU\fIn\fHn\fH^\fHR\fHz\fHp\fIl\fHH\fH@\fHs\fHD\fHB\fHS\fH^\fHk\fHT\fIk\fHj\fHD\fIk\fHD\fHC\fHR\fHy\fIm\fH^\fH^\fIe\fH{\fHA\fHR\fH{\fH\\\fIk\fH^\fHp\fH{\fHU\fH\\\fHR\fHB\fH^\fH{\fIk\fHF\fIk\fHp\fHU\fHR\fHI\fHk\fHT\fIl\fHT\fHU\fIl\fHy\fH^\fHR\fHL\fIl\fHy\fHU\fHR\fHm\fHJ\fIn\fH\\\fHH\fHU\fHH\fHT\fHR\fHH\fHC\fHR\fHJ\fHj\fHC\fHR\fHF\fHR\fHy\fHy\fI`\fHD\fHZ\fHR\fHB\fHJ\fIk\fHz\fHC\fHU\fIl\fH\\\fHR\fHC\fHz\fIm\fHJ\fH^\fH{\fIl`bwfdlqjfpf{sfqjfm`f?,wjwof=	@lszqjdkw#ibubp`qjsw`lmgjwjlmpfufqzwkjmd?s#`obpp>!wf`kmloldzab`hdqlvmg?b#`obpp>!nbmbdfnfmw%`lsz8#132ibubP`qjsw`kbqb`wfqpaqfbg`qvnawkfnpfoufpklqjylmwbodlufqmnfmw@bojelqmjbb`wjujwjfpgjp`lufqfgMbujdbwjlmwqbmpjwjlm`lmmf`wjlmmbujdbwjlmbssfbqbm`f?,wjwof=?n`kf`hal{!#wf`kmjrvfpsqlwf`wjlmbssbqfmwozbp#tfoo#bpvmw$/#$VB.qfplovwjlmlsfqbwjlmpwfofujpjlmwqbmpobwfgTbpkjmdwlmmbujdbwlq-#>#tjmglt-jnsqfppjlm%ow8aq%dw8ojwfqbwvqfslsvobwjlmad`lolq>! fpsf`jbooz#`lmwfmw>!sqlgv`wjlmmftpofwwfqsqlsfqwjfpgfejmjwjlmofbgfqpkjsWf`kmloldzSbqojbnfmw`lnsbqjplmvo#`obpp>!-jmgf{Le+!`lm`ovpjlmgjp`vppjlm`lnslmfmwpajloldj`boQfulovwjlm\\`lmwbjmfqvmgfqpwllgmlp`qjsw=?sfqnjppjlmfb`k#lwkfqbwnlpskfqf#lmel`vp>!?elqn#jg>!sql`fppjmdwkjp-ubovfdfmfqbwjlm@lmefqfm`fpvapfrvfmwtfoo.hmltmubqjbwjlmpqfsvwbwjlmskfmlnfmlmgjp`jsojmfoldl-smd!#+gl`vnfmw/alvmgbqjfpf{sqfppjlmpfwwofnfmwAb`hdqlvmglvw#le#wkffmwfqsqjpf+!kwwsp9!#vmfp`bsf+!sbpptlqg!#gfnl`qbwj`?b#kqfe>!,tqbssfq!=	nfnafqpkjsojmdvjpwj`s{8sbggjmdskjolplskzbppjpwbm`fvmjufqpjwzeb`jojwjfpqf`ldmjyfgsqfefqfm`fje#+wzsflenbjmwbjmfgul`bavobqzkzslwkfpjp-pvanjw+*8%bns8maps8bmmlwbwjlmafkjmg#wkfElvmgbwjlmsvaojpkfq!bppvnswjlmjmwqlgv`fg`lqqvswjlmp`jfmwjpwpf{soj`jwozjmpwfbg#legjnfmpjlmp#lm@oj`h>!`lmpjgfqfggfsbqwnfmwl``vsbwjlmpllm#bewfqjmufpwnfmwsqlmlvm`fgjgfmwjejfgf{sfqjnfmwNbmbdfnfmwdfldqbskj`!#kfjdkw>!ojmh#qfo>!-qfsob`f+,gfsqfppjlm`lmefqfm`fsvmjpknfmwfojnjmbwfgqfpjpwbm`fbgbswbwjlmlsslpjwjlmtfoo#hmltmpvssofnfmwgfwfqnjmfgk2#`obpp>!3s{8nbqdjmnf`kbmj`bopwbwjpwj`p`fofaqbwfgDlufqmnfmw		Gvqjmd#wgfufolsfqpbqwjej`jbofrvjubofmwlqjdjmbwfg@lnnjppjlmbwwb`knfmw?psbm#jg>!wkfqf#tfqfMfgfqobmgpafzlmg#wkfqfdjpwfqfgilvqmbojpweqfrvfmwozboo#le#wkfobmd>!fm!#?,pwzof=	baplovwf8#pvsslqwjmdf{wqfnfoz#nbjmpwqfbn?,pwqlmd=#slsvobqjwzfnsolznfmw?,wbaof=	#`lopsbm>!?,elqn=	##`lmufqpjlmbalvw#wkf#?,s=?,gju=jmwfdqbwfg!#obmd>!fmSlqwvdvfpfpvapwjwvwfjmgjujgvbojnslppjaofnvowjnfgjbbonlpw#boos{#plojg# bsbqw#eqlnpvaif`w#wljm#Fmdojpk`qjwj`jyfgf{`fsw#elqdvjgfojmfplqjdjmboozqfnbqhbaofwkf#pf`lmgk1#`obpp>!?b#wjwof>!+jm`ovgjmdsbqbnfwfqpsqlkjajwfg>#!kwws9,,gj`wjlmbqzsfq`fswjlmqfulovwjlmelvmgbwjlms{8kfjdkw9pv``fppevopvsslqwfqpnjoofmmjvnkjp#ebwkfqwkf#%rvlw8ml.qfsfbw8`lnnfq`jbojmgvpwqjbofm`lvqbdfgbnlvmw#le#vmleej`jbofeej`jfm`zQfefqfm`fp`llqgjmbwfgjp`objnfqf{sfgjwjlmgfufolsjmd`bo`vobwfgpjnsojejfgofdjwjnbwfpvapwqjmd+3!#`obpp>!`lnsofwfozjoovpwqbwfejuf#zfbqpjmpwqvnfmwSvaojpkjmd2!#`obpp>!spz`kloldz`lmejgfm`fmvnafq#le#bapfm`f#leel`vpfg#lmiljmfg#wkfpwqv`wvqfpsqfujlvpoz=?,jeqbnf=lm`f#bdbjmavw#qbwkfqjnnjdqbmwple#`lvqpf/b#dqlvs#leOjwfqbwvqfVmojhf#wkf?,b=%maps8	evm`wjlm#jw#tbp#wkf@lmufmwjlmbvwlnlajofSqlwfpwbmwbddqfppjufbewfq#wkf#Pjnjobqoz/!#,=?,gju=`loof`wjlm	evm`wjlmujpjajojwzwkf#vpf#leulovmwffqpbwwqb`wjlmvmgfq#wkf#wkqfbwfmfg)?"X@GBWBXjnslqwbm`fjm#dfmfqbowkf#obwwfq?,elqn=	?,-jmgf{Le+$j#>#38#j#?gjeefqfm`fgfulwfg#wlwqbgjwjlmppfbq`k#elqvowjnbwfozwlvqmbnfmwbwwqjavwfppl.`boofg#~	?,pwzof=fubovbwjlmfnskbpjyfgb``fppjaof?,pf`wjlm=pv``fppjlmbolmd#tjwkNfbmtkjof/jmgvpwqjfp?,b=?aq#,=kbp#af`lnfbpsf`wp#leWfofujpjlmpveej`jfmwabphfwabooalwk#pjgfp`lmwjmvjmdbm#bqwj`of?jnd#bow>!bgufmwvqfpkjp#nlwkfqnbm`kfpwfqsqjm`jsofpsbqwj`vobq`lnnfmwbqzfeef`wp#legf`jgfg#wl!=?pwqlmd=svaojpkfqpIlvqmbo#legjeej`vowzeb`jojwbwfb``fswbaofpwzof-`pp!\nevm`wjlm#jmmlubwjlm=@lszqjdkwpjwvbwjlmptlvog#kbufavpjmfppfpGj`wjlmbqzpwbwfnfmwplewfm#vpfgsfqpjpwfmwjm#Ibmvbqz`lnsqjpjmd?,wjwof=	\ngjsolnbwj``lmwbjmjmdsfqelqnjmdf{wfmpjlmpnbz#mlw#af`lm`fsw#le#lm`oj`h>!Jw#jp#boplejmbm`jbo#nbhjmd#wkfOv{fnalvqdbggjwjlmbobqf#`boofgfmdbdfg#jm!p`qjsw!*8avw#jw#tbpfof`wqlmj`lmpvanjw>!	?"..#Fmg#fof`wqj`boleej`jboozpvddfpwjlmwls#le#wkfvmojhf#wkfBvpwqbojbmLqjdjmboozqfefqfm`fp	?,kfbg=	qf`ldmjpfgjmjwjbojyfojnjwfg#wlBof{bmgqjbqfwjqfnfmwBgufmwvqfpelvq#zfbqp		%ow8"..#jm`qfbpjmdgf`lqbwjlmk0#`obpp>!lqjdjmp#lelaojdbwjlmqfdvobwjlm`obppjejfg+evm`wjlm+bgubmwbdfpafjmd#wkf#kjpwlqjbmp?abpf#kqfeqfsfbwfgoztjoojmd#wl`lnsbqbaofgfpjdmbwfgmlnjmbwjlmevm`wjlmbojmpjgf#wkfqfufobwjlmfmg#le#wkfp#elq#wkf#bvwklqjyfgqfevpfg#wlwbhf#sob`fbvwlmlnlvp`lnsqlnjpfslojwj`bo#qfpwbvqbmwwtl#le#wkfEfaqvbqz#1rvbojwz#leptelaif`w-vmgfqpwbmgmfbqoz#bootqjwwfm#azjmwfqujftp!#tjgwk>!2tjwkgqbtboeolbw9ofewjp#vpvbooz`bmgjgbwfpmftpsbsfqpnzpwfqjlvpGfsbqwnfmwafpw#hmltmsbqojbnfmwpvssqfppfg`lmufmjfmwqfnfnafqfggjeefqfmw#pzpwfnbwj`kbp#ofg#wlsqlsbdbmgb`lmwqloofgjmeovfm`fp`fqfnlmjbosql`objnfgSqlwf`wjlmoj#`obpp>!P`jfmwjej``obpp>!ml.wqbgfnbqhpnlqf#wkbm#tjgfpsqfbgOjafqbwjlmwllh#sob`fgbz#le#wkfbp#olmd#bpjnsqjplmfgBggjwjlmbo	?kfbg=	?nObalqbwlqzMlufnafq#1f{`fswjlmpJmgvpwqjboubqjfwz#leeolbw9#ofeGvqjmd#wkfbppfppnfmwkbuf#affm#gfbop#tjwkPwbwjpwj`pl``vqqfm`f,vo=?,gju=`ofbqej{!=wkf#svaoj`nbmz#zfbqptkj`k#tfqflufq#wjnf/pzmlmznlvp`lmwfmw!=	sqfpvnbaozkjp#ebnjozvpfqBdfmw-vmf{sf`wfgjm`ovgjmd#`kboofmdfgb#njmlqjwzvmgfejmfg!afolmdp#wlwbhfm#eqlnjm#L`wlafqslpjwjlm9#pbjg#wl#afqfojdjlvp#Efgfqbwjlm#qltpsbm>!lmoz#b#eftnfbmw#wkbwofg#wl#wkf..=	?gju#?ejfogpfw=Bq`kajpkls#`obpp>!mlafjmd#vpfgbssqlb`kfpsqjujofdfpmlp`qjsw=	qfpvowp#jmnbz#af#wkfFbpwfq#fddnf`kbmjpnpqfbplmbaofSlsvobwjlm@loof`wjlmpfof`wfg!=mlp`qjsw=,jmgf{-sksbqqjubo#le.ippgh$**8nbmbdfg#wljm`lnsofwf`bpvbowjfp`lnsofwjlm@kqjpwjbmpPfswfnafq#bqjwknfwj`sql`fgvqfpnjdkw#kbufSqlgv`wjlmjw#bssfbqpSkjolplskzeqjfmgpkjsofbgjmd#wldjujmd#wkfwltbqg#wkfdvbqbmwffggl`vnfmwfg`lolq9 333ujgfl#dbnf`lnnjppjlmqfeof`wjmd`kbmdf#wkfbppl`jbwfgpbmp.pfqjelmhfzsqfpp8#sbggjmd9Kf#tbp#wkfvmgfqozjmdwzsj`booz#/#bmg#wkf#pq`Fofnfmwpv``fppjufpjm`f#wkf#pklvog#af#mfwtlqhjmdb``lvmwjmdvpf#le#wkfoltfq#wkbmpkltp#wkbw?,psbm=	\n\n`lnsobjmwp`lmwjmvlvprvbmwjwjfpbpwqlmlnfqkf#gjg#mlwgvf#wl#jwpbssojfg#wlbm#bufqbdffeelqwp#wlwkf#evwvqfbwwfnsw#wlWkfqfelqf/`bsbajojwzQfsvaoj`bmtbp#elqnfgFof`wqlmj`hjolnfwfqp`kboofmdfpsvaojpkjmdwkf#elqnfqjmgjdfmlvpgjqf`wjlmppvapjgjbqz`lmpsjqb`zgfwbjop#lebmg#jm#wkfbeelqgbaofpvapwbm`fpqfbplm#elq`lmufmwjlmjwfnwzsf>!baplovwfozpvsslpfgozqfnbjmfg#bbwwqb`wjufwqbufoojmdpfsbqbwfozel`vpfp#lmfofnfmwbqzbssoj`baofelvmg#wkbwpwzofpkffwnbmvp`qjswpwbmgp#elq#ml.qfsfbw+plnfwjnfp@lnnfq`jbojm#Bnfqj`bvmgfqwbhfmrvbqwfq#lebm#f{bnsofsfqplmboozjmgf{-sks<?,avwwlm=	sfq`fmwbdfafpw.hmltm`qfbwjmd#b!#gjq>!owqOjfvwfmbmw	?gju#jg>!wkfz#tlvogbajojwz#lenbgf#vs#lemlwfg#wkbw`ofbq#wkbwbqdvf#wkbwwl#bmlwkfq`kjogqfm$psvqslpf#leelqnvobwfgabpfg#vslmwkf#qfdjlmpvaif`w#lesbppfmdfqpslppfppjlm-		Jm#wkf#Afelqf#wkfbewfqtbqgp`vqqfmwoz#b`qlpp#wkfp`jfmwjej``lnnvmjwz-`bsjwbojpnjm#Dfqnbmzqjdkw.tjmdwkf#pzpwfnPl`jfwz#leslojwj`jbmgjqf`wjlm9tfmw#lm#wlqfnlubo#le#Mft#Zlqh#bsbqwnfmwpjmgj`bwjlmgvqjmd#wkfvmofpp#wkfkjpwlqj`bokbg#affm#bgfejmjwjufjmdqfgjfmwbwwfmgbm`f@fmwfq#elqsqlnjmfm`fqfbgzPwbwfpwqbwfdjfpavw#jm#wkfbp#sbqw#le`lmpwjwvwf`objn#wkbwobalqbwlqz`lnsbwjaofebjovqf#le/#pv`k#bp#afdbm#tjwkvpjmd#wkf#wl#sqlujgfefbwvqf#leeqln#tkj`k,!#`obpp>!dfloldj`bopfufqbo#legfojafqbwfjnslqwbmw#klogp#wkbwjmd%rvlw8#ubojdm>wlswkf#Dfqnbmlvwpjgf#lemfdlwjbwfgkjp#`bqffqpfsbqbwjlmjg>!pfbq`ktbp#`boofgwkf#elvqwkqf`qfbwjlmlwkfq#wkbmsqfufmwjlmtkjof#wkf#fgv`bwjlm/`lmmf`wjmdb``vqbwfoztfqf#avjowtbp#hjoofgbdqffnfmwpnv`k#nlqf#Gvf#wl#wkftjgwk9#233plnf#lwkfqHjmdgln#lewkf#fmwjqfebnlvp#elqwl#`lmmf`wlaif`wjufpwkf#Eqfm`ksflsof#bmgefbwvqfg!=jp#pbjg#wlpwqv`wvqboqfefqfmgvnnlpw#lewfmb#pfsbqbwf.=	?gju#jg#Leej`jbo#tlqogtjgf-bqjb.obafowkf#sobmfwbmg#jw#tbpg!#ubovf>!ollhjmd#bwafmfej`jbobqf#jm#wkfnlmjwlqjmdqfslqwfgozwkf#nlgfqmtlqhjmd#lmbooltfg#wltkfqf#wkf#jmmlubwjuf?,b=?,gju=plvmgwqb`hpfbq`kElqnwfmg#wl#afjmsvw#jg>!lsfmjmd#leqfpwqj`wfgbglswfg#azbggqfppjmdwkfloldjbmnfwklgp#leubqjbmw#le@kqjpwjbm#ufqz#obqdfbvwlnlwjufaz#ebq#wkfqbmdf#eqlnsvqpvjw#leeloolt#wkfaqlvdkw#wljm#Fmdobmgbdqff#wkbwb``vpfg#le`lnfp#eqlnsqfufmwjmdgju#pwzof>kjp#lq#kfqwqfnfmglvpeqffgln#le`lm`fqmjmd3#2fn#2fn8Abphfwaboo,pwzof-`ppbm#fbqojfqfufm#bewfq,!#wjwof>!-`ln,jmgf{wbhjmd#wkfsjwwpavqdk`lmwfmw!=?p`qjsw=+ewvqmfg#lvwkbujmd#wkf?,psbm=	#l``bpjlmboaf`bvpf#jwpwbqwfg#wlskzpj`booz=?,gju=	##`qfbwfg#az@vqqfmwoz/#ad`lolq>!wbajmgf{>!gjpbpwqlvpBmbozwj`p#bopl#kbp#b=?gju#jg>!?,pwzof=	?`boofg#elqpjmdfq#bmg-pq`#>#!,,ujlobwjlmpwkjp#sljmw`lmpwbmwozjp#ol`bwfgqf`lqgjmdpg#eqln#wkfmfgfqobmgpslqwvdv/Fp;N;};D;u;F5m4K4]4_7`gfpbqqlool`lnfmwbqjlfgv`b`j/_mpfswjfnaqfqfdjpwqbglgjqf``j/_mvaj`b`j/_msvaoj`jgbgqfpsvfpwbpqfpvowbglpjnslqwbmwfqfpfqubglpbqw/A`volpgjefqfmwfppjdvjfmwfpqfs/Vaoj`bpjwvb`j/_mnjmjpwfqjlsqjub`jgbggjqf`wlqjlelqnb`j/_mslaob`j/_msqfpjgfmwf`lmw', 'fmjglpb``fplqjlpwf`kmlqbwjsfqplmbofp`bwfdlq/Abfpsf`jbofpgjpslmjaofb`wvbojgbgqfefqfm`jbuboobglojgajaojlwf`bqfob`jlmfp`bofmgbqjlslo/Awj`bpbmwfqjlqfpgl`vnfmwlpmbwvqbofybnbwfqjbofpgjefqfm`jbf`lm/_nj`bwqbmpslqwfqlgq/Advfysbqwj`jsbqfm`vfmwqbmgjp`vpj/_mfpwqv`wvqbevmgb`j/_meqf`vfmwfpsfqnbmfmwfwlwbonfmwf<P<R<Z<Q<R<]=o<X<Y=n<P<R<Z<Y=n<^=l<Y<P=c=n<\\<V<Z<Y=k=n<R<]=g<]<R<W<Y<Y<R=k<Y<Q=`=a=n<R<_<R<V<R<_<X<\\<S<R=m<W<Y<^=m<Y<_<R=m<\\<U=n<Y=k<Y=l<Y<[<P<R<_=o=n=m<\\<U=n<\\<Z<T<[<Q<T<P<Y<Z<X=o<]=o<X=o=n<s<R<T=m<V<[<X<Y=m=`<^<T<X<Y<R=m<^=c<[<T<Q=o<Z<Q<R=m<^<R<Y<U<W=b<X<Y<U<S<R=l<Q<R<P<Q<R<_<R<X<Y=n<Y<U=m<^<R<T=i<S=l<\\<^<\\=n<\\<V<R<U<P<Y=m=n<R<T<P<Y<Y=n<Z<T<[<Q=`<R<X<Q<R<U<W=o=k=d<Y<S<Y=l<Y<X=k<\\=m=n<T=k<\\=m=n=`=l<\\<]<R=n<Q<R<^=g=i<S=l<\\<^<R=m<R<]<R<U<S<R=n<R<P<P<Y<Q<Y<Y=k<T=m<W<Y<Q<R<^=g<Y=o=m<W=o<_<R<V<R<W<R<Q<\\<[<\\<X=n<\\<V<R<Y=n<R<_<X<\\<S<R=k=n<T<s<R=m<W<Y=n<\\<V<T<Y<Q<R<^=g<U=m=n<R<T=n=n<\\<V<T=i=m=l<\\<[=o<M<\\<Q<V=n=h<R=l=o<P<v<R<_<X<\\<V<Q<T<_<T=m<W<R<^<\\<Q<\\=d<Y<U<Q<\\<U=n<T=m<^<R<T<P=m<^=c<[=`<W=b<]<R<U=k<\\=m=n<R=m=l<Y<X<T<v=l<R<P<Y<H<R=l=o<P=l=g<Q<V<Y=m=n<\\<W<T<S<R<T=m<V=n=g=m=c=k<P<Y=m=c=j=j<Y<Q=n=l=n=l=o<X<\\=m<\\<P=g=i=l=g<Q<V<\\<q<R<^=g<U=k<\\=m<R<^<P<Y=m=n<\\=h<T<W=`<P<P<\\=l=n<\\=m=n=l<\\<Q<P<Y=m=n<Y=n<Y<V=m=n<Q<\\=d<T=i<P<T<Q=o=n<T<P<Y<Q<T<T<P<Y=b=n<Q<R<P<Y=l<_<R=l<R<X=m<\\<P<R<P=a=n<R<P=o<V<R<Q=j<Y=m<^<R<Y<P<V<\\<V<R<U<|=l=i<T<^5i5j4F4C5e4I4]4_4K5h4]4_4K5h4E4K5h4U4K5i5o4F4D5k4K4D4]4K5i4@4K5h5f5d5i4K5h4Y5d4]4@4C5f4C4E4K5h4U4Z5d4I4Z4K5m4E4K5h5n4_5i4K5h4U4K4D4F4A5i5f5h5i5h5m4K4F5i5h4F5n5e4F4U4C5f5h4K5h4X4U4]4O4B4D4K4]4F4[5d5f4]4U5h5f5o5i4I4]5m4K5n4[5h4D4K4F4K5h5h4V4E4F4]4F5f4D4K5h5j4K4_4K5h4X5f4B5i5j4F4C5f4K5h4U4]4D4K5h5n4Y4Y4K5m5h4K5i4U5h5f5k4K4F4A4C5f4G4K5h5h5k5i4K5h4U5i5h5i5o4F4D4E5f5i5o5j5o4K5h4[5m5h5m5f4C5f5d4I4C4K4]4E4F4K4]5f4B4K5h4Y4A4E4F4_4@5f5h4K5h5d5n4F4U5j4C5i4K5i4C5f5j4E4F4Y5i5f5i4O4]4X5f5m4K5h4\\5f5j4U4]4D5f4E4D5d4K4D4E4O5h4U4K4D4K5h4_5m4]5i4X4K5o5h4F4U4K5h5e4K5h4O5d5h4K5h4_5j4E4@4K5i4U4E4K5h4Y4A5m4K5h4C5f5j5o5h5i4K4F4K5h4B4K4Y4K5h5i5h5m4O4U4Z4K4M5o4F4K4D4E4K5h4B5f4]4]4_4K4J5h4K5h5n5h4D4K5h4O4C4D5i5n4K4[4U5i4]4K4_5h5i5j4[5n4E4K5h5o4F4D4K5h4]4@5h4K4X4F4]5o4K5h5n4C5i5f4U4[5f5opAzWbdMbnf+-isd!#bow>!2s{#plojg# -dje!#bow>!wqbmpsbqfmwjmelqnbwjlmbssoj`bwjlm!#lm`oj`h>!fpwbaojpkfgbgufqwjpjmd-smd!#bow>!fmujqlmnfmwsfqelqnbm`fbssqlsqjbwf%bns8ngbpk8jnnfgjbwfoz?,pwqlmd=?,qbwkfq#wkbmwfnsfqbwvqfgfufolsnfmw`lnsfwjwjlmsob`fklogfqujpjajojwz9`lszqjdkw!=3!#kfjdkw>!fufm#wklvdkqfsob`fnfmwgfpwjmbwjlm@lqslqbwjlm?vo#`obpp>!Bppl`jbwjlmjmgjujgvbopsfqpsf`wjufpfwWjnflvw+vqo+kwws9,,nbwkfnbwj`pnbqdjm.wls9fufmwvbooz#gfp`qjswjlm*#ml.qfsfbw`loof`wjlmp-ISD\x7Fwkvna\x7Fsbqwj`jsbwf,kfbg=?algzeolbw9ofew8?oj#`obpp>!kvmgqfgp#le		Kltfufq/#`lnslpjwjlm`ofbq9alwk8`llsfqbwjlmtjwkjm#wkf#obafo#elq>!alqgfq.wls9Mft#Yfbobmgqf`lnnfmgfgsklwldqbskzjmwfqfpwjmd%ow8pvs%dw8`lmwqlufqpzMfwkfqobmgpbowfqmbwjufnb{ofmdwk>!ptjwyfqobmgGfufolsnfmwfppfmwjbooz		Bowklvdk#?,wf{wbqfb=wkvmgfqajqgqfsqfpfmwfg%bns8mgbpk8psf`vobwjlm`lnnvmjwjfpofdjpobwjlmfof`wqlmj`p	\n?gju#jg>!joovpwqbwfgfmdjmffqjmdwfqqjwlqjfpbvwklqjwjfpgjpwqjavwfg5!#kfjdkw>!pbmp.pfqje8`bsbaof#le#gjpbssfbqfgjmwfqb`wjufollhjmd#elqjw#tlvog#afBedkbmjpwbmtbp#`qfbwfgNbwk-eollq+pvqqlvmgjmd`bm#bopl#aflapfqubwjlmnbjmwfmbm`ffm`lvmwfqfg?k1#`obpp>!nlqf#qf`fmwjw#kbp#affmjmubpjlm#le*-dfwWjnf+*evmgbnfmwboGfpsjwf#wkf!=?gju#jg>!jmpsjqbwjlmf{bnjmbwjlmsqfsbqbwjlmf{sobmbwjlm?jmsvw#jg>!?,b=?,psbm=ufqpjlmp#lejmpwqvnfmwpafelqf#wkf##>#$kwws9,,Gfp`qjswjlmqfobwjufoz#-pvapwqjmd+fb`k#le#wkff{sfqjnfmwpjmeovfmwjbojmwfdqbwjlmnbmz#sflsofgvf#wl#wkf#`lnajmbwjlmgl#mlw#kbufNjggof#Fbpw?mlp`qjsw=?`lszqjdkw!#sfqkbsp#wkfjmpwjwvwjlmjm#Gf`fnafqbqqbmdfnfmwnlpw#ebnlvpsfqplmbojwz`qfbwjlm#leojnjwbwjlmpf{`ovpjufozplufqfjdmwz.`lmwfmw!=	?wg#`obpp>!vmgfqdqlvmgsbqboofo#wlgl`wqjmf#lel``vsjfg#azwfqnjmloldzQfmbjppbm`fb#mvnafq#lepvsslqw#elqf{solqbwjlmqf`ldmjwjlmsqfgf`fpplq?jnd#pq`>!,?k2#`obpp>!svaoj`bwjlmnbz#bopl#afpsf`jbojyfg?,ejfogpfw=sqldqfppjufnjoojlmp#lepwbwfp#wkbwfmelq`fnfmwbqlvmg#wkf#lmf#bmlwkfq-sbqfmwMlgfbdqj`vowvqfBowfqmbwjufqfpfbq`kfqpwltbqgp#wkfNlpw#le#wkfnbmz#lwkfq#+fpsf`jbooz?wg#tjgwk>!8tjgwk9233&jmgfsfmgfmw?k0#`obpp>!#lm`kbmdf>!*-bgg@obpp+jmwfqb`wjlmLmf#le#wkf#gbvdkwfq#leb``fpplqjfpaqbm`kfp#le	?gju#jg>!wkf#obqdfpwgf`obqbwjlmqfdvobwjlmpJmelqnbwjlmwqbmpobwjlmgl`vnfmwbqzjm#lqgfq#wl!=	?kfbg=	?!#kfjdkw>!2b`qlpp#wkf#lqjfmwbwjlm*8?,p`qjsw=jnsofnfmwfg`bm#af#pffmwkfqf#tbp#bgfnlmpwqbwf`lmwbjmfq!=`lmmf`wjlmpwkf#Aqjwjpktbp#tqjwwfm"jnslqwbmw8s{8#nbqdjm.elooltfg#azbajojwz#wl#`lnsoj`bwfggvqjmd#wkf#jnnjdqbwjlmbopl#`boofg?k7#`obpp>!gjpwjm`wjlmqfsob`fg#azdlufqmnfmwpol`bwjlm#lejm#Mlufnafqtkfwkfq#wkf?,s=	?,gju=b`rvjpjwjlm`boofg#wkf#sfqpf`vwjlmgfpjdmbwjlmxelmw.pjyf9bssfbqfg#jmjmufpwjdbwff{sfqjfm`fgnlpw#ojhfoztjgfoz#vpfggjp`vppjlmpsqfpfm`f#le#+gl`vnfmw-f{wfmpjufozJw#kbp#affmjw#glfp#mlw`lmwqbqz#wljmkbajwbmwpjnsqlufnfmwp`klobqpkjs`lmpvnswjlmjmpwqv`wjlmelq#f{bnsoflmf#lq#nlqfs{8#sbggjmdwkf#`vqqfmwb#pfqjfp#lebqf#vpvboozqlof#jm#wkfsqfujlvpoz#gfqjubwjufpfujgfm`f#lef{sfqjfm`fp`lolqp`kfnfpwbwfg#wkbw`fqwjej`bwf?,b=?,gju=	#pfof`wfg>!kjdk#p`klloqfpslmpf#wl`lnelqwbaofbglswjlm#lewkqff#zfbqpwkf#`lvmwqzjm#Efaqvbqzpl#wkbw#wkfsflsof#tkl#sqlujgfg#az?sbqbn#mbnfbeef`wfg#azjm#wfqnp#lebssljmwnfmwJPL.;;6:.2!tbp#alqm#jmkjpwlqj`bo#qfdbqgfg#bpnfbpvqfnfmwjp#abpfg#lm#bmg#lwkfq#9#evm`wjlm+pjdmjej`bmw`fofaqbwjlmwqbmpnjwwfg,ip,irvfqz-jp#hmltm#bpwkflqfwj`bo#wbajmgf{>!jw#`lvog#af?mlp`qjsw=	kbujmd#affm	?kfbg=	?#%rvlw8Wkf#`lnsjobwjlmkf#kbg#affmsqlgv`fg#azskjolplskfq`lmpwqv`wfgjmwfmgfg#wlbnlmd#lwkfq`lnsbqfg#wlwl#pbz#wkbwFmdjmffqjmdb#gjeefqfmwqfefqqfg#wlgjeefqfm`fpafojfe#wkbwsklwldqbskpjgfmwjezjmdKjpwlqz#le#Qfsvaoj`#lemf`fppbqjozsqlabajojwzwf`kmj`boozofbujmd#wkfpsf`wb`vobqeqb`wjlm#lefof`wqj`jwzkfbg#le#wkfqfpwbvqbmwpsbqwmfqpkjsfnskbpjp#lmnlpw#qf`fmwpkbqf#tjwk#pbzjmd#wkbwejoofg#tjwkgfpjdmfg#wljw#jp#lewfm!=?,jeqbnf=bp#elooltp9nfqdfg#tjwkwkqlvdk#wkf`lnnfq`jbo#sljmwfg#lvwlsslqwvmjwzujft#le#wkfqfrvjqfnfmwgjujpjlm#lesqldqbnnjmdkf#qf`fjufgpfwJmwfqubo!=?,psbm=?,jm#Mft#Zlqhbggjwjlmbo#`lnsqfppjlm		?gju#jg>!jm`lqslqbwf8?,p`qjsw=?bwwb`kFufmwaf`bnf#wkf#!#wbqdfw>!\\`bqqjfg#lvwPlnf#le#wkfp`jfm`f#bmgwkf#wjnf#le@lmwbjmfq!=nbjmwbjmjmd@kqjpwlskfqNv`k#le#wkftqjwjmdp#le!#kfjdkw>!1pjyf#le#wkfufqpjlm#le#nj{wvqf#le#afwtffm#wkfF{bnsofp#lefgv`bwjlmbo`lnsfwjwjuf#lmpvanjw>!gjqf`wlq#legjpwjm`wjuf,GWG#[KWNO#qfobwjmd#wlwfmgfm`z#wlsqlujm`f#letkj`k#tlvoggfpsjwf#wkfp`jfmwjej`#ofdjpobwvqf-jmmfqKWNO#boofdbwjlmpBdqj`vowvqftbp#vpfg#jmbssqlb`k#wljmwfoojdfmwzfbqp#obwfq/pbmp.pfqjegfwfqnjmjmdSfqelqnbm`fbssfbqbm`fp/#tkj`k#jp#elvmgbwjlmpbaaqfujbwfgkjdkfq#wkbmp#eqln#wkf#jmgjujgvbo#`lnslpfg#lepvsslpfg#wl`objnp#wkbwbwwqjavwjlmelmw.pjyf92fofnfmwp#leKjpwlqj`bo#kjp#aqlwkfqbw#wkf#wjnfbmmjufqpbqzdlufqmfg#azqfobwfg#wl#vowjnbwfoz#jmmlubwjlmpjw#jp#pwjoo`bm#lmoz#afgfejmjwjlmpwlDNWPwqjmdB#mvnafq#lejnd#`obpp>!Fufmwvbooz/tbp#`kbmdfgl``vqqfg#jmmfjdkalqjmdgjpwjmdvjpktkfm#kf#tbpjmwqlgv`jmdwfqqfpwqjboNbmz#le#wkfbqdvfp#wkbwbm#Bnfqj`bm`lmrvfpw#letjgfpsqfbg#tfqf#hjoofgp`qffm#bmg#Jm#lqgfq#wlf{sf`wfg#wlgfp`fmgbmwpbqf#ol`bwfgofdjpobwjufdfmfqbwjlmp#ab`hdqlvmgnlpw#sflsofzfbqp#bewfqwkfqf#jp#mlwkf#kjdkfpweqfrvfmwoz#wkfz#gl#mlwbqdvfg#wkbwpkltfg#wkbwsqfglnjmbmwwkfloldj`boaz#wkf#wjnf`lmpjgfqjmdpklqw.ojufg?,psbm=?,b=`bm#af#vpfgufqz#ojwwoflmf#le#wkf#kbg#boqfbgzjmwfqsqfwfg`lnnvmj`bwfefbwvqfp#ledlufqmnfmw/?,mlp`qjsw=fmwfqfg#wkf!#kfjdkw>!0Jmgfsfmgfmwslsvobwjlmpobqdf.p`bof-#Bowklvdk#vpfg#jm#wkfgfpwqv`wjlmslppjajojwzpwbqwjmd#jmwtl#lq#nlqff{sqfppjlmppvalqgjmbwfobqdfq#wkbmkjpwlqz#bmg?,lswjlm=	@lmwjmfmwbofojnjmbwjmdtjoo#mlw#afsqb`wj`f#lejm#eqlmw#lepjwf#le#wkffmpvqf#wkbwwl#`qfbwf#bnjppjppjssjslwfmwjboozlvwpwbmgjmdafwwfq#wkbmtkbw#jp#mltpjwvbwfg#jmnfwb#mbnf>!WqbgjwjlmbopvddfpwjlmpWqbmpobwjlmwkf#elqn#lebwnlpskfqj`jgfloldj`bofmwfqsqjpfp`bo`vobwjmdfbpw#le#wkfqfnmbmwp#lesovdjmpsbdf,jmgf{-sks<qfnbjmfg#jmwqbmpelqnfgKf#tbp#bopltbp#boqfbgzpwbwjpwj`bojm#ebulq#leNjmjpwqz#lenlufnfmw#leelqnvobwjlmjp#qfrvjqfg?ojmh#qfo>!Wkjp#jp#wkf#?b#kqfe>!,slsvobqjyfgjmuloufg#jmbqf#vpfg#wlbmg#pfufqbonbgf#az#wkfpffnp#wl#afojhfoz#wkbwSbofpwjmjbmmbnfg#bewfqjw#kbg#affmnlpw#`lnnlmwl#qfefq#wlavw#wkjp#jp`lmpf`vwjufwfnslqbqjozJm#dfmfqbo/`lmufmwjlmpwbhfp#sob`fpvagjujpjlmwfqqjwlqjbolsfqbwjlmbosfqnbmfmwoztbp#obqdfozlvwaqfbh#lejm#wkf#sbpwelooltjmd#b#{nomp9ld>!=?b#`obpp>!`obpp>!wf{w@lmufqpjlm#nbz#af#vpfgnbmveb`wvqfbewfq#afjmd`ofbqej{!=	rvfpwjlm#letbp#fof`wfgwl#af`lnf#baf`bvpf#le#plnf#sflsofjmpsjqfg#azpv``fppevo#b#wjnf#tkfmnlqf#`lnnlmbnlmdpw#wkfbm#leej`jbotjgwk9233&8wf`kmloldz/tbp#bglswfgwl#hffs#wkfpfwwofnfmwpojuf#ajqwkpjmgf{-kwno!@lmmf`wj`vwbppjdmfg#wl%bns8wjnfp8b``lvmw#elqbojdm>qjdkwwkf#`lnsbmzbotbzp#affmqfwvqmfg#wljmuloufnfmwAf`bvpf#wkfwkjp#sfqjlg!#mbnf>!r!#`lmejmfg#wlb#qfpvow#leubovf>!!#,=jp#b`wvboozFmujqlmnfmw	?,kfbg=	@lmufqpfoz/=	?gju#jg>!3!#tjgwk>!2jp#sqlabaozkbuf#af`lnf`lmwqloojmdwkf#sqlaofn`jwjyfmp#leslojwj`jbmpqfb`kfg#wkfbp#fbqoz#bp9mlmf8#lufq?wbaof#`fooubojgjwz#legjqf`woz#wllmnlvpfgltmtkfqf#jw#jptkfm#jw#tbpnfnafqp#le#qfobwjlm#wlb``lnnlgbwfbolmd#tjwk#Jm#wkf#obwfwkf#Fmdojpkgfoj`jlvp!=wkjp#jp#mlwwkf#sqfpfmwje#wkfz#bqfbmg#ejmboozb#nbwwfq#le	\n?,gju=		?,p`qjsw=ebpwfq#wkbmnbilqjwz#lebewfq#tkj`k`lnsbqbwjufwl#nbjmwbjmjnsqluf#wkfbtbqgfg#wkffq!#`obpp>!eqbnfalqgfqqfpwlqbwjlmjm#wkf#pbnfbmbozpjp#lewkfjq#ejqpwGvqjmd#wkf#`lmwjmfmwbopfrvfm`f#leevm`wjlm+*xelmw.pjyf9#tlqh#lm#wkf?,p`qjsw=	?afdjmp#tjwkibubp`qjsw9`lmpwjwvfmwtbp#elvmgfgfrvjojaqjvnbppvnf#wkbwjp#djufm#azmffgp#wl#af`llqgjmbwfpwkf#ubqjlvpbqf#sbqw#lelmoz#jm#wkfpf`wjlmp#lejp#b#`lnnlmwkflqjfp#legjp`lufqjfpbppl`jbwjlmfgdf#le#wkfpwqfmdwk#leslpjwjlm#jmsqfpfmw.gbzvmjufqpboozwl#elqn#wkfavw#jmpwfbg`lqslqbwjlmbwwb`kfg#wljp#`lnnlmozqfbplmp#elq#%rvlw8wkf#`bm#af#nbgftbp#baof#wltkj`k#nfbmpavw#gjg#mlwlmNlvpfLufqbp#slppjaoflsfqbwfg#az`lnjmd#eqlnwkf#sqjnbqzbggjwjlm#leelq#pfufqbowqbmpefqqfgb#sfqjlg#lebqf#baof#wlkltfufq/#jwpklvog#kbufnv`k#obqdfq	\n?,p`qjsw=bglswfg#wkfsqlsfqwz#legjqf`wfg#azfeef`wjufoztbp#aqlvdkw`kjogqfm#leSqldqbnnjmdolmdfq#wkbmnbmvp`qjswptbq#bdbjmpwaz#nfbmp#lebmg#nlpw#lepjnjobq#wl#sqlsqjfwbqzlqjdjmbwjmdsqfpwjdjlvpdqbnnbwj`bof{sfqjfm`f-wl#nbhf#wkfJw#tbp#bopljp#elvmg#jm`lnsfwjwlqpjm#wkf#V-P-qfsob`f#wkfaqlvdkw#wkf`bo`vobwjlmeboo#le#wkfwkf#dfmfqbosqb`wj`boozjm#klmlq#leqfofbpfg#jmqfpjgfmwjbobmg#plnf#lehjmd#le#wkfqfb`wjlm#wl2pw#Fbqo#le`vowvqf#bmgsqjm`jsbooz?,wjwof=	##wkfz#`bm#afab`h#wl#wkfplnf#le#kjpf{slpvqf#wlbqf#pjnjobqelqn#le#wkfbggEbulqjwf`jwjyfmpkjssbqw#jm#wkfsflsof#tjwkjm#sqb`wj`fwl#`lmwjmvf%bns8njmvp8bssqlufg#az#wkf#ejqpw#booltfg#wkfbmg#elq#wkfevm`wjlmjmdsobzjmd#wkfplovwjlm#wlkfjdkw>!3!#jm#kjp#allhnlqf#wkbm#belooltp#wkf`qfbwfg#wkfsqfpfm`f#jm%maps8?,wg=mbwjlmbojpwwkf#jgfb#leb#`kbqb`wfqtfqf#elq`fg#`obpp>!awmgbzp#le#wkfefbwvqfg#jmpkltjmd#wkfjmwfqfpw#jmjm#sob`f#lewvqm#le#wkfwkf#kfbg#leOlqg#le#wkfslojwj`boozkbp#jwp#ltmFgv`bwjlmbobssqlubo#leplnf#le#wkffb`k#lwkfq/afkbujlq#lebmg#af`bvpfbmg#bmlwkfqbssfbqfg#lmqf`lqgfg#jmaob`h%rvlw8nbz#jm`ovgfwkf#tlqog$p`bm#ofbg#wlqfefqp#wl#balqgfq>!3!#dlufqmnfmw#tjmmjmd#wkfqfpvowfg#jm#tkjof#wkf#Tbpkjmdwlm/wkf#pvaif`w`jwz#jm#wkf=?,gju=	\n\nqfeof`w#wkfwl#`lnsofwfaf`bnf#nlqfqbgjlb`wjufqfif`wfg#aztjwklvw#bmzkjp#ebwkfq/tkj`k#`lvog`lsz#le#wkfwl#jmgj`bwfb#slojwj`bob``lvmwp#le`lmpwjwvwfptlqhfg#tjwkfq?,b=?,oj=le#kjp#ojefb``lnsbmjfg`ojfmwTjgwksqfufmw#wkfOfdjpobwjufgjeefqfmwozwldfwkfq#jmkbp#pfufqboelq#bmlwkfqwf{w#le#wkfelvmgfg#wkff#tjwk#wkf#jp#vpfg#elq`kbmdfg#wkfvpvbooz#wkfsob`f#tkfqftkfqfbp#wkf=#?b#kqfe>!!=?b#kqfe>!wkfnpfoufp/bowklvdk#kfwkbw#`bm#afwqbgjwjlmboqlof#le#wkfbp#b#qfpvowqfnluf@kjoggfpjdmfg#aztfpw#le#wkfPlnf#sflsofsqlgv`wjlm/pjgf#le#wkfmftpofwwfqpvpfg#az#wkfgltm#wl#wkfb``fswfg#azojuf#jm#wkfbwwfnswp#wllvwpjgf#wkfeqfrvfm`jfpKltfufq/#jmsqldqbnnfqpbw#ofbpw#jmbssql{jnbwfbowklvdk#jwtbp#sbqw#lebmg#ubqjlvpDlufqmlq#lewkf#bqwj`ofwvqmfg#jmwl=?b#kqfe>!,wkf#f`lmlnzjp#wkf#nlpwnlpw#tjgfoztlvog#obwfqbmg#sfqkbspqjpf#wl#wkfl``vqp#tkfmvmgfq#tkj`k`lmgjwjlmp-wkf#tfpwfqmwkflqz#wkbwjp#sqlgv`fgwkf#`jwz#lejm#tkj`k#kfpffm#jm#wkfwkf#`fmwqboavjogjmd#lenbmz#le#kjpbqfb#le#wkfjp#wkf#lmoznlpw#le#wkfnbmz#le#wkfwkf#TfpwfqmWkfqf#jp#mlf{wfmgfg#wlPwbwjpwj`bo`lopsbm>1#\x7Fpklqw#pwlqzslppjaof#wlwlsloldj`bo`qjwj`bo#leqfslqwfg#wlb#@kqjpwjbmgf`jpjlm#wljp#frvbo#wlsqlaofnp#leWkjp#`bm#afnfq`kbmgjpfelq#nlpw#leml#fujgfm`ffgjwjlmp#lefofnfmwp#jm%rvlw8-#Wkf`ln,jnbdfp,tkj`k#nbhfpwkf#sql`fppqfnbjmp#wkfojwfqbwvqf/jp#b#nfnafqwkf#slsvobqwkf#bm`jfmwsqlaofnp#jmwjnf#le#wkfgfefbwfg#azalgz#le#wkfb#eft#zfbqpnv`k#le#wkfwkf#tlqh#le@bojelqmjb/pfqufg#bp#bdlufqmnfmw-`lm`fswp#lenlufnfmw#jm\n\n?gju#jg>!jw!#ubovf>!obmdvbdf#lebp#wkfz#bqfsqlgv`fg#jmjp#wkbw#wkff{sobjm#wkfgju=?,gju=	Kltfufq#wkfofbg#wl#wkf\n?b#kqfe>!,tbp#dqbmwfgsflsof#kbuf`lmwjmvbooztbp#pffm#bpbmg#qfobwfgwkf#qlof#lesqlslpfg#azle#wkf#afpwfb`k#lwkfq-@lmpwbmwjmfsflsof#eqlngjbof`wp#lewl#qfujpjlmtbp#qfmbnfgb#plvq`f#lewkf#jmjwjboobvm`kfg#jmsqlujgf#wkfwl#wkf#tfpwtkfqf#wkfqfbmg#pjnjobqafwtffm#wtljp#bopl#wkfFmdojpk#bmg`lmgjwjlmp/wkbw#jw#tbpfmwjwofg#wlwkfnpfoufp-rvbmwjwz#leqbmpsbqfm`zwkf#pbnf#bpwl#iljm#wkf`lvmwqz#bmgwkjp#jp#wkfWkjp#ofg#wlb#pwbwfnfmw`lmwqbpw#wlobpwJmgf{Lewkqlvdk#kjpjp#gfpjdmfgwkf#wfqn#jpjp#sqlujgfgsqlwf`w#wkfmd?,b=?,oj=Wkf#`vqqfmwwkf#pjwf#lepvapwbmwjbof{sfqjfm`f/jm#wkf#Tfpwwkfz#pklvogpolufm(ajmb`lnfmwbqjlpvmjufqpjgbg`lmgj`jlmfpb`wjujgbgfpf{sfqjfm`jbwf`mlold/Absqlgv``j/_msvmwvb`j/_mbsoj`b`j/_m`lmwqbpf/]b`bwfdlq/Abpqfdjpwqbqpfsqlefpjlmbowqbwbnjfmwlqfd/Apwqbwfpf`qfwbq/Absqjm`jsbofpsqlwf``j/_mjnslqwbmwfpjnslqwbm`jbslpjajojgbgjmwfqfpbmwf`qf`jnjfmwlmf`fpjgbgfppvp`qjajqpfbpl`jb`j/_mgjpslmjaofpfubovb`j/_mfpwvgjbmwfpqfpslmpbaofqfplov`j/_mdvbgbobibqbqfdjpwqbglplslqwvmjgbg`lnfq`jbofpelwldqbe/Abbvwlqjgbgfpjmdfmjfq/Abwfofujpj/_m`lnsfwfm`jblsfqb`jlmfpfpwbaof`jglpjnsofnfmwfb`wvbonfmwfmbufdb`j/_m`lmelqnjgbgojmf.kfjdkw9elmw.ebnjoz9!#9#!kwws9,,bssoj`bwjlmpojmh!#kqfe>!psf`jej`booz,,?"X@GBWBX	Lqdbmjybwjlmgjpwqjavwjlm3s{8#kfjdkw9qfobwjlmpkjsgfuj`f.tjgwk?gju#`obpp>!?obafo#elq>!qfdjpwqbwjlm?,mlp`qjsw=	,jmgf{-kwno!tjmglt-lsfm+#"jnslqwbmw8bssoj`bwjlm,jmgfsfmgfm`f,,ttt-dlldoflqdbmjybwjlmbvwl`lnsofwfqfrvjqfnfmwp`lmpfqubwjuf?elqn#mbnf>!jmwfoof`wvbonbqdjm.ofew92;wk#`fmwvqzbm#jnslqwbmwjmpwjwvwjlmpbaaqfujbwjlm?jnd#`obpp>!lqdbmjpbwjlm`jujojybwjlm2:wk#`fmwvqzbq`kjwf`wvqfjm`lqslqbwfg13wk#`fmwvqz.`lmwbjmfq!=nlpw#mlwbaoz,=?,b=?,gju=mlwjej`bwjlm$vmgfejmfg$*Evqwkfqnlqf/afojfuf#wkbwjmmfqKWNO#>#sqjlq#wl#wkfgqbnbwj`boozqfefqqjmd#wlmfdlwjbwjlmpkfbgrvbqwfqpPlvwk#Beqj`bvmpv``fppevoSfmmpzoubmjbBp#b#qfpvow/?kwno#obmd>!%ow8,pvs%dw8gfbojmd#tjwkskjobgfoskjbkjpwlqj`booz*8?,p`qjsw=	sbggjmd.wls9f{sfqjnfmwbodfwBwwqjavwfjmpwqv`wjlmpwf`kmloldjfpsbqw#le#wkf#>evm`wjlm+*xpvap`qjswjlmo-gwg!=	?kwdfldqbskj`bo@lmpwjwvwjlm$/#evm`wjlm+pvsslqwfg#azbdqj`vowvqbo`lmpwqv`wjlmsvaoj`bwjlmpelmw.pjyf9#2b#ubqjfwz#le?gju#pwzof>!Fm`z`olsfgjbjeqbnf#pq`>!gfnlmpwqbwfgb``lnsojpkfgvmjufqpjwjfpGfnldqbskj`p*8?,p`qjsw=?gfgj`bwfg#wlhmltofgdf#lepbwjpeb`wjlmsbqwj`vobqoz?,gju=?,gju=Fmdojpk#+VP*bssfmg@kjog+wqbmpnjppjlmp-#Kltfufq/#jmwfoojdfm`f!#wbajmgf{>!eolbw9qjdkw8@lnnlmtfbowkqbmdjmd#eqlnjm#tkj`k#wkfbw#ofbpw#lmfqfsqlgv`wjlmfm`z`olsfgjb8elmw.pjyf92ivqjpgj`wjlmbw#wkbw#wjnf!=?b#`obpp>!Jm#bggjwjlm/gfp`qjswjlm(`lmufqpbwjlm`lmwb`w#tjwkjp#dfmfqboozq!#`lmwfmw>!qfsqfpfmwjmd%ow8nbwk%dw8sqfpfmwbwjlml``bpjlmbooz?jnd#tjgwk>!mbujdbwjlm!=`lnsfmpbwjlm`kbnsjlmpkjsnfgjb>!boo!#ujlobwjlm#leqfefqfm`f#wlqfwvqm#wqvf8Pwqj`w,,FM!#wqbmpb`wjlmpjmwfqufmwjlmufqjej`bwjlmJmelqnbwjlm#gjeej`vowjfp@kbnsjlmpkjs`bsbajojwjfp?"Xfmgje^..=~	?,p`qjsw=	@kqjpwjbmjwzelq#f{bnsof/Sqlefppjlmboqfpwqj`wjlmppvddfpw#wkbwtbp#qfofbpfg+pv`k#bp#wkfqfnluf@obpp+vmfnsolznfmwwkf#Bnfqj`bmpwqv`wvqf#le,jmgf{-kwno#svaojpkfg#jmpsbm#`obpp>!!=?b#kqfe>!,jmwqlgv`wjlmafolmdjmd#wl`objnfg#wkbw`lmpfrvfm`fp?nfwb#mbnf>!Dvjgf#wl#wkflufqtkfonjmdbdbjmpw#wkf#`lm`fmwqbwfg/	-mlmwlv`k#lapfqubwjlmp?,b=	?,gju=	e#+gl`vnfmw-alqgfq9#2s{#xelmw.pjyf92wqfbwnfmw#le3!#kfjdkw>!2nlgjej`bwjlmJmgfsfmgfm`fgjujgfg#jmwldqfbwfq#wkbmb`kjfufnfmwpfpwbaojpkjmdIbubP`qjsw!#mfufqwkfofpppjdmjej`bm`fAqlbg`bpwjmd=%maps8?,wg=`lmwbjmfq!=	pv`k#bp#wkf#jmeovfm`f#leb#sbqwj`vobqpq`>$kwws9,,mbujdbwjlm!#kboe#le#wkf#pvapwbmwjbo#%maps8?,gju=bgubmwbdf#legjp`lufqz#leevmgbnfmwbo#nfwqlslojwbmwkf#lsslpjwf!#{no9obmd>!gfojafqbwfozbojdm>`fmwfqfulovwjlm#lesqfpfqubwjlmjnsqlufnfmwpafdjmmjmd#jmIfpvp#@kqjpwSvaoj`bwjlmpgjpbdqffnfmwwf{w.bojdm9q/#evm`wjlm+*pjnjobqjwjfpalgz=?,kwno=jp#`vqqfmwozboskbafwj`bojp#plnfwjnfpwzsf>!jnbdf,nbmz#le#wkf#eolt9kjggfm8bubjobaof#jmgfp`qjaf#wkff{jpwfm`f#leboo#lufq#wkfwkf#Jmwfqmfw\n?vo#`obpp>!jmpwboobwjlmmfjdkalqkllgbqnfg#elq`fpqfgv`jmd#wkf`lmwjmvfp#wlMlmfwkfofpp/wfnsfqbwvqfp	\n\n?b#kqfe>!`olpf#wl#wkff{bnsofp#le#jp#balvw#wkf+pff#afolt*-!#jg>!pfbq`ksqlefppjlmbojp#bubjobaofwkf#leej`jbo\n\n?,p`qjsw=		\n\n?gju#jg>!b``fofqbwjlmwkqlvdk#wkf#Kboo#le#Ebnfgfp`qjswjlmpwqbmpobwjlmpjmwfqefqfm`f#wzsf>$wf{w,qf`fmw#zfbqpjm#wkf#tlqogufqz#slsvobqxab`hdqlvmg9wqbgjwjlmbo#plnf#le#wkf#`lmmf`wfg#wlf{soljwbwjlmfnfqdfm`f#le`lmpwjwvwjlmB#Kjpwlqz#lepjdmjej`bmw#nbmveb`wvqfgf{sf`wbwjlmp=?mlp`qjsw=?`bm#af#elvmgaf`bvpf#wkf#kbp#mlw#affmmfjdkalvqjmdtjwklvw#wkf#bggfg#wl#wkf\n?oj#`obpp>!jmpwqvnfmwboPlujfw#Vmjlmb`hmltofgdfgtkj`k#`bm#afmbnf#elq#wkfbwwfmwjlm#wlbwwfnswp#wl#gfufolsnfmwpJm#eb`w/#wkf?oj#`obpp>!bjnsoj`bwjlmppvjwbaof#elqnv`k#le#wkf#`lolmjybwjlmsqfpjgfmwjbo`bm`foAvaaof#Jmelqnbwjlmnlpw#le#wkf#jp#gfp`qjafgqfpw#le#wkf#nlqf#lq#ofppjm#PfswfnafqJmwfoojdfm`fpq`>!kwws9,,s{8#kfjdkw9#bubjobaof#wlnbmveb`wvqfqkvnbm#qjdkwpojmh#kqfe>!,bubjobajojwzsqlslqwjlmbolvwpjgf#wkf#bpwqlmlnj`bokvnbm#afjmdpmbnf#le#wkf#bqf#elvmg#jmbqf#abpfg#lmpnboofq#wkbmb#sfqplm#tklf{sbmpjlm#lebqdvjmd#wkbwmlt#hmltm#bpJm#wkf#fbqozjmwfqnfgjbwfgfqjufg#eqlnP`bmgjmbujbm?,b=?,gju=	`lmpjgfq#wkfbm#fpwjnbwfgwkf#Mbwjlmbo?gju#jg>!sbdqfpvowjmd#jm`lnnjppjlmfgbmboldlvp#wlbqf#qfrvjqfg,vo=	?,gju=	tbp#abpfg#lmbmg#af`bnf#b%maps8%maps8w!#ubovf>!!#tbp#`bswvqfgml#nlqf#wkbmqfpsf`wjufoz`lmwjmvf#wl#=	?kfbg=	?tfqf#`qfbwfgnlqf#dfmfqbojmelqnbwjlm#vpfg#elq#wkfjmgfsfmgfmw#wkf#Jnsfqjbo`lnslmfmw#lewl#wkf#mlqwkjm`ovgf#wkf#@lmpwqv`wjlmpjgf#le#wkf#tlvog#mlw#afelq#jmpwbm`fjmufmwjlm#lenlqf#`lnsof{`loof`wjufozab`hdqlvmg9#wf{w.bojdm9#jwp#lqjdjmbojmwl#b``lvmwwkjp#sql`fppbm#f{wfmpjufkltfufq/#wkfwkfz#bqf#mlwqfif`wfg#wkf`qjwj`jpn#legvqjmd#tkj`ksqlabaoz#wkfwkjp#bqwj`of+evm`wjlm+*xJw#pklvog#afbm#bdqffnfmwb``jgfmwboozgjeefqp#eqlnBq`kjwf`wvqfafwwfq#hmltmbqqbmdfnfmwpjmeovfm`f#lmbwwfmgfg#wkfjgfmwj`bo#wlplvwk#le#wkfsbpp#wkqlvdk{no!#wjwof>!tfjdkw9alog8`qfbwjmd#wkfgjpsobz9mlmfqfsob`fg#wkf?jnd#pq`>!,jkwwsp9,,ttt-Tlqog#Tbq#JJwfpwjnlmjbopelvmg#jm#wkfqfrvjqfg#wl#bmg#wkbw#wkfafwtffm#wkf#tbp#gfpjdmfg`lmpjpwp#le#`lmpjgfqbaozsvaojpkfg#azwkf#obmdvbdf@lmpfqubwjlm`lmpjpwfg#leqfefq#wl#wkfab`h#wl#wkf#`pp!#nfgjb>!Sflsof#eqln#bubjobaof#lmsqlufg#wl#afpvddfpwjlmp!tbp#hmltm#bpubqjfwjfp#leojhfoz#wl#af`lnsqjpfg#lepvsslqw#wkf#kbmgp#le#wkf`lvsofg#tjwk`lmmf`w#bmg#alqgfq9mlmf8sfqelqnbm`fpafelqf#afjmdobwfq#af`bnf`bo`vobwjlmplewfm#`boofgqfpjgfmwp#lenfbmjmd#wkbw=?oj#`obpp>!fujgfm`f#elqf{sobmbwjlmpfmujqlmnfmwp!=?,b=?,gju=tkj`k#booltpJmwqlgv`wjlmgfufolsfg#azb#tjgf#qbmdflm#afkboe#leubojdm>!wls!sqjm`jsof#lebw#wkf#wjnf/?,mlp`qjsw=pbjg#wl#kbufjm#wkf#ejqpwtkjof#lwkfqpkzslwkfwj`boskjolplskfqpsltfq#le#wkf`lmwbjmfg#jmsfqelqnfg#azjmbajojwz#wltfqf#tqjwwfmpsbm#pwzof>!jmsvw#mbnf>!wkf#rvfpwjlmjmwfmgfg#elqqfif`wjlm#lejnsojfp#wkbwjmufmwfg#wkfwkf#pwbmgbqgtbp#sqlabaozojmh#afwtffmsqlefpplq#lejmwfqb`wjlmp`kbmdjmd#wkfJmgjbm#L`fbm#`obpp>!obpwtlqhjmd#tjwk$kwws9,,ttt-zfbqp#afelqfWkjp#tbp#wkfqf`qfbwjlmbofmwfqjmd#wkfnfbpvqfnfmwpbm#f{wqfnfozubovf#le#wkfpwbqw#le#wkf	?,p`qjsw=		bm#feelqw#wljm`qfbpf#wkfwl#wkf#plvwkpsb`jmd>!3!=pveej`jfmwozwkf#Fvqlsfbm`lmufqwfg#wl`ofbqWjnflvwgjg#mlw#kbuf`lmpfrvfmwozelq#wkf#mf{wf{wfmpjlm#lef`lmlnj`#bmgbowklvdk#wkfbqf#sqlgv`fgbmg#tjwk#wkfjmpveej`jfmwdjufm#az#wkfpwbwjmd#wkbwf{sfmgjwvqfp?,psbm=?,b=	wklvdkw#wkbwlm#wkf#abpjp`foosbggjmd>jnbdf#le#wkfqfwvqmjmd#wljmelqnbwjlm/pfsbqbwfg#azbppbppjmbwfgp!#`lmwfmw>!bvwklqjwz#lemlqwktfpwfqm?,gju=	?gju#!=?,gju=	##`lmpvowbwjlm`lnnvmjwz#lewkf#mbwjlmbojw#pklvog#afsbqwj`jsbmwp#bojdm>!ofewwkf#dqfbwfpwpfof`wjlm#lepvsfqmbwvqbogfsfmgfmw#lmjp#nfmwjlmfgbooltjmd#wkftbp#jmufmwfgb``lnsbmzjmdkjp#sfqplmbobubjobaof#bwpwvgz#le#wkflm#wkf#lwkfqf{f`vwjlm#leKvnbm#Qjdkwpwfqnp#le#wkfbppl`jbwjlmpqfpfbq`k#bmgpv``ffgfg#azgfefbwfg#wkfbmg#eqln#wkfavw#wkfz#bqf`lnnbmgfq#lepwbwf#le#wkfzfbqp#le#bdfwkf#pwvgz#le?vo#`obpp>!psob`f#jm#wkftkfqf#kf#tbp?oj#`obpp>!ewkfqf#bqf#mltkj`k#af`bnfkf#svaojpkfgf{sqfppfg#jmwl#tkj`k#wkf`lnnjppjlmfqelmw.tfjdkw9wfqqjwlqz#lef{wfmpjlmp!=Qlnbm#Fnsjqffrvbo#wl#wkfJm#`lmwqbpw/kltfufq/#bmgjp#wzsj`boozbmg#kjp#tjef+bopl#`boofg=?vo#`obpp>!feef`wjufoz#fuloufg#jmwlpffn#wl#kbuftkj`k#jp#wkfwkfqf#tbp#mlbm#f{`foofmwboo#le#wkfpfgfp`qjafg#azJm#sqb`wj`f/aqlbg`bpwjmd`kbqdfg#tjwkqfeof`wfg#jmpvaif`wfg#wlnjojwbqz#bmgwl#wkf#sljmwf`lmlnj`boozpfwWbqdfwjmdbqf#b`wvboozuj`wlqz#lufq+*8?,p`qjsw=`lmwjmvlvpozqfrvjqfg#elqfulovwjlmbqzbm#feef`wjufmlqwk#le#wkf/#tkj`k#tbp#eqlmw#le#wkflq#lwkfqtjpfplnf#elqn#lekbg#mlw#affmdfmfqbwfg#azjmelqnbwjlm-sfqnjwwfg#wljm`ovgfp#wkfgfufolsnfmw/fmwfqfg#jmwlwkf#sqfujlvp`lmpjpwfmwozbqf#hmltm#bpwkf#ejfog#lewkjp#wzsf#ledjufm#wl#wkfwkf#wjwof#le`lmwbjmp#wkfjmpwbm`fp#lejm#wkf#mlqwkgvf#wl#wkfjqbqf#gfpjdmfg`lqslqbwjlmptbp#wkbw#wkflmf#le#wkfpfnlqf#slsvobqpv``ffgfg#jmpvsslqw#eqlnjm#gjeefqfmwglnjmbwfg#azgfpjdmfg#elqltmfqpkjs#lebmg#slppjaozpwbmgbqgjyfgqfpslmpfWf{wtbp#jmwfmgfgqf`fjufg#wkfbppvnfg#wkbwbqfbp#le#wkfsqjnbqjoz#jmwkf#abpjp#lejm#wkf#pfmpfb``lvmwp#elqgfpwqlzfg#azbw#ofbpw#wtltbp#gf`obqfg`lvog#mlw#afPf`qfwbqz#lebssfbq#wl#afnbqdjm.wls92,]_p(\x7F_p(\',df*xwkqlt#f~8wkf#pwbqw#lewtl#pfsbqbwfobmdvbdf#bmgtkl#kbg#affmlsfqbwjlm#legfbwk#le#wkfqfbo#mvnafqp\n?ojmh#qfo>!sqlujgfg#wkfwkf#pwlqz#le`lnsfwjwjlmpfmdojpk#+VH*fmdojpk#+VP*<p<R<Q<_<R<W<M=l<S=m<V<T=m=l<S=m<V<T=m=l<S=m<V<R5h4U4]4D5f4E\nAOGx\bTA\nzk\vBl\bQ\x7F\bTA\nzk\vUm\bQ\x7F\bTA\nzk\npeu|	i@	cT\bVV\n\\}\nxS	VptSk`	[X	[X\vHR\bPv\bTW\bUe\n\x7Fa\bQp\v_W\vWs\nxS\vAz\n_yKhjmelqnb`j/_mkfqqbnjfmwbpfof`wq/_mj`lgfp`qjs`j/_m`obpjej`bglp`lml`jnjfmwlsvaoj`b`j/_mqfob`jlmbgbpjmelqn/Mwj`bqfob`jlmbglpgfsbqwbnfmwlwqbabibglqfpgjqf`wbnfmwfbzvmwbnjfmwlnfq`bglOjaqf`lmw/M`wfmlpkbajwb`jlmfp`vnsojnjfmwlqfpwbvqbmwfpgjpslpj`j/_m`lmpf`vfm`jbfof`wq/_mj`bbsoj`b`jlmfpgfp`lmf`wbgljmpwbob`j/_mqfbojyb`j/_mvwjojyb`j/_mfm`j`olsfgjbfmefqnfgbgfpjmpwqvnfmwlpf{sfqjfm`jbpjmpwjwv`j/_msbqwj`vobqfppva`bwfdlqjb=n<R<W=`<V<R<L<R=m=m<T<T=l<\\<]<R=n=g<]<R<W=`=d<Y<S=l<R=m=n<R<P<R<Z<Y=n<Y<X=l=o<_<T=i=m<W=o=k<\\<Y=m<Y<U=k<\\=m<^=m<Y<_<X<\\<L<R=m=m<T=c<p<R=m<V<^<Y<X=l=o<_<T<Y<_<R=l<R<X<\\<^<R<S=l<R=m<X<\\<Q<Q=g=i<X<R<W<Z<Q=g<T<P<Y<Q<Q<R<p<R=m<V<^=g=l=o<]<W<Y<U<p<R=m<V<^<\\=m=n=l<\\<Q=g<Q<T=k<Y<_<R=l<\\<]<R=n<Y<X<R<W<Z<Y<Q=o=m<W=o<_<T=n<Y<S<Y=l=`<r<X<Q<\\<V<R<S<R=n<R<P=o=l<\\<]<R=n=o<\\<S=l<Y<W=c<^<R<R<]=e<Y<R<X<Q<R<_<R=m<^<R<Y<_<R=m=n<\\=n=`<T<X=l=o<_<R<U=h<R=l=o<P<Y=i<R=l<R=d<R<S=l<R=n<T<^=m=m=g<W<V<\\<V<\\<Z<X=g<U<^<W<\\=m=n<T<_=l=o<S<S=g<^<P<Y=m=n<Y=l<\\<]<R=n<\\=m<V<\\<[<\\<W<S<Y=l<^=g<U<X<Y<W<\\=n=`<X<Y<Q=`<_<T<S<Y=l<T<R<X<]<T<[<Q<Y=m<R=m<Q<R<^<Y<P<R<P<Y<Q=n<V=o<S<T=n=`<X<R<W<Z<Q<\\=l<\\<P<V<\\=i<Q<\\=k<\\<W<R<L<\\<]<R=n<\\<N<R<W=`<V<R=m<R<^=m<Y<P<^=n<R=l<R<U<Q<\\=k<\\<W<\\=m<S<T=m<R<V=m<W=o<Z<]=g=m<T=m=n<Y<P<S<Y=k<\\=n<T<Q<R<^<R<_<R<S<R<P<R=e<T=m<\\<U=n<R<^<S<R=k<Y<P=o<S<R<P<R=e=`<X<R<W<Z<Q<R=m=m=g<W<V<T<]=g=m=n=l<R<X<\\<Q<Q=g<Y<P<Q<R<_<T<Y<S=l<R<Y<V=n<M<Y<U=k<\\=m<P<R<X<Y<W<T=n<\\<V<R<_<R<R<Q<W<\\<U<Q<_<R=l<R<X<Y<^<Y=l=m<T=c=m=n=l<\\<Q<Y=h<T<W=`<P=g=o=l<R<^<Q=c=l<\\<[<Q=g=i<T=m<V<\\=n=`<Q<Y<X<Y<W=b=c<Q<^<\\=l=c<P<Y<Q=`=d<Y<P<Q<R<_<T=i<X<\\<Q<Q<R<U<[<Q<\\=k<T=n<Q<Y<W=`<[=c=h<R=l=o<P<\\<N<Y<S<Y=l=`<P<Y=m=c=j<\\<[<\\=e<T=n=g<w=o=k=d<T<Y\fHD\fHU\fIl\fHn\fHy\fH\\\fHD\fIk\fHi\fHF\fHD\fIk\fHy\fHS\fHC\fHR\fHy\fH\\\fIk\fHn\fHi\fHD\fIa\fHC\fHy\fIa\fHC\fHR\fH{\fHR\fHk\fHM\fH@\fHR\fH\\\fIk\fHy\fHS\fHT\fIl\fHJ\fHS\fHC\fHR\fHF\fHU\fH^\fIk\fHT\fHS\fHn\fHU\fHA\fHR\fH\\\fHH\fHi\fHF\fHD\fIl\fHY\fHR\fH^\fIk\fHT\fIk\fHY\fHR\fHy\fH\\\fHH\fIk\fHB\fIk\fH\\\fIk\fHU\fIg\fHD\fIk\fHT\fHy\fHH\fIk\fH@\fHU\fIm\fHH\fHT\fHR\fHk\fHs\fHU\fIg\fH{\fHR\fHp\fHR\fHD\fIk\fHB\fHS\fHD\fHs\fHy\fH\\\fHH\fHR\fHy\fH\\\fHD\fHR\fHe\fHD\fHy\fIk\fHC\fHU\fHR\fHm\fHT\fH@\fHT\fIk\fHA\fHR\fH[\fHR\fHj\fHF\fHy\fIk\fH^\fHS\fHC\fIk\fHZ\fIm\fH\\\fIn\fHk\fHT\fHy\fIk\fHt\fHn\fHs\fIk\fHB\fIk\fH\\\fIl\fHT\fHy\fHH\fHR\fHB\fIk\fH\\\fHR\fH^\fIk\fHy\fH\\\fHi\fHK\fHS\fHy\fHi\fHF\fHD\fHR\fHT\fHB\fHR\fHp\fHB\fIm\fHq\fIk\fHy\fHR\fH\\\fHO\fHU\fIg\fHH\fHR\fHy\fHM\fHP\fIl\fHC\fHU\fHR\fHn\fHU\fIg\fHs\fH^\fHZ\fH@\fIa\fHJ\fH^\fHS\fHC\fHR\fHp\fIl\fHY\fHD\fHp\fHR\fHH\fHR\fHy\fId\fHT\fIk\fHj\fHF\fHy\fHR\fHY\fHR\fH^\fIl\fHJ\fIk\fHD\fIk\fHF\fIn\fH\\\fIl\fHF\fHR\fHD\fIl\fHe\fHT\fHy\fIk\fHU\fIg\fH{\fIl\fH@\fId\fHL\fHy\fHj\fHF\fHy\fIl\fHY\fH\\\fIa\fH[\fH{\fHR\fHn\fHY\fHj\fHF\fHy\fIg\fHp\fHS\fH^\fHR\fHp\fHR\fHD\fHR\fHT\fHU\fHB\fHH\fHU\fHB\fIk\fHn\fHe\fHD\fHy\fIl\fHC\fHR\fHU\fIn\fHJ\fH\\\fIa\fHp\fHT\fIn\fHv\fIl\fHF\fHT\fHn\fHJ\fHT\fHY\fHR\fH^\fHU\fIg\fHD\fHR\fHU\fIg\fHH\fIl\fHp\fId\fHT\fIk\fHY\fHR\fHF\fHT\fHp\fHD\fHH\fHR\fHD\fIk\fHH\fHR\fHp\fHR\fH\\\fIl\fHt\fHR\fHC\fH^\fHp\fHS\fH^\fIk\fHD\fIl\fHv\fIk\fHp\fHR\fHn\fHv\fHF\fHH\fIa\fH\\\fH{\fIn\fH{\fH^\fHp\fHR\fHH\fIk\fH@\fHR\fHU\fH\\\fHj\fHF\fHD\fIk\fHY\fHR\fHU\fHD\fHk\fHT\fHy\fHR\fHT\fIm\fH@\fHU\fH\\\fHU\fHD\fIk\fHk\fHT\fHT\fIk\fHT\fHU\fHS\fHH\fH@\fHM\fHP\fIk\fHt\fHs\fHD\fHR\fHH\fH^\fHR\fHZ\fHF\fHR\fHn\fHv\fHZ\fIa\fH\\\fIl\fH@\fHM\fHP\fIl\fHU\fIg\fHH\fIk\fHT\fHR\fHd\fHs\fHZ\fHR\fHC\fHJ\fHT\fHy\fHH\fIl\fHp\fHR\fHH\fIl\fHY\fHR\fH^\fHR\fHU\fHp\fHR\fH\\\fHF\fHs\fHD\fHR\fH\\\fHz\fHD\fIk\fHT\fHM\fHP\fHy\fHB\fHS\fH^\fHR\fHe\fHT\fHy\fIl\fHy\fIk\fHY\fH^\fH^\fH{\fHH\fHR\fHz\fHR\fHD\fHR\fHi\fH\\\fIa\fHI\fHp\fHU\fHR\fHn\fHJ\fIk\fHz\fHR\fHF\fHU\fH^\fIl\fHD\fHS\fHC\fHB\fH@\fHS\fHD\fHR\fH@\fId\fHn\fHy\fHy\fHU\fIl\fHn\fHy\fHU\fHD\fHR\fHJ\fIk\fHH\fHR\fHU\fHB\fH^\fIk\fHy\fHR\fHG\fIl\fHp\fH@\fHy\fHS\fHH\fIm\fH\\\fHH\fHB\fHR\fHn\fH{\fHY\fHU\fIl\fHn\fH\\\fIg\fHp\fHP\fHB\fHS\fH^\fIl\fHj\fH\\\fIg\fHF\fHT\fIk\fHD\fHR\fHC\fHR\fHJ\fHY\fH^\fIk\fHD\fIk\fHz\fHR\fHH\fHR\fHy\fH\\\fIl\fH@\fHe\fHD\fHy\fHR\fHp\fHY\fHR\fH@\fHF\fIn\fH\\\fHR\fH@\fHM\fHP\fHR\fHT\fI`\fHJ\fHR\fHZ\fIk\fHC\fH\\\fHy\fHS\fHC\fIk\fHy\fHU\fHR\fHn\fHi\fHy\fHT\fH\\\fH@\fHD\fHR\fHc\fHY\fHU\fHR\fHn\fHT\fIa\fHI\fH^\fHB\fHS\fH^\fIk\fH^\fIk\fHz\fHy\fHY\fHS\fH[\fHC\fHy\fIa\fH\\\fHn\fHT\fHB\fIn\fHU\fHI\fHR\fHD\fHR4F4_4F4[5f4U5i4X4K4]5o4E4D5d4K4_4[4E4K5h4Y5m4A4E5i5d4K4Z5f4U4K5h4B4K4Y4E4K5h5i4^5f4C4K5h4U4K5i4E4K5h5o4K4F4D4K5h4]4C5d4C4D4]5j4K5i4@4K5h4C5d5h4E4K5h4U4K5h5i4K5h5i5d5n4U4K5h4U4]4D5f4K5h4_4]5f4U4K5h4@5d4K5h4K5h4\\5k4K4D4K5h4A5f4K4E4K5h4A5n5d5n4K5h5o4]5f5i4K5h4U4]4K5n5i4A5m5d4T4E4K5h4G4K5j5f5i4X4K5k4C4E4K5h5i4]4O4E4K5h5n4]4N5j4K5h4X4D4K4D4K5h4A5d4K4]4K5h4@4C5f4C4K5h4O4_4]4E4K5h4U5h5d5i5i4@5i5d4U4E4K5h4]4A5i5j4K5h5j5n4K4[5m5h4_4[5f5j4K5h5o5d5f4F4K5h4C5j5f4K4D4]5o4K4F5k4K5h4]5f4K4Z4F4A5f4K4F5f4D4F5d5n5f4F4K5h4O5d5h5e4K5h4D4]5f4C4K5h5o5h4K5i4K5h4]4K4D4[4K5h4X4B4Y5f4_5f4K4]4K4F4K5h4G4K5h4G4K5h4Y5h4K4E4K5h4A4C5f4G4K5h4^5d4K4]4K5h4B5h5f4@4K5h4@5i5f4U4K5h4U4K5i5k4K5h4@5i4K5h4K5h4_4K4U4E5i4X4K5k4C5k4K5h4]4J5f4_4K5h4C4B5d5h4K5h5m5j5f4E4K5h5o4F4K4D4K5h4C5d4]5f4K5h4C4]5d4_4K4_4F4V4]5n4F4Y4K5i5f5i4K5h4D5j4K4F4K5h4U4T5f5ifmwfqwbjmnfmwvmgfqpwbmgjmd#>#evm`wjlm+*-isd!#tjgwk>!`lmejdvqbwjlm-smd!#tjgwk>!?algz#`obpp>!Nbwk-qbmgln+*`lmwfnslqbqz#Vmjwfg#Pwbwfp`jq`vnpwbm`fp-bssfmg@kjog+lqdbmjybwjlmp?psbm#`obpp>!!=?jnd#pq`>!,gjpwjmdvjpkfgwklvpbmgp#le#`lnnvmj`bwjlm`ofbq!=?,gju=jmufpwjdbwjlmebuj`lm-j`l!#nbqdjm.qjdkw9abpfg#lm#wkf#Nbppb`kvpfwwpwbaof#alqgfq>jmwfqmbwjlmbobopl#hmltm#bpsqlmvm`jbwjlmab`hdqlvmg9 esbggjmd.ofew9Elq#f{bnsof/#njp`foobmflvp%ow8,nbwk%dw8spz`kloldj`bojm#sbqwj`vobqfbq`k!#wzsf>!elqn#nfwklg>!bp#lsslpfg#wlPvsqfnf#@lvqwl``bpjlmbooz#Bggjwjlmbooz/Mlqwk#Bnfqj`bs{8ab`hdqlvmglsslqwvmjwjfpFmwfqwbjmnfmw-wlOltfq@bpf+nbmveb`wvqjmdsqlefppjlmbo#`lnajmfg#tjwkElq#jmpwbm`f/`lmpjpwjmd#le!#nb{ofmdwk>!qfwvqm#ebopf8`lmp`jlvpmfppNfgjwfqqbmfbmf{wqblqgjmbqzbppbppjmbwjlmpvapfrvfmwoz#avwwlm#wzsf>!wkf#mvnafq#lewkf#lqjdjmbo#`lnsqfkfmpjufqfefqp#wl#wkf?,vo=	?,gju=	skjolplskj`bool`bwjlm-kqfetbp#svaojpkfgPbm#Eqbm`jp`l+evm`wjlm+*x	?gju#jg>!nbjmplskjpwj`bwfgnbwkfnbwj`bo#,kfbg=	?algzpvddfpwp#wkbwgl`vnfmwbwjlm`lm`fmwqbwjlmqfobwjlmpkjspnbz#kbuf#affm+elq#f{bnsof/Wkjp#bqwj`of#jm#plnf#`bpfpsbqwp#le#wkf#gfejmjwjlm#leDqfbw#Aqjwbjm#`foosbggjmd>frvjubofmw#wlsob`fklogfq>!8#elmw.pjyf9#ivpwjej`bwjlmafojfufg#wkbwpveefqfg#eqlnbwwfnswfg#wl#ofbgfq#le#wkf`qjsw!#pq`>!,+evm`wjlm+*#xbqf#bubjobaof	\n?ojmh#qfo>!#pq`>$kwws9,,jmwfqfpwfg#jm`lmufmwjlmbo#!#bow>!!#,=?,bqf#dfmfqboozkbp#bopl#affmnlpw#slsvobq#`lqqfpslmgjmd`qfgjwfg#tjwkwzof>!alqgfq9?,b=?,psbm=?,-dje!#tjgwk>!?jeqbnf#pq`>!wbaof#`obpp>!jmojmf.aol`h8b``lqgjmd#wl#wldfwkfq#tjwkbssql{jnbwfozsbqojbnfmwbqznlqf#bmg#nlqfgjpsobz9mlmf8wqbgjwjlmboozsqfglnjmbmwoz%maps8\x7F%maps8%maps8?,psbm=#`foopsb`jmd>?jmsvw#mbnf>!lq!#`lmwfmw>!`lmwqlufqpjbosqlsfqwz>!ld9,{.pkl`htbuf.gfnlmpwqbwjlmpvqqlvmgfg#azMfufqwkfofpp/tbp#wkf#ejqpw`lmpjgfqbaof#Bowklvdk#wkf#`loobalqbwjlmpklvog#mlw#afsqlslqwjlm#le?psbm#pwzof>!hmltm#bp#wkf#pklqwoz#bewfqelq#jmpwbm`f/gfp`qjafg#bp#,kfbg=	?algz#pwbqwjmd#tjwkjm`qfbpjmdoz#wkf#eb`w#wkbwgjp`vppjlm#lenjggof#le#wkfbm#jmgjujgvbogjeej`vow#wl#sljmw#le#ujftklnlpf{vbojwzb``fswbm`f#le?,psbm=?,gju=nbmveb`wvqfqplqjdjm#le#wkf`lnnlmoz#vpfgjnslqwbm`f#legfmlnjmbwjlmpab`hdqlvmg9# ofmdwk#le#wkfgfwfqnjmbwjlmb#pjdmjej`bmw!#alqgfq>!3!=qfulovwjlmbqzsqjm`jsofp#lejp#`lmpjgfqfgtbp#gfufolsfgJmgl.Fvqlsfbmuvomfqbaof#wlsqlslmfmwp#lebqf#plnfwjnfp`olpfq#wl#wkfMft#Zlqh#@jwz#mbnf>!pfbq`kbwwqjavwfg#wl`lvqpf#le#wkfnbwkfnbwj`jbmaz#wkf#fmg#lebw#wkf#fmg#le!#alqgfq>!3!#wf`kmloldj`bo-qfnluf@obpp+aqbm`k#le#wkffujgfm`f#wkbw"Xfmgje^..=	Jmpwjwvwf#le#jmwl#b#pjmdofqfpsf`wjufoz-bmg#wkfqfelqfsqlsfqwjfp#lejp#ol`bwfg#jmplnf#le#tkj`kWkfqf#jp#bopl`lmwjmvfg#wl#bssfbqbm`f#le#%bns8mgbpk8#gfp`qjafp#wkf`lmpjgfqbwjlmbvwklq#le#wkfjmgfsfmgfmwozfrvjssfg#tjwkglfp#mlw#kbuf?,b=?b#kqfe>!`lmevpfg#tjwk?ojmh#kqfe>!,bw#wkf#bdf#lebssfbq#jm#wkfWkfpf#jm`ovgfqfdbqgofpp#le`lvog#af#vpfg#pwzof>%rvlw8pfufqbo#wjnfpqfsqfpfmw#wkfalgz=	?,kwno=wklvdkw#wl#afslsvobwjlm#leslppjajojwjfpsfq`fmwbdf#leb``fpp#wl#wkfbm#bwwfnsw#wlsqlgv`wjlm#leirvfqz,irvfqzwtl#gjeefqfmwafolmd#wl#wkffpwbaojpknfmwqfsob`jmd#wkfgfp`qjswjlm!#gfwfqnjmf#wkfbubjobaof#elqB``lqgjmd#wl#tjgf#qbmdf#le\n?gju#`obpp>!nlqf#`lnnlmozlqdbmjpbwjlmpevm`wjlmbojwztbp#`lnsofwfg#%bns8ngbpk8#sbqwj`jsbwjlmwkf#`kbqb`wfqbm#bggjwjlmbobssfbqp#wl#afeb`w#wkbw#wkfbm#f{bnsof#lepjdmjej`bmwozlmnlvpflufq>!af`bvpf#wkfz#bpzm`#>#wqvf8sqlaofnp#tjwkpffnp#wl#kbufwkf#qfpvow#le#pq`>!kwws9,,ebnjojbq#tjwkslppfppjlm#leevm`wjlm#+*#xwllh#sob`f#jmbmg#plnfwjnfppvapwbmwjbooz?psbm=?,psbm=jp#lewfm#vpfgjm#bm#bwwfnswdqfbw#gfbo#leFmujqlmnfmwbopv``fppevooz#ujqwvbooz#boo13wk#`fmwvqz/sqlefppjlmbopmf`fppbqz#wl#gfwfqnjmfg#az`lnsbwjajojwzaf`bvpf#jw#jpGj`wjlmbqz#lenlgjej`bwjlmpWkf#elooltjmdnbz#qfefq#wl9@lmpfrvfmwoz/Jmwfqmbwjlmbobowklvdk#plnfwkbw#tlvog#aftlqog$p#ejqpw`obppjejfg#bpalwwln#le#wkf+sbqwj`vobqozbojdm>!ofew!#nlpw#`lnnlmozabpjp#elq#wkfelvmgbwjlm#le`lmwqjavwjlmpslsvobqjwz#le`fmwfq#le#wkfwl#qfgv`f#wkfivqjpgj`wjlmpbssql{jnbwjlm#lmnlvpflvw>!Mft#Wfpwbnfmw`loof`wjlm#le?,psbm=?,b=?,jm#wkf#Vmjwfgejon#gjqf`wlq.pwqj`w-gwg!=kbp#affm#vpfgqfwvqm#wl#wkfbowklvdk#wkjp`kbmdf#jm#wkfpfufqbo#lwkfqavw#wkfqf#bqfvmsqf`fgfmwfgjp#pjnjobq#wlfpsf`jbooz#jmtfjdkw9#alog8jp#`boofg#wkf`lnsvwbwjlmbojmgj`bwf#wkbwqfpwqj`wfg#wl\n?nfwb#mbnf>!bqf#wzsj`booz`lmeoj`w#tjwkKltfufq/#wkf#Bm#f{bnsof#le`lnsbqfg#tjwkrvbmwjwjfp#leqbwkfq#wkbm#b`lmpwfoobwjlmmf`fppbqz#elqqfslqwfg#wkbwpsf`jej`bwjlmslojwj`bo#bmg%maps8%maps8?qfefqfm`fp#wlwkf#pbnf#zfbqDlufqmnfmw#ledfmfqbwjlm#lekbuf#mlw#affmpfufqbo#zfbqp`lnnjwnfmw#wl\n\n?vo#`obpp>!ujpvbojybwjlm2:wk#`fmwvqz/sqb`wjwjlmfqpwkbw#kf#tlvogbmg#`lmwjmvfgl``vsbwjlm#lejp#gfejmfg#bp`fmwqf#le#wkfwkf#bnlvmw#le=?gju#pwzof>!frvjubofmw#legjeefqfmwjbwfaqlvdkw#balvwnbqdjm.ofew9#bvwlnbwj`boozwklvdkw#le#bpPlnf#le#wkfpf	?gju#`obpp>!jmsvw#`obpp>!qfsob`fg#tjwkjp#lmf#le#wkffgv`bwjlm#bmgjmeovfm`fg#azqfsvwbwjlm#bp	?nfwb#mbnf>!b``lnnlgbwjlm?,gju=	?,gju=obqdf#sbqw#leJmpwjwvwf#elqwkf#pl.`boofg#bdbjmpw#wkf#Jm#wkjp#`bpf/tbp#bssljmwfg`objnfg#wl#afKltfufq/#wkjpGfsbqwnfmw#lewkf#qfnbjmjmdfeef`w#lm#wkfsbqwj`vobqoz#gfbo#tjwk#wkf	?gju#pwzof>!bonlpw#botbzpbqf#`vqqfmwozf{sqfppjlm#leskjolplskz#leelq#nlqf#wkbm`jujojybwjlmplm#wkf#jpobmgpfof`wfgJmgf{`bm#qfpvow#jm!#ubovf>!!#,=wkf#pwqv`wvqf#,=?,b=?,gju=Nbmz#le#wkfpf`bvpfg#az#wkfle#wkf#Vmjwfgpsbm#`obpp>!n`bm#af#wqb`fgjp#qfobwfg#wlaf`bnf#lmf#lejp#eqfrvfmwozojujmd#jm#wkfwkflqfwj`boozElooltjmd#wkfQfulovwjlmbqzdlufqmnfmw#jmjp#gfwfqnjmfgwkf#slojwj`bojmwqlgv`fg#jmpveej`jfmw#wlgfp`qjswjlm!=pklqw#pwlqjfppfsbqbwjlm#lebp#wl#tkfwkfqhmltm#elq#jwptbp#jmjwjboozgjpsobz9aol`hjp#bm#f{bnsofwkf#sqjm`jsbo`lmpjpwp#le#bqf`ldmjyfg#bp,algz=?,kwno=b#pvapwbmwjboqf`lmpwqv`wfgkfbg#le#pwbwfqfpjpwbm`f#wlvmgfqdqbgvbwfWkfqf#bqf#wtldqbujwbwjlmbobqf#gfp`qjafgjmwfmwjlmboozpfqufg#bp#wkf`obpp>!kfbgfqlsslpjwjlm#wlevmgbnfmwboozglnjmbwfg#wkfbmg#wkf#lwkfqboojbm`f#tjwktbp#elq`fg#wlqfpsf`wjufoz/bmg#slojwj`bojm#pvsslqw#lesflsof#jm#wkf13wk#`fmwvqz-bmg#svaojpkfgolbg@kbqwafbwwl#vmgfqpwbmgnfnafq#pwbwfpfmujqlmnfmwboejqpw#kboe#le`lvmwqjfp#bmgbq`kjwf`wvqboaf#`lmpjgfqfg`kbqb`wfqjyfg`ofbqJmwfqubobvwklqjwbwjufEfgfqbwjlm#letbp#pv``ffgfgbmg#wkfqf#bqfb#`lmpfrvfm`fwkf#Sqfpjgfmwbopl#jm`ovgfgeqff#plewtbqfpv``fppjlm#legfufolsfg#wkftbp#gfpwqlzfgbtbz#eqln#wkf8	?,p`qjsw=	?bowklvdk#wkfzelooltfg#az#bnlqf#sltfqevoqfpvowfg#jm#bVmjufqpjwz#leKltfufq/#nbmzwkf#sqfpjgfmwKltfufq/#plnfjp#wklvdkw#wlvmwjo#wkf#fmgtbp#bmmlvm`fgbqf#jnslqwbmwbopl#jm`ovgfp=?jmsvw#wzsf>wkf#`fmwfq#le#GL#MLW#BOWFQvpfg#wl#qfefqwkfnfp,<plqw>wkbw#kbg#affmwkf#abpjp#elqkbp#gfufolsfgjm#wkf#pvnnfq`lnsbqbwjufozgfp`qjafg#wkfpv`k#bp#wklpfwkf#qfpvowjmdjp#jnslppjaofubqjlvp#lwkfqPlvwk#Beqj`bmkbuf#wkf#pbnffeef`wjufmfppjm#tkj`k#`bpf8#wf{w.bojdm9pwqv`wvqf#bmg8#ab`hdqlvmg9qfdbqgjmd#wkfpvsslqwfg#wkfjp#bopl#hmltmpwzof>!nbqdjmjm`ovgjmd#wkfabkbpb#Nfobzvmlqph#alhn/Iomlqph#mzmlqphpolufm)M(ajmbjmwfqmb`jlmbo`bojej`b`j/_m`lnvmj`b`j/_m`lmpwqv``j/_m!=?gju#`obpp>!gjpbnajdvbwjlmGlnbjmMbnf$/#$bgnjmjpwqbwjlmpjnvowbmflvpozwqbmpslqwbwjlmJmwfqmbwjlmbo#nbqdjm.alwwln9qfpslmpjajojwz?"Xfmgje^..=	?,=?nfwb#mbnf>!jnsofnfmwbwjlmjmeqbpwqv`wvqfqfsqfpfmwbwjlmalqgfq.alwwln9?,kfbg=	?algz=>kwws&0B&1E&1E?elqn#nfwklg>!nfwklg>!slpw!#,ebuj`lm-j`l!#~*8	?,p`qjsw=	-pfwBwwqjavwf+Bgnjmjpwqbwjlm>#mft#Bqqbz+*8?"Xfmgje^..=	gjpsobz9aol`h8Vmelqwvmbwfoz/!=%maps8?,gju=,ebuj`lm-j`l!=>$pwzofpkffw$#jgfmwjej`bwjlm/#elq#f{bnsof/?oj=?b#kqfe>!,bm#bowfqmbwjufbp#b#qfpvow#lesw!=?,p`qjsw=	wzsf>!pvanjw!#	+evm`wjlm+*#xqf`lnnfmgbwjlmelqn#b`wjlm>!,wqbmpelqnbwjlmqf`lmpwqv`wjlm-pwzof-gjpsobz#B``lqgjmd#wl#kjggfm!#mbnf>!bolmd#tjwk#wkfgl`vnfmw-algz-bssql{jnbwfoz#@lnnvmj`bwjlmpslpw!#b`wjlm>!nfbmjmd#%rvlw8..?"Xfmgje^..=Sqjnf#Njmjpwfq`kbqb`wfqjpwj`?,b=#?b#`obpp>wkf#kjpwlqz#le#lmnlvpflufq>!wkf#dlufqmnfmwkqfe>!kwwsp9,,tbp#lqjdjmbooztbp#jmwqlgv`fg`obppjej`bwjlmqfsqfpfmwbwjufbqf#`lmpjgfqfg?"Xfmgje^..=		gfsfmgp#lm#wkfVmjufqpjwz#le#jm#`lmwqbpw#wl#sob`fklogfq>!jm#wkf#`bpf#lejmwfqmbwjlmbo#`lmpwjwvwjlmbopwzof>!alqgfq.9#evm`wjlm+*#xAf`bvpf#le#wkf.pwqj`w-gwg!=	?wbaof#`obpp>!b``lnsbmjfg#azb``lvmw#le#wkf?p`qjsw#pq`>!,mbwvqf#le#wkf#wkf#sflsof#jm#jm#bggjwjlm#wlp*8#ip-jg#>#jg!#tjgwk>!233&!qfdbqgjmd#wkf#Qlnbm#@bwkloj`bm#jmgfsfmgfmwelooltjmd#wkf#-dje!#tjgwk>!2wkf#elooltjmd#gjp`qjnjmbwjlmbq`kbfloldj`bosqjnf#njmjpwfq-ip!=?,p`qjsw=`lnajmbwjlm#le#nbqdjmtjgwk>!`qfbwfFofnfmw+t-bwwb`kFufmw+?,b=?,wg=?,wq=pq`>!kwwsp9,,bJm#sbqwj`vobq/#bojdm>!ofew!#@yf`k#Qfsvaoj`Vmjwfg#Hjmdgln`lqqfpslmgfm`f`lm`ovgfg#wkbw-kwno!#wjwof>!+evm`wjlm#+*#x`lnfp#eqln#wkfbssoj`bwjlm#le?psbm#`obpp>!pafojfufg#wl#affnfmw+$p`qjsw$?,b=	?,oj=	?ojufqz#gjeefqfmw=?psbm#`obpp>!lswjlm#ubovf>!+bopl#hmltm#bp\n?oj=?b#kqfe>!=?jmsvw#mbnf>!pfsbqbwfg#eqlnqfefqqfg#wl#bp#ubojdm>!wls!=elvmgfq#le#wkfbwwfnswjmd#wl#`bqalm#gjl{jgf		?gju#`obpp>!`obpp>!pfbq`k.,algz=	?,kwno=lsslqwvmjwz#wl`lnnvmj`bwjlmp?,kfbg=	?algz#pwzof>!tjgwk9Wj\rVSmd#Uj\rWkw`kbmdfp#jm#wkfalqgfq.`lolq9 3!#alqgfq>!3!#?,psbm=?,gju=?tbp#gjp`lufqfg!#wzsf>!wf{w!#*8	?,p`qjsw=		Gfsbqwnfmw#le#f``ofpjbpwj`bowkfqf#kbp#affmqfpvowjmd#eqln?,algz=?,kwno=kbp#mfufq#affmwkf#ejqpw#wjnfjm#qfpslmpf#wlbvwlnbwj`booz#?,gju=		?gju#jtbp#`lmpjgfqfgsfq`fmw#le#wkf!#,=?,b=?,gju=`loof`wjlm#le#gfp`fmgfg#eqlnpf`wjlm#le#wkfb``fsw.`kbqpfwwl#af#`lmevpfgnfnafq#le#wkf#sbggjmd.qjdkw9wqbmpobwjlm#lejmwfqsqfwbwjlm#kqfe>$kwws9,,tkfwkfq#lq#mlwWkfqf#bqf#boplwkfqf#bqf#nbmzb#pnboo#mvnafqlwkfq#sbqwp#lejnslppjaof#wl##`obpp>!avwwlmol`bwfg#jm#wkf-#Kltfufq/#wkfbmg#fufmwvboozBw#wkf#fmg#le#af`bvpf#le#jwpqfsqfpfmwp#wkf?elqn#b`wjlm>!#nfwklg>!slpw!jw#jp#slppjaofnlqf#ojhfoz#wlbm#jm`qfbpf#jmkbuf#bopl#affm`lqqfpslmgp#wlbmmlvm`fg#wkbwbojdm>!qjdkw!=nbmz#`lvmwqjfpelq#nbmz#zfbqpfbqojfpw#hmltmaf`bvpf#jw#tbpsw!=?,p`qjsw=#ubojdm>!wls!#jmkbajwbmwp#leelooltjmd#zfbq	?gju#`obpp>!njoojlm#sflsof`lmwqlufqpjbo#`lm`fqmjmd#wkfbqdvf#wkbw#wkfdlufqmnfmw#bmgb#qfefqfm`f#wlwqbmpefqqfg#wlgfp`qjajmd#wkf#pwzof>!`lolq9bowklvdk#wkfqfafpw#hmltm#elqpvanjw!#mbnf>!nvowjsoj`bwjlmnlqf#wkbm#lmf#qf`ldmjwjlm#le@lvm`jo#le#wkffgjwjlm#le#wkf##?nfwb#mbnf>!Fmwfqwbjmnfmw#btbz#eqln#wkf#8nbqdjm.qjdkw9bw#wkf#wjnf#lejmufpwjdbwjlmp`lmmf`wfg#tjwkbmg#nbmz#lwkfqbowklvdk#jw#jpafdjmmjmd#tjwk#?psbm#`obpp>!gfp`fmgbmwp#le?psbm#`obpp>!j#bojdm>!qjdkw!?,kfbg=	?algz#bpsf`wp#le#wkfkbp#pjm`f#affmFvqlsfbm#Vmjlmqfnjmjp`fmw#lenlqf#gjeej`vowUj`f#Sqfpjgfmw`lnslpjwjlm#lesbppfg#wkqlvdknlqf#jnslqwbmwelmw.pjyf922s{f{sobmbwjlm#lewkf#`lm`fsw#letqjwwfm#jm#wkf\n?psbm#`obpp>!jp#lmf#le#wkf#qfpfnaobm`f#wllm#wkf#dqlvmgptkj`k#`lmwbjmpjm`ovgjmd#wkf#gfejmfg#az#wkfsvaoj`bwjlm#lenfbmp#wkbw#wkflvwpjgf#le#wkfpvsslqw#le#wkf?jmsvw#`obpp>!?psbm#`obpp>!w+Nbwk-qbmgln+*nlpw#sqlnjmfmwgfp`qjswjlm#le@lmpwbmwjmlsoftfqf#svaojpkfg?gju#`obpp>!pfbssfbqp#jm#wkf2!#kfjdkw>!2!#nlpw#jnslqwbmwtkj`k#jm`ovgfptkj`k#kbg#affmgfpwqv`wjlm#lewkf#slsvobwjlm	\n?gju#`obpp>!slppjajojwz#leplnfwjnfp#vpfgbssfbq#wl#kbufpv``fpp#le#wkfjmwfmgfg#wl#afsqfpfmw#jm#wkfpwzof>!`ofbq9a	?,p`qjsw=	?tbp#elvmgfg#jmjmwfqujft#tjwk\\jg!#`lmwfmw>!`bsjwbo#le#wkf	?ojmh#qfo>!pqfofbpf#le#wkfsljmw#lvw#wkbw{NOKwwsQfrvfpwbmg#pvapfrvfmwpf`lmg#obqdfpwufqz#jnslqwbmwpsf`jej`bwjlmppvqeb`f#le#wkfbssojfg#wl#wkfelqfjdm#sloj`z\\pfwGlnbjmMbnffpwbaojpkfg#jmjp#afojfufg#wlJm#bggjwjlm#wlnfbmjmd#le#wkfjp#mbnfg#bewfqwl#sqlwf`w#wkfjp#qfsqfpfmwfgGf`obqbwjlm#lenlqf#feej`jfmw@obppjej`bwjlmlwkfq#elqnp#lekf#qfwvqmfg#wl?psbm#`obpp>!`sfqelqnbm`f#le+evm`wjlm+*#xje#bmg#lmoz#jeqfdjlmp#le#wkfofbgjmd#wl#wkfqfobwjlmp#tjwkVmjwfg#Mbwjlmppwzof>!kfjdkw9lwkfq#wkbm#wkfzsf!#`lmwfmw>!Bppl`jbwjlm#le	?,kfbg=	?algzol`bwfg#lm#wkfjp#qfefqqfg#wl+jm`ovgjmd#wkf`lm`fmwqbwjlmpwkf#jmgjujgvbobnlmd#wkf#nlpwwkbm#bmz#lwkfq,=	?ojmh#qfo>!#qfwvqm#ebopf8wkf#svqslpf#lewkf#bajojwz#wl8`lolq9 eee~	-	?psbm#`obpp>!wkf#pvaif`w#legfejmjwjlmp#le=	?ojmh#qfo>!`objn#wkbw#wkfkbuf#gfufolsfg?wbaof#tjgwk>!`fofaqbwjlm#leElooltjmd#wkf#wl#gjpwjmdvjpk?psbm#`obpp>!awbhfp#sob`f#jmvmgfq#wkf#mbnfmlwfg#wkbw#wkf=?"Xfmgje^..=	pwzof>!nbqdjm.jmpwfbg#le#wkfjmwqlgv`fg#wkfwkf#sql`fpp#lejm`qfbpjmd#wkfgjeefqfm`fp#jmfpwjnbwfg#wkbwfpsf`jbooz#wkf,gju=?gju#jg>!tbp#fufmwvboozwkqlvdklvw#kjpwkf#gjeefqfm`fplnfwkjmd#wkbwpsbm=?,psbm=?,pjdmjej`bmwoz#=?,p`qjsw=		fmujqlmnfmwbo#wl#sqfufmw#wkfkbuf#affm#vpfgfpsf`jbooz#elqvmgfqpwbmg#wkfjp#fppfmwjbooztfqf#wkf#ejqpwjp#wkf#obqdfpwkbuf#affm#nbgf!#pq`>!kwws9,,jmwfqsqfwfg#bppf`lmg#kboe#le`qloojmd>!ml!#jp#`lnslpfg#leJJ/#Kloz#Qlnbmjp#f{sf`wfg#wlkbuf#wkfjq#ltmgfejmfg#bp#wkfwqbgjwjlmbooz#kbuf#gjeefqfmwbqf#lewfm#vpfgwl#fmpvqf#wkbwbdqffnfmw#tjwk`lmwbjmjmd#wkfbqf#eqfrvfmwozjmelqnbwjlm#lmf{bnsof#jp#wkfqfpvowjmd#jm#b?,b=?,oj=?,vo=#`obpp>!ellwfqbmg#fpsf`jboozwzsf>!avwwlm!#?,psbm=?,psbm=tkj`k#jm`ovgfg=	?nfwb#mbnf>!`lmpjgfqfg#wkf`bqqjfg#lvw#azKltfufq/#jw#jpaf`bnf#sbqw#lejm#qfobwjlm#wlslsvobq#jm#wkfwkf#`bsjwbo#letbp#leej`jbooztkj`k#kbp#affmwkf#Kjpwlqz#lebowfqmbwjuf#wlgjeefqfmw#eqlnwl#pvsslqw#wkfpvddfpwfg#wkbwjm#wkf#sql`fpp##?gju#`obpp>!wkf#elvmgbwjlmaf`bvpf#le#kjp`lm`fqmfg#tjwkwkf#vmjufqpjwzlsslpfg#wl#wkfwkf#`lmwf{w#le?psbm#`obpp>!swf{w!#mbnf>!r!\n\n?gju#`obpp>!wkf#p`jfmwjej`qfsqfpfmwfg#aznbwkfnbwj`jbmpfof`wfg#az#wkfwkbw#kbuf#affm=?gju#`obpp>!`gju#jg>!kfbgfqjm#sbqwj`vobq/`lmufqwfg#jmwl*8	?,p`qjsw=	?skjolplskj`bo#pqsphlkqubwphjwj\rVSmd#Uj\rWkw<L=o=m=m<V<T<U=l=o=m=m<V<T<Ujmufpwjdb`j/_msbqwj`jsb`j/_m<V<R=n<R=l=g<Y<R<]<W<\\=m=n<T<V<R=n<R=l=g<U=k<Y<W<R<^<Y<V=m<T=m=n<Y<P=g<q<R<^<R=m=n<T<V<R=n<R=l=g=i<R<]<W<\\=m=n=`<^=l<Y<P<Y<Q<T<V<R=n<R=l<\\=c=m<Y<_<R<X<Q=c=m<V<\\=k<\\=n=`<Q<R<^<R=m=n<T<O<V=l<\\<T<Q=g<^<R<S=l<R=m=g<V<R=n<R=l<R<U=m<X<Y<W<\\=n=`<S<R<P<R=e=`=b=m=l<Y<X=m=n<^<R<]=l<\\<[<R<P=m=n<R=l<R<Q=g=o=k<\\=m=n<T<Y=n<Y=k<Y<Q<T<Y<\x7F<W<\\<^<Q<\\=c<T=m=n<R=l<T<T=m<T=m=n<Y<P<\\=l<Y=d<Y<Q<T=c<M<V<\\=k<\\=n=`<S<R=a=n<R<P=o=m<W<Y<X=o<Y=n=m<V<\\<[<\\=n=`=n<R<^<\\=l<R<^<V<R<Q<Y=k<Q<R=l<Y=d<Y<Q<T<Y<V<R=n<R=l<R<Y<R=l<_<\\<Q<R<^<V<R=n<R=l<R<P<L<Y<V<W<\\<P<\\4K5h5i5j4F4C5e5i5j4F4C5f4K4F4K5h5i5d4Z5d4U4K5h4D4]4K5i4@4K5h5i5d4K5n4U4K5h4]4_4K4J5h5i4X4K4]5o4K4F4K5h4O4U4Z4K4M4K5h4]5f4K4Z4E4K5h4F4Y5i5f5i4K5h4K4U4Z4K4M4K5h5j4F4K4J4@4K5h4O5h4U4K4D4K5h4F4_4@5f5h4K5h4O5n4_4K5i4K5h4Z4V4[4K4F4K5h5m5f4C5f5d4K5h4F4]4A5f4D4K5h4@4C5f4C4E4K5h4F4U5h5f5i4K5h4O4B4D4K4]4K5h4K5m5h4K5i4K5h4O5m5h4K5i4K5h4F4K4]5f4B4K5h4F5n5j5f4E4K5h4K5h4U4K4D4K5h4B5d4K4[4]4K5h5i4@4F5i4U4K5h4C5f5o5d4]4K5h4_5f4K4A4E4U4D4C4K5h5h5k4K5h4F4]4D5f4E4K5h4]5d4K4D4[4K5h4O4C4D5f4E4K5h4K4B4D4K4]4K5h5i4F4A4C4E4K5h4K4V4K5j5f`vqplq9sljmwfq8?,wjwof=	?nfwb#!#kqfe>!kwws9,,!=?psbm#`obpp>!nfnafqp#le#wkf#tjmglt-ol`bwjlmufqwj`bo.bojdm9,b=#\x7F#?b#kqfe>!?"gl`wzsf#kwno=nfgjb>!p`qffm!#?lswjlm#ubovf>!ebuj`lm-j`l!#,=	\n\n?gju#`obpp>!`kbqb`wfqjpwj`p!#nfwklg>!dfw!#,algz=	?,kwno=	pklqw`vw#j`lm!#gl`vnfmw-tqjwf+sbggjmd.alwwln9qfsqfpfmwbwjufppvanjw!#ubovf>!bojdm>!`fmwfq!#wkqlvdklvw#wkf#p`jfm`f#ej`wjlm	##?gju#`obpp>!pvanjw!#`obpp>!lmf#le#wkf#nlpw#ubojdm>!wls!=?tbp#fpwbaojpkfg*8	?,p`qjsw=	qfwvqm#ebopf8!=*-pwzof-gjpsobzaf`bvpf#le#wkf#gl`vnfmw-`llhjf?elqn#b`wjlm>!,~algzxnbqdjm938Fm`z`olsfgjb#leufqpjlm#le#wkf#-`qfbwfFofnfmw+mbnf!#`lmwfmw>!?,gju=	?,gju=		bgnjmjpwqbwjuf#?,algz=	?,kwno=kjpwlqz#le#wkf#!=?jmsvw#wzsf>!slqwjlm#le#wkf#bp#sbqw#le#wkf#%maps8?b#kqfe>!lwkfq#`lvmwqjfp!=	?gju#`obpp>!?,psbm=?,psbm=?Jm#lwkfq#tlqgp/gjpsobz9#aol`h8`lmwqlo#le#wkf#jmwqlgv`wjlm#le,=	?nfwb#mbnf>!bp#tfoo#bp#wkf#jm#qf`fmw#zfbqp	\n?gju#`obpp>!?,gju=	\n?,gju=	jmpsjqfg#az#wkfwkf#fmg#le#wkf#`lnsbwjaof#tjwkaf`bnf#hmltm#bp#pwzof>!nbqdjm9-ip!=?,p`qjsw=?#Jmwfqmbwjlmbo#wkfqf#kbuf#affmDfqnbm#obmdvbdf#pwzof>!`lolq9 @lnnvmjpw#Sbqwz`lmpjpwfmw#tjwkalqgfq>!3!#`foo#nbqdjmkfjdkw>!wkf#nbilqjwz#le!#bojdm>!`fmwfqqfobwfg#wl#wkf#nbmz#gjeefqfmw#Lqwklgl{#@kvq`kpjnjobq#wl#wkf#,=	?ojmh#qfo>!ptbp#lmf#le#wkf#vmwjo#kjp#gfbwk~*+*8	?,p`qjsw=lwkfq#obmdvbdfp`lnsbqfg#wl#wkfslqwjlmp#le#wkfwkf#Mfwkfqobmgpwkf#nlpw#`lnnlmab`hdqlvmg9vqo+bqdvfg#wkbw#wkfp`qloojmd>!ml!#jm`ovgfg#jm#wkfMlqwk#Bnfqj`bm#wkf#mbnf#le#wkfjmwfqsqfwbwjlmpwkf#wqbgjwjlmbogfufolsnfmw#le#eqfrvfmwoz#vpfgb#`loof`wjlm#leufqz#pjnjobq#wlpvqqlvmgjmd#wkff{bnsof#le#wkjpbojdm>!`fmwfq!=tlvog#kbuf#affmjnbdf\\`bswjlm#>bwwb`kfg#wl#wkfpvddfpwjmd#wkbwjm#wkf#elqn#le#jmuloufg#jm#wkfjp#gfqjufg#eqlnmbnfg#bewfq#wkfJmwqlgv`wjlm#wlqfpwqj`wjlmp#lm#pwzof>!tjgwk9#`bm#af#vpfg#wl#wkf#`qfbwjlm#lenlpw#jnslqwbmw#jmelqnbwjlm#bmgqfpvowfg#jm#wkf`loobspf#le#wkfWkjp#nfbmp#wkbwfofnfmwp#le#wkftbp#qfsob`fg#azbmbozpjp#le#wkfjmpsjqbwjlm#elqqfdbqgfg#bp#wkfnlpw#pv``fppevohmltm#bp#%rvlw8b#`lnsqfkfmpjufKjpwlqz#le#wkf#tfqf#`lmpjgfqfgqfwvqmfg#wl#wkfbqf#qfefqqfg#wlVmplvq`fg#jnbdf=	\n?gju#`obpp>!`lmpjpwp#le#wkfpwlsSqlsbdbwjlmjmwfqfpw#jm#wkfbubjobajojwz#lebssfbqp#wl#kbuffof`wqlnbdmfwj`fmbaofPfquj`fp+evm`wjlm#le#wkfJw#jp#jnslqwbmw?,p`qjsw=?,gju=evm`wjlm+*xubq#qfobwjuf#wl#wkfbp#b#qfpvow#le#wkf#slpjwjlm#leElq#f{bnsof/#jm#nfwklg>!slpw!#tbp#elooltfg#az%bns8ngbpk8#wkfwkf#bssoj`bwjlmip!=?,p`qjsw=	vo=?,gju=?,gju=bewfq#wkf#gfbwktjwk#qfpsf`w#wlpwzof>!sbggjmd9jp#sbqwj`vobqozgjpsobz9jmojmf8#wzsf>!pvanjw!#jp#gjujgfg#jmwl\bTA\nzk#+\vBl\bQ\x7F*qfpslmpbajojgbgbgnjmjpwqb`j/_mjmwfqmb`jlmbofp`lqqfpslmgjfmwf\fHe\fHF\fHC\fIg\fH{\fHF\fIn\fH\\\fIa\fHY\fHU\fHB\fHR\fH\\\fIk\fH^\fIg\fH{\fIg\fHn\fHv\fIm\fHD\fHR\fHY\fH^\fIk\fHy\fHS\fHD\fHT\fH\\\fHy\fHR\fH\\\fHF\fIm\fH^\fHS\fHT\fHz\fIg\fHp\fIk\fHn\fHv\fHR\fHU\fHS\fHc\fHA\fIk\fHp\fIk\fHn\fHZ\fHR\fHB\fHS\fH^\fHU\fHB\fHR\fH\\\fIl\fHp\fHR\fH{\fH\\\fHO\fH@\fHD\fHR\fHD\fIk\fHy\fIm\fHB\fHR\fH\\\fH@\fIa\fH^\fIe\fH{\fHB\fHR\fH^\fHS\fHy\fHB\fHU\fHS\fH^\fHR\fHF\fIo\fH[\fIa\fHL\fH@\fHN\fHP\fHH\fIk\fHA\fHR\fHp\fHF\fHR\fHy\fIa\fH^\fHS\fHy\fHs\fIa\fH\\\fIk\fHD\fHz\fHS\fH^\fHR\fHG\fHJ\fI`\fH\\\fHR\fHD\fHB\fHR\fHB\fH^\fIk\fHB\fHH\fHJ\fHR\fHD\fH@\fHR\fHp\fHR\fH\\\fHY\fHS\fHy\fHR\fHT\fHy\fIa\fHC\fIg\fHn\fHv\fHR\fHU\fHH\fIk\fHF\fHU\fIm\fHm\fHv\fH@\fHH\fHR\fHC\fHR\fHT\fHn\fHY\fHR\fHJ\fHJ\fIk\fHz\fHD\fIk\fHF\fHS\fHw\fH^\fIk\fHY\fHS\fHZ\fIk\fH[\fH\\\fHR\fHp\fIa\fHC\fHe\fHH\fIa\fHH\fH\\\fHB\fIm\fHn\fH@\fHd\fHJ\fIg\fHD\fIg\fHn\fHe\fHF\fHy\fH\\\fHO\fHF\fHN\fHP\fIk\fHn\fHT\fIa\fHI\fHS\fHH\fHG\fHS\fH^\fIa\fHB\fHB\fIm\fHz\fIa\fHC\fHi\fHv\fIa\fHw\fHR\fHw\fIn\fHs\fHH\fIl\fHT\fHn\fH{\fIl\fHH\fHp\fHR\fHc\fH{\fHR\fHY\fHS\fHA\fHR\fH{\fHt\fHO\fIa\fHs\fIk\fHJ\fIn\fHT\fH\\\fIk\fHJ\fHS\fHD\fIg\fHn\fHU\fHH\fIa\fHC\fHR\fHT\fIk\fHy\fIa\fHT\fH{\fHR\fHn\fHK\fIl\fHY\fHS\fHZ\fIa\fHY\fH\\\fHR\fHH\fIk\fHn\fHJ\fId\fHs\fIa\fHT\fHD\fHy\fIa\fHZ\fHR\fHT\fHR\fHB\fHD\fIk\fHi\fHJ\fHR\fH^\fHH\fH@\fHS\fHp\fH^\fIl\fHF\fIm\fH\\\fIn\fH[\fHU\fHS\fHn\fHJ\fIl\fHB\fHS\fHH\fIa\fH\\\fHy\fHY\fHS\fHH\fHR\fH\\\fIm\fHF\fHC\fIk\fHT\fIa\fHI\fHR\fHD\fHy\fH\\\fIg\fHM\fHP\fHB\fIm\fHy\fIa\fHH\fHC\fIg\fHp\fHD\fHR\fHy\fIo\fHF\fHC\fHR\fHF\fIg\fHT\fIa\fHs\fHt\fH\\\fIk\fH^\fIn\fHy\fHR\fH\\\fIa\fHC\fHY\fHS\fHv\fHR\fH\\\fHT\fIn\fHv\fHD\fHR\fHB\fIn\fH^\fIa\fHC\fHJ\fIk\fHz\fIk\fHn\fHU\fHB\fIk\fHZ\fHR\fHT\fIa\fHy\fIn\fH^\fHB\fId\fHn\fHD\fIk\fHH\fId\fHC\fHR\fH\\\fHp\fHS\fHT\fHy\fIkqpp({no!#wjwof>!.wzsf!#`lmwfmw>!wjwof!#`lmwfmw>!bw#wkf#pbnf#wjnf-ip!=?,p`qjsw=	?!#nfwklg>!slpw!#?,psbm=?,b=?,oj=ufqwj`bo.bojdm9w,irvfqz-njm-ip!=-`oj`h+evm`wjlm+#pwzof>!sbggjmd.~*+*8	?,p`qjsw=	?,psbm=?b#kqfe>!?b#kqfe>!kwws9,,*8#qfwvqm#ebopf8wf{w.gf`lqbwjlm9#p`qloojmd>!ml!#alqgfq.`loobspf9bppl`jbwfg#tjwk#Abkbpb#JmglmfpjbFmdojpk#obmdvbdf?wf{w#{no9psb`f>-dje!#alqgfq>!3!?,algz=	?,kwno=	lufqeolt9kjggfm8jnd#pq`>!kwws9,,bggFufmwOjpwfmfqqfpslmpjaof#elq#p-ip!=?,p`qjsw=	,ebuj`lm-j`l!#,=lsfqbwjmd#pzpwfn!#pwzof>!tjgwk92wbqdfw>!\\aobmh!=Pwbwf#Vmjufqpjwzwf{w.bojdm9ofew8	gl`vnfmw-tqjwf+/#jm`ovgjmd#wkf#bqlvmg#wkf#tlqog*8	?,p`qjsw=	?!#pwzof>!kfjdkw98lufqeolt9kjggfmnlqf#jmelqnbwjlmbm#jmwfqmbwjlmbob#nfnafq#le#wkf#lmf#le#wkf#ejqpw`bm#af#elvmg#jm#?,gju=	\n\n?,gju=	gjpsobz9#mlmf8!=!#,=	?ojmh#qfo>!	##+evm`wjlm+*#xwkf#26wk#`fmwvqz-sqfufmwGfebvow+obqdf#mvnafq#le#Azybmwjmf#Fnsjqf-isd\x7Fwkvna\x7Fofew\x7Fubpw#nbilqjwz#lenbilqjwz#le#wkf##bojdm>!`fmwfq!=Vmjufqpjwz#Sqfppglnjmbwfg#az#wkfPf`lmg#Tlqog#Tbqgjpwqjavwjlm#le#pwzof>!slpjwjlm9wkf#qfpw#le#wkf#`kbqb`wfqjyfg#az#qfo>!mleloolt!=gfqjufp#eqln#wkfqbwkfq#wkbm#wkf#b#`lnajmbwjlm#lepwzof>!tjgwk9233Fmdojpk.psfbhjmd`lnsvwfq#p`jfm`falqgfq>!3!#bow>!wkf#f{jpwfm`f#leGfnl`qbwj`#Sbqwz!#pwzof>!nbqdjm.Elq#wkjp#qfbplm/-ip!=?,p`qjsw=	\npAzWbdMbnf+p*X3^ip!=?,p`qjsw=	?-ip!=?,p`qjsw=	ojmh#qfo>!j`lm!#$#bow>$$#`obpp>$elqnbwjlm#le#wkfufqpjlmp#le#wkf#?,b=?,gju=?,gju=,sbdf=	##?sbdf=	?gju#`obpp>!`lmwaf`bnf#wkf#ejqpwabkbpb#Jmglmfpjbfmdojpk#+pjnsof*"y"W"W"["Q"U"V"@=i=l<^<\\=n=m<V<T<V<R<P<S<\\<Q<T<T=c<^<W=c<Y=n=m=c<x<R<]<\\<^<T=n=`=k<Y<W<R<^<Y<V<\\=l<\\<[<^<T=n<T=c<t<Q=n<Y=l<Q<Y=n<r=n<^<Y=n<T=n=`<Q<\\<S=l<T<P<Y=l<T<Q=n<Y=l<Q<Y=n<V<R=n<R=l<R<_<R=m=n=l<\\<Q<T=j=g<V<\\=k<Y=m=n<^<Y=o=m<W<R<^<T=c=i<S=l<R<]<W<Y<P=g<S<R<W=o=k<T=n=`=c<^<W=c=b=n=m=c<Q<\\<T<]<R<W<Y<Y<V<R<P<S<\\<Q<T=c<^<Q<T<P<\\<Q<T<Y=m=l<Y<X=m=n<^<\\4K5h5i5d4K4Z5f4U4K5h4]4J5f4_5f4E4K5h4K5j4F5n4K5h5i4X4K4]5o4K4F5o4K5h4_5f4K4]4K4F4K5h5i5o4F5d4D4E4K5h4_4U5d4C5f4E4K4A4Y4K4J5f4K4F4K5h4U4K5h5i5f4E4K5h4Y5d4F5f4K4F4K5h4K5j4F4]5j4F4K5h4F4Y4K5i5f5i4K5h4I4_5h4K5i5f4K5h5i4X4K4]5o4E4K5h5i4]4J5f4K4Fqlalwp!#`lmwfmw>!?gju#jg>!ellwfq!=wkf#Vmjwfg#Pwbwfp?jnd#pq`>!kwws9,,-isd\x7Fqjdkw\x7Fwkvna\x7F-ip!=?,p`qjsw=	?ol`bwjlm-sqlwl`loeqbnfalqgfq>!3!#p!#,=	?nfwb#mbnf>!?,b=?,gju=?,gju=?elmw.tfjdkw9alog8%rvlw8#bmg#%rvlw8gfsfmgjmd#lm#wkf#nbqdjm938sbggjmd9!#qfo>!mleloolt!#Sqfpjgfmw#le#wkf#wtfmwjfwk#`fmwvqzfujpjlm=	##?,sbdfJmwfqmfw#F{solqfqb-bpzm`#>#wqvf8	jmelqnbwjlm#balvw?gju#jg>!kfbgfq!=!#b`wjlm>!kwws9,,?b#kqfe>!kwwsp9,,?gju#jg>!`lmwfmw!?,gju=	?,gju=	?gfqjufg#eqln#wkf#?jnd#pq`>$kwws9,,b``lqgjmd#wl#wkf#	?,algz=	?,kwno=	pwzof>!elmw.pjyf9p`qjsw#obmdvbdf>!Bqjbo/#Kfoufwj`b/?,b=?psbm#`obpp>!?,p`qjsw=?p`qjsw#slojwj`bo#sbqwjfpwg=?,wq=?,wbaof=?kqfe>!kwws9,,ttt-jmwfqsqfwbwjlm#leqfo>!pwzofpkffw!#gl`vnfmw-tqjwf+$?`kbqpfw>!vwe.;!=	afdjmmjmd#le#wkf#qfufbofg#wkbw#wkfwfofujpjlm#pfqjfp!#qfo>!mleloolt!=#wbqdfw>!\\aobmh!=`objnjmd#wkbw#wkfkwws&0B&1E&1Ettt-nbmjefpwbwjlmp#leSqjnf#Njmjpwfq#lejmeovfm`fg#az#wkf`obpp>!`ofbqej{!=,gju=	?,gju=		wkqff.gjnfmpjlmbo@kvq`k#le#Fmdobmgle#Mlqwk#@bqlojmbprvbqf#hjolnfwqfp-bggFufmwOjpwfmfqgjpwjm`w#eqln#wkf`lnnlmoz#hmltm#bpSklmfwj`#Boskbafwgf`obqfg#wkbw#wkf`lmwqloofg#az#wkfAfmibnjm#Eqbmhojmqlof.sobzjmd#dbnfwkf#Vmjufqpjwz#lejm#Tfpwfqm#Fvqlsfsfqplmbo#`lnsvwfqSqlif`w#Dvwfmafqdqfdbqgofpp#le#wkfkbp#affm#sqlslpfgwldfwkfq#tjwk#wkf=?,oj=?oj#`obpp>!jm#plnf#`lvmwqjfpnjm-ip!=?,p`qjsw=le#wkf#slsvobwjlmleej`jbo#obmdvbdf?jnd#pq`>!jnbdfp,jgfmwjejfg#az#wkfmbwvqbo#qfplvq`fp`obppjej`bwjlm#le`bm#af#`lmpjgfqfgrvbmwvn#nf`kbmj`pMfufqwkfofpp/#wkfnjoojlm#zfbqp#bdl?,algz=	?,kwno="y"W"W"["Q"U"V"@	wbhf#bgubmwbdf#lebmg/#b``lqgjmd#wlbwwqjavwfg#wl#wkfNj`qlplew#Tjmgltpwkf#ejqpw#`fmwvqzvmgfq#wkf#`lmwqlogju#`obpp>!kfbgfqpklqwoz#bewfq#wkfmlwbaof#f{`fswjlmwfmp#le#wklvpbmgppfufqbo#gjeefqfmwbqlvmg#wkf#tlqog-qfb`kjmd#njojwbqzjplobwfg#eqln#wkflsslpjwjlm#wl#wkfwkf#Log#WfpwbnfmwBeqj`bm#Bnfqj`bmpjmpfqwfg#jmwl#wkfpfsbqbwf#eqln#wkfnfwqlslojwbm#bqfbnbhfp#jw#slppjaofb`hmltofgdfg#wkbwbqdvbaoz#wkf#nlpwwzsf>!wf{w,`pp!=	wkf#JmwfqmbwjlmboB``lqgjmd#wl#wkf#sf>!wf{w,`pp!#,=	`ljm`jgf#tjwk#wkfwtl.wkjqgp#le#wkfGvqjmd#wkjp#wjnf/gvqjmd#wkf#sfqjlgbmmlvm`fg#wkbw#kfwkf#jmwfqmbwjlmbobmg#nlqf#qf`fmwozafojfufg#wkbw#wkf`lmp`jlvpmfpp#bmgelqnfqoz#hmltm#bppvqqlvmgfg#az#wkfejqpw#bssfbqfg#jml``bpjlmbooz#vpfgslpjwjlm9baplovwf8!#wbqdfw>!\\aobmh!#slpjwjlm9qfobwjuf8wf{w.bojdm9`fmwfq8ib{,ojap,irvfqz,2-ab`hdqlvmg.`lolq9 wzsf>!bssoj`bwjlm,bmdvbdf!#`lmwfmw>!?nfwb#kwws.frvju>!Sqjub`z#Sloj`z?,b=f+!&0@p`qjsw#pq`>$!#wbqdfw>!\\aobmh!=Lm#wkf#lwkfq#kbmg/-isd\x7Fwkvna\x7Fqjdkw\x7F1?,gju=?gju#`obpp>!?gju#pwzof>!eolbw9mjmfwffmwk#`fmwvqz?,algz=	?,kwno=	?jnd#pq`>!kwws9,,p8wf{w.bojdm9`fmwfqelmw.tfjdkw9#alog8#B``lqgjmd#wl#wkf#gjeefqfm`f#afwtffm!#eqbnfalqgfq>!3!#!#pwzof>!slpjwjlm9ojmh#kqfe>!kwws9,,kwno7,ollpf-gwg!=	gvqjmd#wkjp#sfqjlg?,wg=?,wq=?,wbaof=`olpfoz#qfobwfg#wlelq#wkf#ejqpw#wjnf8elmw.tfjdkw9alog8jmsvw#wzsf>!wf{w!#?psbm#pwzof>!elmw.lmqfbgzpwbwf`kbmdf\n?gju#`obpp>!`ofbqgl`vnfmw-ol`bwjlm-#Elq#f{bnsof/#wkf#b#tjgf#ubqjfwz#le#?"GL@WZSF#kwno=	?%maps8%maps8%maps8!=?b#kqfe>!kwws9,,pwzof>!eolbw9ofew8`lm`fqmfg#tjwk#wkf>kwws&0B&1E&1Ettt-jm#slsvobq#`vowvqfwzsf>!wf{w,`pp!#,=jw#jp#slppjaof#wl#Kbqubqg#Vmjufqpjwzwzofpkffw!#kqfe>!,wkf#nbjm#`kbqb`wfqL{elqg#Vmjufqpjwz##mbnf>!hfztlqgp!#`pwzof>!wf{w.bojdm9wkf#Vmjwfg#Hjmdglnefgfqbo#dlufqmnfmw?gju#pwzof>!nbqdjm#gfsfmgjmd#lm#wkf#gfp`qjswjlm#le#wkf?gju#`obpp>!kfbgfq-njm-ip!=?,p`qjsw=gfpwqv`wjlm#le#wkfpojdkwoz#gjeefqfmwjm#b``lqgbm`f#tjwkwfof`lnnvmj`bwjlmpjmgj`bwfp#wkbw#wkfpklqwoz#wkfqfbewfqfpsf`jbooz#jm#wkf#Fvqlsfbm#`lvmwqjfpKltfufq/#wkfqf#bqfpq`>!kwws9,,pwbwj`pvddfpwfg#wkbw#wkf!#pq`>!kwws9,,ttt-b#obqdf#mvnafq#le#Wfof`lnnvmj`bwjlmp!#qfo>!mleloolt!#wKloz#Qlnbm#Fnsfqlqbonlpw#f{`ovpjufoz!#alqgfq>!3!#bow>!Pf`qfwbqz#le#Pwbwf`vonjmbwjmd#jm#wkf@JB#Tlqog#Eb`wallhwkf#nlpw#jnslqwbmwbmmjufqpbqz#le#wkfpwzof>!ab`hdqlvmg.?oj=?fn=?b#kqfe>!,wkf#Bwobmwj`#L`fbmpwqj`woz#psfbhjmd/pklqwoz#afelqf#wkfgjeefqfmw#wzsfp#lewkf#Lwwlnbm#Fnsjqf=?jnd#pq`>!kwws9,,Bm#Jmwqlgv`wjlm#wl`lmpfrvfm`f#le#wkfgfsbqwvqf#eqln#wkf@lmefgfqbwf#Pwbwfpjmgjdfmlvp#sflsofpSql`ffgjmdp#le#wkfjmelqnbwjlm#lm#wkfwkflqjfp#kbuf#affmjmuloufnfmw#jm#wkfgjujgfg#jmwl#wkqffbgib`fmw#`lvmwqjfpjp#qfpslmpjaof#elqgjpplovwjlm#le#wkf`loobalqbwjlm#tjwktjgfoz#qfdbqgfg#bpkjp#`lmwfnslqbqjfpelvmgjmd#nfnafq#leGlnjmj`bm#Qfsvaoj`dfmfqbooz#b``fswfgwkf#slppjajojwz#lebqf#bopl#bubjobaofvmgfq#`lmpwqv`wjlmqfpwlqbwjlm#le#wkfwkf#dfmfqbo#svaoj`jp#bonlpw#fmwjqfozsbppfp#wkqlvdk#wkfkbp#affm#pvddfpwfg`lnsvwfq#bmg#ujgflDfqnbmj`#obmdvbdfp#b``lqgjmd#wl#wkf#gjeefqfmw#eqln#wkfpklqwoz#bewfqtbqgpkqfe>!kwwsp9,,ttt-qf`fmw#gfufolsnfmwAlbqg#le#Gjqf`wlqp?gju#`obpp>!pfbq`k\x7F#?b#kqfe>!kwws9,,Jm#sbqwj`vobq/#wkfNvowjsof#ellwmlwfplq#lwkfq#pvapwbm`fwklvpbmgp#le#zfbqpwqbmpobwjlm#le#wkf?,gju=	?,gju=		?b#kqfe>!jmgf{-skstbp#fpwbaojpkfg#jmnjm-ip!=?,p`qjsw=	sbqwj`jsbwf#jm#wkfb#pwqlmd#jmeovfm`fpwzof>!nbqdjm.wls9qfsqfpfmwfg#az#wkfdqbgvbwfg#eqln#wkfWqbgjwjlmbooz/#wkfFofnfmw+!p`qjsw!*8Kltfufq/#pjm`f#wkf,gju=	?,gju=	?gju#ofew8#nbqdjm.ofew9sqlwf`wjlm#bdbjmpw38#ufqwj`bo.bojdm9Vmelqwvmbwfoz/#wkfwzsf>!jnbdf,{.j`lm,gju=	?gju#`obpp>!#`obpp>!`ofbqej{!=?gju#`obpp>!ellwfq\n\n?,gju=	\n\n?,gju=	wkf#nlwjlm#sj`wvqf<}=f<W<_<\\=l=m<V<T<]=f<W<_<\\=l=m<V<T<H<Y<X<Y=l<\\=j<T<T<Q<Y=m<V<R<W=`<V<R=m<R<R<]=e<Y<Q<T<Y=m<R<R<]=e<Y<Q<T=c<S=l<R<_=l<\\<P<P=g<r=n<S=l<\\<^<T=n=`<]<Y=m<S<W<\\=n<Q<R<P<\\=n<Y=l<T<\\<W=g<S<R<[<^<R<W=c<Y=n<S<R=m<W<Y<X<Q<T<Y=l<\\<[<W<T=k<Q=g=i<S=l<R<X=o<V=j<T<T<S=l<R<_=l<\\<P<P<\\<S<R<W<Q<R=m=n=`=b<Q<\\=i<R<X<T=n=m=c<T<[<]=l<\\<Q<Q<R<Y<Q<\\=m<Y<W<Y<Q<T=c<T<[<P<Y<Q<Y<Q<T=c<V<\\=n<Y<_<R=l<T<T<|<W<Y<V=m<\\<Q<X=l\fHJ\fIa\fHY\fHR\fH\\\fHR\fHB\fId\fHD\fIm\fHi\fH^\fHF\fIa\fH\\\fHJ\fHR\fHD\fHA\fHR\fH\\\fHH\fIl\fHC\fHi\fHD\fIm\fHJ\fIk\fHZ\fHU\fHS\fHD\fIa\fHJ\fIl\fHk\fHn\fHM\fHS\fHC\fHR\fHJ\fHS\fH^\fIa\fH^\fIl\fHi\fHK\fHS\fHy\fHR\fH\\\fHY\fIl\fHM\fHS\fHC\fIg\fHv\fHS\fHs\fIa\fHL\fIk\fHT\fHB\fHR\fHv\fHR\fH\\\fHp\fHn\fHy\fIa\fHZ\fHD\fHJ\fIm\fHD\fHS\fHC\fHR\fHF\fIa\fH\\\fHC\fIg\fH{\fHi\fHD\fIm\fHT\fHR\fH\\\fH}\fHD\fH^\fHR\fHk\fHD\fHF\fHR\fH\\\fIa\fHs\fIl\fHZ\fH\\\fIa\fHH\fIg\fHn\fH^\fIg\fHy\fHT\fHA\fHR\fHG\fHP\fIa\fH^\fId\fHZ\fHZ\fH\\\fIa\fHH\fIk\fHn\fHF\fIa\fH\\\fHJ\fIk\fHZ\fHF\fIa\fH^\fIk\fHC\fH\\\fHy\fIk\fHn\fHJ\fIa\fH\\\fHT\fIa\fHI\fHS\fHH\fHS\fHe\fHH\fIa\fHF\fHR\fHJ\fHe\fHD\fIa\fHU\fIk\fHn\fHv\fHS\fHs\fIa\fHL\fHR\fHC\fHR\fHH\fIa\fH\\\fHR\fHp\fIa\fHC\fHR\fHJ\fHR\fHF\fIm\fH\\\fHR\fHD\fIk\fHp\fIg\fHM\fHP\fIk\fHn\fHi\fHD\fIm\fHY\fHR\fHJ\fHZ\fIa\fH\\\fIk\fHO\fIl\fHZ\fHS\fHy\fIa\fH[\fHR\fHT\fH\\\fHy\fHR\fH\\\fIl\fHT\fHn\fH{\fIa\fH\\\fHU\fHF\fH\\\fHS\fHO\fHR\fHB\fH@\fIa\fH\\\fHR\fHn\fHM\fH@\fHv\fIa\fHv\fIg\fHn\fHe\fHF\fH^\fH@\fIa\fHK\fHB\fHn\fHH\fIa\fH\\\fIl\fHT\fHn\fHF\fH\\\fIa\fHy\fHe\fHB\fIa\fHB\fIl\fHJ\fHB\fHR\fHK\fIa\fHC\fHB\fHT\fHU\fHR\fHC\fHH\fHR\fHZ\fH@\fIa\fHJ\fIg\fHn\fHB\fIl\fHM\fHS\fHC\fHR\fHj\fHd\fHF\fIl\fHc\fH^\fHB\fIg\fH@\fHR\fHk\fH^\fHT\fHn\fHz\fIa\fHC\fHR\fHj\fHF\fH\\\fIk\fHZ\fHD\fHi\fHD\fIm\fH@\fHn\fHK\fH@\fHR\fHp\fHP\fHR\fH\\\fHD\fHY\fIl\fHD\fHH\fHB\fHF\fIa\fH\\\fHB\fIm\fHz\fHF\fIa\fH\\\fHZ\fIa\fHD\fHF\fH\\\fHS\fHY\fHR\fH\\\fHD\fIm\fHy\fHT\fHR\fHD\fHT\fHB\fH\\\fIa\fHI\fHD\fHj\fHC\fIg\fHp\fHS\fHH\fHT\fIg\fHB\fHY\fHR\fH\\4K5h5i4X4K4]5o4K4F4K5h5i5j4F4C5f4K4F4K5h5o5i4D5f5d4F4]4K5h5i4X4K5k4C4K4F4U4C4C4K5h4^5d4K4]4U4C4C4K5h4]4C5d4C4K5h4I4_5h4K5i5f4E4K5h5m5d4F5d4X5d4D4K5h5i4_4K4D5n4K4F4K5h5i4U5h5d5i4K4F4K5h5i4_5h4_5h4K4F4K5h4@4]4K5m5f5o4_4K5h4K4_5h4K5i5f4E4K5h4K4F4Y4K5h4K4Fhfztlqgp!#`lmwfmw>!t0-lqd,2:::,{kwno!=?b#wbqdfw>!\\aobmh!#wf{w,kwno8#`kbqpfw>!#wbqdfw>!\\aobmh!=?wbaof#`foosbggjmd>!bvwl`lnsofwf>!lee!#wf{w.bojdm9#`fmwfq8wl#obpw#ufqpjlm#az#ab`hdqlvmg.`lolq9# !#kqfe>!kwws9,,ttt-,gju=?,gju=?gju#jg>?b#kqfe>! !#`obpp>!!=?jnd#pq`>!kwws9,,`qjsw!#pq`>!kwws9,,	?p`qjsw#obmdvbdf>!,,FM!#!kwws9,,ttt-tfm`lgfVQJ@lnslmfmw+!#kqfe>!ibubp`qjsw9?gju#`obpp>!`lmwfmwgl`vnfmw-tqjwf+$?p`slpjwjlm9#baplovwf8p`qjsw#pq`>!kwws9,,#pwzof>!nbqdjm.wls9-njm-ip!=?,p`qjsw=	?,gju=	?gju#`obpp>!t0-lqd,2:::,{kwno!#		?,algz=	?,kwno=gjpwjm`wjlm#afwtffm,!#wbqdfw>!\\aobmh!=?ojmh#kqfe>!kwws9,,fm`lgjmd>!vwe.;!<=	t-bggFufmwOjpwfmfq<b`wjlm>!kwws9,,ttt-j`lm!#kqfe>!kwws9,,#pwzof>!ab`hdqlvmg9wzsf>!wf{w,`pp!#,=	nfwb#sqlsfqwz>!ld9w?jmsvw#wzsf>!wf{w!##pwzof>!wf{w.bojdm9wkf#gfufolsnfmw#le#wzofpkffw!#wzsf>!wfkwno8#`kbqpfw>vwe.;jp#`lmpjgfqfg#wl#afwbaof#tjgwk>!233&!#Jm#bggjwjlm#wl#wkf#`lmwqjavwfg#wl#wkf#gjeefqfm`fp#afwtffmgfufolsnfmw#le#wkf#Jw#jp#jnslqwbmw#wl#?,p`qjsw=		?p`qjsw##pwzof>!elmw.pjyf92=?,psbm=?psbm#jg>daOjaqbqz#le#@lmdqfpp?jnd#pq`>!kwws9,,jnFmdojpk#wqbmpobwjlmB`bgfnz#le#P`jfm`fpgju#pwzof>!gjpsobz9`lmpwqv`wjlm#le#wkf-dfwFofnfmwAzJg+jg*jm#`lmivm`wjlm#tjwkFofnfmw+$p`qjsw$*8#?nfwb#sqlsfqwz>!ld9<}=f<W<_<\\=l=m<V<T	#wzsf>!wf{w!#mbnf>!=Sqjub`z#Sloj`z?,b=bgnjmjpwfqfg#az#wkffmbaofPjmdofQfrvfpwpwzof>%rvlw8nbqdjm9?,gju=?,gju=?,gju=?=?jnd#pq`>!kwws9,,j#pwzof>%rvlw8eolbw9qfefqqfg#wl#bp#wkf#wlwbo#slsvobwjlm#lejm#Tbpkjmdwlm/#G-@-#pwzof>!ab`hdqlvmg.bnlmd#lwkfq#wkjmdp/lqdbmjybwjlm#le#wkfsbqwj`jsbwfg#jm#wkfwkf#jmwqlgv`wjlm#lejgfmwjejfg#tjwk#wkfej`wjlmbo#`kbqb`wfq#L{elqg#Vmjufqpjwz#njpvmgfqpwbmgjmd#leWkfqf#bqf/#kltfufq/pwzofpkffw!#kqfe>!,@lovnajb#Vmjufqpjwzf{sbmgfg#wl#jm`ovgfvpvbooz#qfefqqfg#wljmgj`bwjmd#wkbw#wkfkbuf#pvddfpwfg#wkbwbeejojbwfg#tjwk#wkf`lqqfobwjlm#afwtffmmvnafq#le#gjeefqfmw=?,wg=?,wq=?,wbaof=Qfsvaoj`#le#Jqfobmg	?,p`qjsw=	?p`qjsw#vmgfq#wkf#jmeovfm`f`lmwqjavwjlm#wl#wkfLeej`jbo#tfapjwf#lekfbgrvbqwfqp#le#wkf`fmwfqfg#bqlvmg#wkfjnsoj`bwjlmp#le#wkfkbuf#affm#gfufolsfgEfgfqbo#Qfsvaoj`#leaf`bnf#jm`qfbpjmdoz`lmwjmvbwjlm#le#wkfMlwf/#kltfufq/#wkbwpjnjobq#wl#wkbw#le#`bsbajojwjfp#le#wkfb``lqgbm`f#tjwk#wkfsbqwj`jsbmwp#jm#wkfevqwkfq#gfufolsnfmwvmgfq#wkf#gjqf`wjlmjp#lewfm#`lmpjgfqfgkjp#zlvmdfq#aqlwkfq?,wg=?,wq=?,wbaof=?b#kwws.frvju>![.VB.skzpj`bo#sqlsfqwjfple#Aqjwjpk#@lovnajbkbp#affm#`qjwj`jyfg+tjwk#wkf#f{`fswjlmrvfpwjlmp#balvw#wkfsbppjmd#wkqlvdk#wkf3!#`foosbggjmd>!3!#wklvpbmgp#le#sflsofqfgjqf`wp#kfqf-#Elqkbuf#`kjogqfm#vmgfq&0F&0@,p`qjsw&0F!**8?b#kqfe>!kwws9,,ttt-?oj=?b#kqfe>!kwws9,,pjwf\\mbnf!#`lmwfmw>!wf{w.gf`lqbwjlm9mlmfpwzof>!gjpsobz9#mlmf?nfwb#kwws.frvju>![.mft#Gbwf+*-dfwWjnf+*#wzsf>!jnbdf,{.j`lm!?,psbm=?psbm#`obpp>!obmdvbdf>!ibubp`qjswtjmglt-ol`bwjlm-kqfe?b#kqfe>!ibubp`qjsw9..=	?p`qjsw#wzsf>!w?b#kqfe>$kwws9,,ttt-klqw`vw#j`lm!#kqfe>!?,gju=	?gju#`obpp>!?p`qjsw#pq`>!kwws9,,!#qfo>!pwzofpkffw!#w?,gju=	?p`qjsw#wzsf>,b=#?b#kqfe>!kwws9,,#booltWqbmpsbqfm`z>![.VB.@lnsbwjaof!#`lmqfobwjlmpkjs#afwtffm	?,p`qjsw=	?p`qjsw#?,b=?,oj=?,vo=?,gju=bppl`jbwfg#tjwk#wkf#sqldqbnnjmd#obmdvbdf?,b=?b#kqfe>!kwws9,,?,b=?,oj=?oj#`obpp>!elqn#b`wjlm>!kwws9,,?gju#pwzof>!gjpsobz9wzsf>!wf{w!#mbnf>!r!?wbaof#tjgwk>!233&!#ab`hdqlvmg.slpjwjlm9!#alqgfq>!3!#tjgwk>!qfo>!pklqw`vw#j`lm!#k5=?vo=?oj=?b#kqfe>!##?nfwb#kwws.frvju>!`pp!#nfgjb>!p`qffm!#qfpslmpjaof#elq#wkf#!#wzsf>!bssoj`bwjlm,!#pwzof>!ab`hdqlvmg.kwno8#`kbqpfw>vwe.;!#booltwqbmpsbqfm`z>!pwzofpkffw!#wzsf>!wf	?nfwb#kwws.frvju>!=?,psbm=?psbm#`obpp>!3!#`foopsb`jmd>!3!=8	?,p`qjsw=	?p`qjsw#plnfwjnfp#`boofg#wkfglfp#mlw#mf`fppbqjozElq#nlqf#jmelqnbwjlmbw#wkf#afdjmmjmd#le#?"GL@WZSF#kwno=?kwnosbqwj`vobqoz#jm#wkf#wzsf>!kjggfm!#mbnf>!ibubp`qjsw9uljg+3*8!feef`wjufmfpp#le#wkf#bvwl`lnsofwf>!lee!#dfmfqbooz#`lmpjgfqfg=?jmsvw#wzsf>!wf{w!#!=?,p`qjsw=	?p`qjswwkqlvdklvw#wkf#tlqog`lnnlm#njp`lm`fswjlmbppl`jbwjlm#tjwk#wkf?,gju=	?,gju=	?gju#`gvqjmd#kjp#ojefwjnf/`lqqfpslmgjmd#wl#wkfwzsf>!jnbdf,{.j`lm!#bm#jm`qfbpjmd#mvnafqgjsolnbwj`#qfobwjlmpbqf#lewfm#`lmpjgfqfgnfwb#`kbqpfw>!vwe.;!#?jmsvw#wzsf>!wf{w!#f{bnsofp#jm`ovgf#wkf!=?jnd#pq`>!kwws9,,jsbqwj`jsbwjlm#jm#wkfwkf#fpwbaojpknfmw#le	?,gju=	?gju#`obpp>!%bns8maps8%bns8maps8wl#gfwfqnjmf#tkfwkfqrvjwf#gjeefqfmw#eqlnnbqhfg#wkf#afdjmmjmdgjpwbm`f#afwtffm#wkf`lmwqjavwjlmp#wl#wkf`lmeoj`w#afwtffm#wkftjgfoz#`lmpjgfqfg#wltbp#lmf#le#wkf#ejqpwtjwk#ubqzjmd#gfdqffpkbuf#psf`vobwfg#wkbw+gl`vnfmw-dfwFofnfmwsbqwj`jsbwjmd#jm#wkflqjdjmbooz#gfufolsfgfwb#`kbqpfw>!vwe.;!=#wzsf>!wf{w,`pp!#,=	jmwfq`kbmdfbaoz#tjwknlqf#`olpfoz#qfobwfgpl`jbo#bmg#slojwj`bowkbw#tlvog#lwkfqtjpfsfqsfmgj`vobq#wl#wkfpwzof#wzsf>!wf{w,`ppwzsf>!pvanjw!#mbnf>!ebnjojfp#qfpjgjmd#jmgfufolsjmd#`lvmwqjfp`lnsvwfq#sqldqbnnjmdf`lmlnj`#gfufolsnfmwgfwfqnjmbwjlm#le#wkfelq#nlqf#jmelqnbwjlmlm#pfufqbo#l``bpjlmpslqwvdv/Fp#+Fvqlsfv*<O<V=l<\\={<Q=m=`<V<\\=o<V=l<\\={<Q=m=`<V<\\<L<R=m=m<T<U=m<V<R<U<P<\\=n<Y=l<T<\\<W<R<^<T<Q=h<R=l<P<\\=j<T<T=o<S=l<\\<^<W<Y<Q<T=c<Q<Y<R<]=i<R<X<T<P<R<T<Q=h<R=l<P<\\=j<T=c<t<Q=h<R=l<P<\\=j<T=c<L<Y=m<S=o<]<W<T<V<T<V<R<W<T=k<Y=m=n<^<R<T<Q=h<R=l<P<\\=j<T=b=n<Y=l=l<T=n<R=l<T<T<X<R=m=n<\\=n<R=k<Q<R4K5h5i4F5d4K4@4C5d5j4K5h4K4X4F4]4K5o4K4F4K5h4K5n4F4]4K4A4K4Fkwno8#`kbqpfw>VWE.;!#pfwWjnflvw+evm`wjlm+*gjpsobz9jmojmf.aol`h8?jmsvw#wzsf>!pvanjw!#wzsf#>#$wf{w,ibubp`qj?jnd#pq`>!kwws9,,ttt-!#!kwws9,,ttt-t0-lqd,pklqw`vw#j`lm!#kqfe>!!#bvwl`lnsofwf>!lee!#?,b=?,gju=?gju#`obpp>?,b=?,oj=	?oj#`obpp>!`pp!#wzsf>!wf{w,`pp!#?elqn#b`wjlm>!kwws9,,{w,`pp!#kqfe>!kwws9,,ojmh#qfo>!bowfqmbwf!#	?p`qjsw#wzsf>!wf{w,#lm`oj`h>!ibubp`qjsw9+mft#Gbwf*-dfwWjnf+*~kfjdkw>!2!#tjgwk>!2!#Sflsof$p#Qfsvaoj`#le##?b#kqfe>!kwws9,,ttt-wf{w.gf`lqbwjlm9vmgfqwkf#afdjmmjmd#le#wkf#?,gju=	?,gju=	?,gju=	fpwbaojpknfmw#le#wkf#?,gju=?,gju=?,gju=?,g ujftslqwxnjm.kfjdkw9	?p`qjsw#pq`>!kwws9,,lswjlm=?lswjlm#ubovf>lewfm#qfefqqfg#wl#bp#,lswjlm=	?lswjlm#ubov?"GL@WZSF#kwno=	?"..XJmwfqmbwjlmbo#Bjqslqw=	?b#kqfe>!kwws9,,ttt?,b=?b#kqfe>!kwws9,,t\fTL\fT^\fTE\fT^\fUh\fT{\fTN\roI\ro|\roL\ro{\roO\rov\rot\nAOGx\bTA\nzk#+\vUmGx*\fHD\fHS\fH\\\fIa\fHJ\fIk\fHZ\fHM\fHR\fHe\fHD\fH^\fIg\fHM\fHy\fIa\fH[\fIk\fHH\fIa\fH\\\fHp\fHR\fHD\fHy\fHR\fH\\\fIl\fHT\fHn\fH@\fHn\fHK\fHS\fHH\fHT\fIa\fHI\fHR\fHF\fHD\fHR\fHT\fIa\fHY\fIl\fHy\fHR\fH\\\fHT\fHn\fHT\fIa\fHy\fH\\\fHO\fHT\fHR\fHB\fH{\fIa\fH\\\fIl\fHv\fHS\fHs\fIa\fHL\fIg\fHn\fHY\fHS\fHp\fIa\fHr\fHR\fHD\fHi\fHB\fIk\fH\\\fHS\fHy\fHR\fHY\fHS\fHA\fHS\fHD\fIa\fHD\fH{\fHR\fHM\fHS\fHC\fHR\fHm\fHy\fIa\fHC\fIg\fHn\fHy\fHS\fHT\fIm\fH\\\fHy\fIa\fH[\fHR\fHF\fHU\fIm\fHm\fHv\fHH\fIl\fHF\fIa\fH\\\fH@\fHn\fHK\fHD\fHs\fHS\fHF\fIa\fHF\fHO\fIl\fHy\fIa\fH\\\fHS\fHy\fIk\fHs\fHF\fIa\fH\\\fHR\fH\\\fHn\fHA\fHF\fIa\fH\\\fHR\fHF\fIa\fHH\fHB\fHR\fH^\fHS\fHy\fIg\fHn\fH\\\fHG\fHP\fIa\fHH\fHR\fH\\\fHD\fHS\fH\\\fIa\fHB\fHR\fHO\fH^\fHS\fHB\fHS\fHs\fIk\fHMgfp`qjswjlm!#`lmwfmw>!gl`vnfmw-ol`bwjlm-sqlw-dfwFofnfmwpAzWbdMbnf+?"GL@WZSF#kwno=	?kwno#?nfwb#`kbqpfw>!vwe.;!=9vqo!#`lmwfmw>!kwws9,,-`pp!#qfo>!pwzofpkffw!pwzof#wzsf>!wf{w,`pp!=wzsf>!wf{w,`pp!#kqfe>!t0-lqd,2:::,{kwno!#{nowzsf>!wf{w,ibubp`qjsw!#nfwklg>!dfw!#b`wjlm>!ojmh#qfo>!pwzofpkffw!##>#gl`vnfmw-dfwFofnfmwwzsf>!jnbdf,{.j`lm!#,=`foosbggjmd>!3!#`foops-`pp!#wzsf>!wf{w,`pp!#?,b=?,oj=?oj=?b#kqfe>!!#tjgwk>!2!#kfjdkw>!2!!=?b#kqfe>!kwws9,,ttt-pwzof>!gjpsobz9mlmf8!=bowfqmbwf!#wzsf>!bssoj.,,T0@,,GWG#[KWNO#2-3#foopsb`jmd>!3!#`foosbg#wzsf>!kjggfm!#ubovf>!,b=%maps8?psbm#qlof>!p	?jmsvw#wzsf>!kjggfm!#obmdvbdf>!IbubP`qjsw!##gl`vnfmw-dfwFofnfmwpAd>!3!#`foopsb`jmd>!3!#zsf>!wf{w,`pp!#nfgjb>!wzsf>$wf{w,ibubp`qjsw$tjwk#wkf#f{`fswjlm#le#zsf>!wf{w,`pp!#qfo>!pw#kfjdkw>!2!#tjgwk>!2!#>$(fm`lgfVQJ@lnslmfmw+?ojmh#qfo>!bowfqmbwf!#	algz/#wq/#jmsvw/#wf{wnfwb#mbnf>!qlalwp!#`lmnfwklg>!slpw!#b`wjlm>!=	?b#kqfe>!kwws9,,ttt-`pp!#qfo>!pwzofpkffw!#?,gju=?,gju=?gju#`obppobmdvbdf>!ibubp`qjsw!=bqjb.kjggfm>!wqvf!=.[?qjsw!#wzsf>!wf{w,ibubpo>38~*+*8	+evm`wjlm+*xab`hdqlvmg.jnbdf9#vqo+,b=?,oj=?oj=?b#kqfe>!k\n\n?oj=?b#kqfe>!kwws9,,bwlq!#bqjb.kjggfm>!wqv=#?b#kqfe>!kwws9,,ttt-obmdvbdf>!ibubp`qjsw!#,lswjlm=	?lswjlm#ubovf,gju=?,gju=?gju#`obpp>qbwlq!#bqjb.kjggfm>!wqf>+mft#Gbwf*-dfwWjnf+*slqwvdv/Fp#+gl#Aqbpjo*<R=l<_<\\<Q<T<[<\\=j<T<T<^<R<[<P<R<Z<Q<R=m=n=`<R<]=l<\\<[<R<^<\\<Q<T=c=l<Y<_<T=m=n=l<\\=j<T<T<^<R<[<P<R<Z<Q<R=m=n<T<R<]=c<[<\\=n<Y<W=`<Q<\\?"GL@WZSF#kwno#SVAOJ@#!mw.Wzsf!#`lmwfmw>!wf{w,?nfwb#kwws.frvju>!@lmwfqbmpjwjlmbo,,FM!#!kwws9?kwno#{nomp>!kwws9,,ttt.,,T0@,,GWG#[KWNO#2-3#WGWG,{kwno2.wqbmpjwjlmbo,,ttt-t0-lqd,WQ,{kwno2,sf#>#$wf{w,ibubp`qjsw$8?nfwb#mbnf>!gfp`qjswjlmsbqfmwMlgf-jmpfqwAfelqf?jmsvw#wzsf>!kjggfm!#mbip!#wzsf>!wf{w,ibubp`qj+gl`vnfmw*-qfbgz+evm`wjp`qjsw#wzsf>!wf{w,ibubpjnbdf!#`lmwfmw>!kwws9,,VB.@lnsbwjaof!#`lmwfmw>wno8#`kbqpfw>vwe.;!#,=	ojmh#qfo>!pklqw`vw#j`lm?ojmh#qfo>!pwzofpkffw!#?,p`qjsw=	?p`qjsw#wzsf>>#gl`vnfmw-`qfbwfFofnfm?b#wbqdfw>!\\aobmh!#kqfe>#gl`vnfmw-dfwFofnfmwpAjmsvw#wzsf>!wf{w!#mbnf>b-wzsf#>#$wf{w,ibubp`qjmsvw#wzsf>!kjggfm!#mbnfkwno8#`kbqpfw>vwe.;!#,=gwg!=	?kwno#{nomp>!kwws.,,T0@,,GWG#KWNO#7-32#WfmwpAzWbdMbnf+$p`qjsw$*jmsvw#wzsf>!kjggfm!#mbn?p`qjsw#wzsf>!wf{w,ibubp!#pwzof>!gjpsobz9mlmf8!=gl`vnfmw-dfwFofnfmwAzJg+>gl`vnfmw-`qfbwfFofnfmw+$#wzsf>$wf{w,ibubp`qjsw$jmsvw#wzsf>!wf{w!#mbnf>!g-dfwFofnfmwpAzWbdMbnf+pmj`bo!#kqfe>!kwws9,,ttt-@,,GWG#KWNO#7-32#Wqbmpjw?pwzof#wzsf>!wf{w,`pp!=		?pwzof#wzsf>!wf{w,`pp!=jlmbo-gwg!=	?kwno#{nomp>kwws.frvju>!@lmwfmw.Wzsfgjmd>!3!#`foopsb`jmd>!3!kwno8#`kbqpfw>vwe.;!#,=	#pwzof>!gjpsobz9mlmf8!=??oj=?b#kqfe>!kwws9,,ttt-#wzsf>$wf{w,ibubp`qjsw$=<X<Y=c=n<Y<W=`<Q<R=m=n<T=m<R<R=n<^<Y=n=m=n<^<T<T<S=l<R<T<[<^<R<X=m=n<^<\\<]<Y<[<R<S<\\=m<Q<R=m=n<T\fHF\fIm\fHT\fIa\fHH\fHS\fHy\fHR\fHy\fHR\fHn\fH{\fIa\fH\\\fIk\fHT\fHe\fHD\fIa\fHU\fIg\fHn\fHD\fIk\fHY\fHS\fHK\fHR\fHD\fHT\fHA\fHR\fHG\fHS\fHy\fIa\fHT\fHS\fHn\fH{\fHT\fIm\fH\\\fHy\fIa\fH[\fHS\fHH\fHy\fIe\fHF\fIl\fH\\\fHR\fHk\fHs\fHY\fHS\fHp\fIa\fHr\fHR\fHF\fHD\fHy\fHR\fH\\\fIa\fH\\\fHY\fHR\fHd\fHT\fHy\fIa\fH\\\fHS\fHC\fHH\fHR', "\u06F7%\u018C'T%\x85'W%\xD7%O%g%\xA6&\u0193%\u01E5&>&*&'&^&\x88\u0178\u0C3E&\u01AD&\u0192&)&^&%&'&\x82&P&1&\xB1&3&]&m&u&E&t&C&\xCF&V&V&/&>&6&\u0F76\u177Co&p&@&E&M&P&x&@&F&e&\xCC&7&:&(&D&0&C&)&.&F&-&1&(&L&F&1\u025E*\u03EA\u21F3&\u1372&K&;&)&E&H&P&0&?&9&V&\x81&-&v&a&,&E&)&?&=&'&'&B&\u0D2E&\u0503&\u0316*&*8&%&%&&&%,)&\x9A&>&\x86&7&]&F&2&>&J&6&n&2&%&?&\x8E&2&6&J&g&-&0&,&*&J&*&O&)&6&(&<&B&N&.&P&@&2&.&W&M&%\u053C\x84(,(<&,&\u03DA&\u18C7&-&,(%&(&%&(\u013B0&X&D&\x81&j&'&J&(&.&B&3&Z&R&h&3&E&E&<\xC6-\u0360\u1EF3&%8?&@&,&Z&@&0&J&,&^&x&_&6&C&6&C\u072C\u2A25&f&-&-&-&-&,&J&2&8&z&8&C&Y&8&-&d&\u1E78\xCC-&7&1&F&7&t&W&7&I&.&.&^&=\u0F9C\u19D3&8(>&/&/&\u077B')'\u1065')'%@/&0&%\u043E\u09C0*&*@&C\u053D\u05D4\u0274\u05EB4\u0DD7\u071A\u04D16\u0D84&/\u0178\u0303Z&*%\u0246\u03FF&\u0134&1\xA8\u04B4\u0174", dictionarySizeBits, "AAAAKKLLKKKKKJJIHHIHHGGFF");
  setData(dictionaryData, dictionarySizeBits);
}
var InputStream = class {
  data = new Int8Array(0);
  offset = 0;
  constructor(data2) {
    this.data = data2;
  }
};
function valueOf(x) {
  return x.toString();
}
function readInput(s, dst, offset, length) {
  if (s.input === null) {
    return -1;
  }
  const src = s.input;
  const end = Math.min(src.offset + length, src.data.length);
  const bytesRead = end - src.offset;
  dst.set(src.data.subarray(src.offset, end), offset);
  src.offset += bytesRead;
  return bytesRead;
}
function toUsAsciiBytes(src) {
  const n = src.length;
  const result = new Int8Array(n);
  for (let i = 0; i < n; ++i) {
    result[i] = src.charCodeAt(i);
  }
  return result;
}
var MAX_DECOMPRESSED_SIZE = 1 * 1024 * 1024;
var MAX_DECOMPRESSED_SIZE_MESSAGE = "Decompressed size exceeds allowed limit";
var INVALID_COMPRESSED_DATA_MESSAGE = "Error: invalid compressed data";
function brotliDecode(bytes, options) {
  const s = new State();
  s.input = new InputStream(bytes);
  initState(s);
  if (options) {
    const customDictionary = options.customDictionary;
    if (customDictionary) attachDictionaryChunk(s, customDictionary);
  }
  let totalOutput = 0;
  const chunks = [];
  while (true) {
    const chunk = new Int8Array(16384);
    chunks.push(chunk);
    s.output = chunk;
    s.outputOffset = 0;
    s.outputLength = 16384;
    s.outputUsed = 0;
    decompress(s);
    totalOutput += s.outputUsed;
    if (totalOutput > MAX_DECOMPRESSED_SIZE) {
      throw new Error(MAX_DECOMPRESSED_SIZE_MESSAGE);
    }
    if (s.outputUsed < 16384) break;
  }
  close(s);
  const result = new Int8Array(totalOutput);
  let offset = 0;
  for (let i = 0; i < chunks.length; ++i) {
    const chunk = chunks[i];
    const end = Math.min(totalOutput, offset + 16384);
    const len = end - offset;
    if (len < 16384) {
      result.set(chunk.subarray(0, len), offset);
    } else {
      result.set(chunk, offset);
    }
    offset += len;
  }
  return result;
}

// ../../up/ordpool-space_ordpool-parser/src/inscription/inscription-parser.service.helper.ts
var knownFields = {
  // content_type, with a tag of 1, whose value is the MIME type of the body.
  content_type: 1,
  // pointer, with a tag of 2, see pointer docs: https://docs.ordinals.com/inscriptions/pointer.html
  pointer: 2,
  // parent, with a tag of 3, see provenance docs: https://docs.ordinals.com/inscriptions/provenance.html
  parent: 3,
  // metadata, with a tag of 5, see metadata docs: https://docs.ordinals.com/inscriptions/metadata.html
  metadata: 5,
  // metaprotocol, with a tag of 7, whose value is the metaprotocol identifier.
  metaprotocol: 7,
  // content_encoding, with a tag of 9, whose value is the encoding of the body.
  content_encoding: 9,
  // delegate, with a tag of 11, see delegate docs: https://docs.ordinals.com/inscriptions/delegate.html
  delegate: 11,
  // rune, with a tag of 13 — rune etching commitment.
  //
  // When etching a new rune, the rune name must be "committed to" in an inscription
  // before the etching transaction. This prevents front-running (someone seeing your
  // etching in the mempool and stealing the rune name).
  //
  // The commitment is the rune's u128 value encoded as little-endian bytes with trailing
  // zeros stripped. For example, rune "UNCOMMON•GOODS" (u128 value) becomes a few bytes.
  // This commitment is stored as tag 13 in the inscription envelope.
  //
  // The etching transaction then spends the inscription's UTXO as an input. ord's indexer
  // verifies: (1) the commitment bytes match the rune being etched, (2) the committed
  // inscription was in a taproot output, and (3) at least 6 blocks have passed since the
  // commitment (COMMIT_CONFIRMATIONS = 6).
  //
  // Our rune parser already handles commitment validation — see findCommitment() in
  // rune-parser.service.helper.findCommitment.ts and Rune.commitment in rune/src/rune.ts.
  rune: 13,
  // note, with a tag of 15 — `Tag::Note` in ord, similar to BitTorrent's
  // `created_by`. The history is reverse: chisel.xyz (an inscribe service)
  // started writing their URL "https://chisel.xyz" into tag 15 first, and
  // then Casey reserved the tag in ord PR #3256 (March 2024) "to ensure we
  // don't accidentally use it in the future." ord stores the value in the
  // Inscription struct but, per Casey: "this field will probably never be
  // displayed, since users probably don't want the tool which created the
  // inscription to display on /inscription". So: officially reserved as Note,
  // de facto used as inscriber-tool watermark, never user-facing in ord itself.
  // see https://github.com/ordinals/ord/pull/3256
  note: 15,
  // properties, with a tag of 17 — CBOR-encoded gallery items + attributes (chunked like metadata)
  // see https://docs.ordinals.com/inscriptions/properties.html
  properties: 17,
  // property_encoding, with a tag of 19 — "br" for brotli compression of properties.
  // ord only supports brotli. Our parser additionally supports "gzip" for completeness.
  property_encoding: 19
};
function getKnownFieldValue(fields, field) {
  const knownField = fields.find((x) => x.tag === field);
  if (knownField === void 0) {
    return void 0;
  }
  return knownField.value;
}
function getKnownFieldValues(fields, field) {
  const knownFields2 = fields.filter(
    (x) => x.tag === field
  );
  return knownFields2.map((field2) => field2.value);
}
var PROTOCOL_ID_HEX = "6f7264";
var PROTOCOL_ID = new Uint8Array([111, 114, 100]);
function findEnvelopeMarks(raw) {
  const marks = [];
  let pointer = 0;
  while (pointer < raw.length) {
    const envelopeStart = pointer;
    const opFalse = readInstruction(raw, pointer);
    pointer = opFalse.next;
    if (!opFalse.data || opFalse.data.length !== 0) {
      continue;
    }
    if (pointer >= raw.length) {
      break;
    }
    const opIf = readInstruction(raw, pointer);
    if (opIf.data || opIf.opcode !== OP_IF) {
      continue;
    }
    pointer = opIf.next;
    if (pointer >= raw.length) {
      break;
    }
    const protocolId = readInstruction(raw, pointer);
    if (!protocolId.data || !bytesEqual(protocolId.data, PROTOCOL_ID)) {
      continue;
    }
    pointer = protocolId.next;
    const contentStart = pointer;
    let envelopeEnd = -1;
    while (pointer < raw.length) {
      const instruction = readInstruction(raw, pointer);
      const instructionStart = pointer;
      pointer = instruction.next;
      if (instruction.data) {
        continue;
      }
      if (instruction.opcode === OP_ENDIF) {
        envelopeEnd = instructionStart;
      }
      break;
    }
    if (envelopeEnd !== -1) {
      marks.push({ envelopeStart, contentStart, markSize: contentStart - envelopeStart, envelopeEnd });
    }
  }
  return marks;
}
function bytesEqual(a, b) {
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
}
function getTapscriptElement(witness) {
  const length = witness.length;
  if (length < 2) {
    return void 0;
  }
  const hasAnnex = /^50/i.test(witness[length - 1]);
  if (hasAnnex) {
    return length < 3 ? void 0 : witness[length - 3];
  }
  return witness[length - 2];
}
function hasInscription(witness) {
  return isStringInArrayOfStrings(PROTOCOL_ID_HEX, witness);
}
function extractPointer(value) {
  if (value === void 0 || value.length > 8) {
    return void 0;
  }
  return Number(littleEndianBytesToBigInt(value));
}
async function getDecodedContent(contentEncoding, combinedData) {
  if (!contentEncoding) {
    return combinedData;
  }
  if (contentEncoding === "br") {
    return brotliDecodeUint8Array(combinedData);
  }
  if (contentEncoding === "gzip") {
    return await gzipDecode(combinedData);
  }
  return new TextEncoder().encode("Error: unknown content encoding!");
}
function brotliDecodeUint8Array(bytes) {
  const int8View = new Int8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  try {
    const decompressed = brotliDecode(int8View);
    return new Uint8Array(decompressed.buffer, decompressed.byteOffset, decompressed.byteLength);
  } catch (error) {
    if (error instanceof Error && error.message === MAX_DECOMPRESSED_SIZE_MESSAGE) {
      return new TextEncoder().encode(MAX_DECOMPRESSED_SIZE_MESSAGE);
    }
    return new TextEncoder().encode(INVALID_COMPRESSED_DATA_MESSAGE);
  }
}
async function gzipDecode(bytes) {
  if (typeof DecompressionStream === "undefined") {
    throw new Error(
      "gzip decoding is not supported in this environment. For Node.js, upgrade to version 18 or higher."
    );
  }
  try {
    const ds = new DecompressionStream("gzip");
    const writer = ds.writable.getWriter();
    writer.write(bytes).catch(() => {
    });
    writer.close().catch(() => {
    });
    const reader = ds.readable.getReader();
    const chunks = [];
    let totalSize = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        totalSize += value.byteLength;
        if (totalSize > MAX_DECOMPRESSED_SIZE) {
          await reader.cancel();
          throw new Error(MAX_DECOMPRESSED_SIZE_MESSAGE);
        }
      }
    }
    const result = new Uint8Array(totalSize);
    let offset = 0;
    for (const chunk of chunks) {
      result.set(chunk, offset);
      offset += chunk.length;
    }
    return result;
  } catch (error) {
    if (error instanceof Error && error.message === MAX_DECOMPRESSED_SIZE_MESSAGE) {
      return new TextEncoder().encode(MAX_DECOMPRESSED_SIZE_MESSAGE);
    }
    return new TextEncoder().encode(INVALID_COMPRESSED_DATA_MESSAGE);
  }
}
function extractInscriptionId(value) {
  if (value.length < 32 || value.length > 36) {
    return null;
  }
  if (value.length > 32 && value.length < 36 && value[value.length - 1] === 0) {
    return null;
  }
  const txIdHex = bytesToHex(value.slice(0, 32).reverse());
  const indexBytes = new Uint8Array(4);
  indexBytes.set(value.subarray(32));
  const index = Number(littleEndianBytesToBigInt(indexBytes));
  return txIdHex + "i" + index;
}
function measureInscriptionSize(witness) {
  if (!witness) {
    return null;
  }
  const element = getTapscriptElement(witness);
  if (!element || !element.includes(PROTOCOL_ID_HEX)) {
    return null;
  }
  const raw = hexToBytes(element);
  let mark;
  try {
    mark = findEnvelopeMarks(raw)[0];
  } catch {
    return null;
  }
  if (!mark) {
    return null;
  }
  return mark.envelopeEnd - mark.envelopeStart + 1;
}
function isValidInscriptionId(id) {
  return /^[a-f0-9]{64}i\d{1,}$/.test(id);
}
function isValidTxid(value) {
  return /^[0-9a-fA-F]{64}$/.test(value);
}
function isImageContentType(contentType) {
  return !!contentType && contentType.startsWith("image/");
}

// ../../up/ordpool-space_ordpool-parser/src/inscription/inscription-parser.service.properties.helper.ts
function isCborMap(value) {
  return value instanceof Map;
}
var PropertiesDecodeError = class extends Error {
};
function assertIntegerKeys(map2) {
  for (const key of map2.keys()) {
    if (typeof key !== "number" && typeof key !== "bigint") {
      throw new PropertiesDecodeError();
    }
  }
}
function decodeTraits2(raw) {
  if (!isCborMap(raw)) {
    throw new PropertiesDecodeError();
  }
  const traits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const [key, value] of raw) {
    if (typeof key !== "string" || seen.has(key)) {
      throw new PropertiesDecodeError();
    }
    seen.add(key);
    const isInt = typeof value === "bigint" || typeof value === "number" && Number.isInteger(value);
    if (!(value === null || typeof value === "boolean" || typeof value === "string" || isInt)) {
      throw new PropertiesDecodeError();
    }
    traits.push([key, value]);
  }
  return traits;
}
function decodeAttributes(raw) {
  if (!isCborMap(raw)) {
    throw new PropertiesDecodeError();
  }
  assertIntegerKeys(raw);
  const result = {};
  const title = raw.get(0);
  if (title !== void 0 && title !== null) {
    if (typeof title !== "string") {
      throw new PropertiesDecodeError();
    }
    result.title = title;
  }
  const traitsRaw = raw.get(1);
  if (traitsRaw !== void 0) {
    result.traits = decodeTraits2(traitsRaw);
  }
  return result;
}
async function parseProperties(fields) {
  const chunks = getKnownFieldValues(fields, knownFields.properties);
  if (chunks.length === 0) {
    return void 0;
  }
  let propertiesBytes = concatUint8Arrays(chunks);
  const encodingRaw = getKnownFieldValue(fields, knownFields.property_encoding);
  if (encodingRaw) {
    const encoding = bytesToUnicodeString(encodingRaw);
    propertiesBytes = await getDecodedContent(encoding, propertiesBytes);
  }
  if (propertiesBytes.length === 0) {
    return void 0;
  }
  let decoded;
  try {
    decoded = CBOR.decode(propertiesBytes, void 0, void 0, true, true, true);
  } catch {
    return void 0;
  }
  try {
    return decodeProperties(decoded);
  } catch {
    return void 0;
  }
}
function decodeProperties(decoded) {
  if (!isCborMap(decoded)) {
    throw new PropertiesDecodeError();
  }
  assertIntegerKeys(decoded);
  const rawGalleryUnknown = decoded.get(0);
  if (rawGalleryUnknown !== void 0 && !Array.isArray(rawGalleryUnknown)) {
    throw new PropertiesDecodeError();
  }
  const rawGallery = Array.isArray(rawGalleryUnknown) ? rawGalleryUnknown : [];
  const packedTxidsUnknown = decoded.get(2);
  if (packedTxidsUnknown !== void 0 && !ArrayBuffer.isView(packedTxidsUnknown)) {
    throw new PropertiesDecodeError();
  }
  const packedTxids = ArrayBuffer.isView(packedTxidsUnknown) ? new Uint8Array(packedTxidsUnknown.buffer, packedTxidsUnknown.byteOffset, packedTxidsUnknown.byteLength) : void 0;
  const attrs = decoded.get(1) === void 0 ? {} : decodeAttributes(decoded.get(1));
  const gallery = [];
  let anyItemWithoutId = false;
  for (let i = 0; i < rawGallery.length; i++) {
    const rawItem = rawGallery[i];
    if (!isCborMap(rawItem)) {
      throw new PropertiesDecodeError();
    }
    assertIntegerKeys(rawItem);
    let inscriptionId;
    const inlineId = rawItem.get(0);
    if (inlineId !== void 0 && inlineId !== null) {
      if (!ArrayBuffer.isView(inlineId)) {
        throw new PropertiesDecodeError();
      }
      const id = extractInscriptionId(new Uint8Array(inlineId.buffer, inlineId.byteOffset, inlineId.byteLength));
      if (id === null) {
        throw new PropertiesDecodeError();
      }
      inscriptionId = id;
    }
    const indexRaw = rawItem.get(2);
    if (indexRaw !== void 0 && (typeof indexRaw !== "number" || !Number.isInteger(indexRaw) || indexRaw < 0)) {
      throw new PropertiesDecodeError();
    }
    if (packedTxids) {
      const txidOffset = i * 32;
      if (txidOffset + 32 <= packedTxids.byteLength) {
        const txidBytes = new Uint8Array(packedTxids.buffer, packedTxids.byteOffset + txidOffset, 32);
        const txidHex = bytesToHex(new Uint8Array(txidBytes).reverse());
        inscriptionId = txidHex + "i" + (typeof indexRaw === "number" ? indexRaw : 0);
      }
    }
    const itemAttrs = rawItem.get(1) === void 0 ? {} : decodeAttributes(rawItem.get(1));
    if (!inscriptionId) {
      anyItemWithoutId = true;
      continue;
    }
    gallery.push({
      inscriptionId,
      ...itemAttrs.title !== void 0 && { title: itemAttrs.title },
      ...itemAttrs.traits !== void 0 && { traits: itemAttrs.traits }
    });
  }
  return {
    // ord: an item that ends up without an id clears the whole gallery, but
    // keeps the attributes. That one is a fallback, not a decode error.
    gallery: anyItemWithoutId ? [] : gallery,
    ...attrs.title !== void 0 && { title: attrs.title },
    ...attrs.traits !== void 0 && { traits: attrs.traits }
  };
}

// ../../up/ordpool-space_ordpool-parser/src/inscription/inscription-parser.service.ts
var InscriptionParserService = class _InscriptionParserService {
  /**
   * Main function that parses all inscription in a transaction.
   * @returns The parsed inscriptions or an empty array
   */
  static parse(transaction, onError) {
    assertEsploraShape(transaction, "InscriptionParserService.parse");
    try {
      if (!_InscriptionParserService.hasInscription(transaction)) {
        return [];
      }
      const inscriptions = [];
      let counter = 0;
      for (let i = 0; i < transaction.vin.length; i++) {
        const vin = transaction.vin[i];
        if (vin.witness) {
          const vinInscriptions = _InscriptionParserService.parseInscriptionsWithinWitness(vin.witness);
          if (vinInscriptions) {
            for (let n = 0; n < vinInscriptions.length; n++) {
              const inscription = vinInscriptions[n];
              inscription.inscriptionId = `${transaction.txid}i${counter}`;
              inscription.transactionId = transaction.txid;
              inscription.uniqueId = `${"Inscription" /* Inscription */}-${inscription.inscriptionId}`;
              inscriptions.push(inscription);
              counter++;
            }
          }
        }
      }
      return inscriptions;
    } catch (ex) {
      onError?.(ex);
      return [];
    }
  }
  /**
   * Super quick check, that returns true if an inscriptionMark is found.
   * @param transaction any bitcoin transaction
   * @returns True if an inscriptionMark is found.
   */
  static hasInscription(transaction) {
    return someVinWitness(transaction, hasInscription);
  }
  /**
   * Parses all inscriptions within a given witness.
   * @param witness - The witness data from a vin[i].
   * @returns An array of parsed inscriptions, or null if no valid inscriptions are found.
   */
  static parseInscriptionsWithinWitness(witness) {
    const inscriptions = [];
    const element = getTapscriptElement(witness);
    if (element && element.includes(PROTOCOL_ID_HEX)) {
      const raw = hexToBytes(element);
      let marks;
      try {
        marks = findEnvelopeMarks(raw);
      } catch {
        return null;
      }
      for (const mark of marks) {
        const inscription = _InscriptionParserService.extractInscriptionData(raw, mark);
        if (inscription) {
          inscriptions.push(inscription);
        }
      }
    }
    return inscriptions.length > 0 ? inscriptions : null;
  }
  /**
   * Extracts fields from the raw data until OP_0 is encountered.
   *
   * @param raw - The raw data to read.
   * @param pointer - The current pointer where the reading starts.
   * @returns The fields, the updated pointer position, and whether the
   *   field/body separator was read. ord's body is `Some` exactly when an empty
   *   push sits in a tag position (envelope.rs, `ParsedEnvelope::from`), and
   *   `None` when the envelope ends without one.
   */
  static extractFields(raw, pointer) {
    const fields = [];
    let newPointer = pointer;
    let slice;
    while (newPointer < raw.length && // delegate - inscription has no further content and ends directly here
    raw[newPointer] !== OP_ENDIF) {
      [slice, newPointer] = readPushdata(raw, newPointer);
      const tagBytes = slice;
      if (slice.length === 0) {
        return [fields, newPointer, true];
      }
      const tag = tagBytes.length === 1 ? tagBytes[0] : -1;
      if (newPointer >= raw.length || raw[newPointer] === OP_ENDIF) {
        break;
      }
      [slice, newPointer] = readPushdata(raw, newPointer);
      const value = slice;
      fields.push({ tag, tagBytes, value });
    }
    return [fields, newPointer, false];
  }
  /**
   * Extracts inscription data (starting from the located mark) and calculates the envelope size.
   *
   * @param raw - The raw data to read.
   * @param mark - The inscription mark where the envelope starts.
   * @returns The parsed inscription or nullx
   */
  static extractInscriptionData(raw, mark) {
    try {
      let fields;
      let newPointer;
      let slice;
      let hasBody;
      const initialPointer = mark.contentStart;
      [fields, newPointer, hasBody] = _InscriptionParserService.extractFields(raw, initialPointer);
      const data2 = [];
      while (newPointer < raw.length && raw[newPointer] !== OP_ENDIF) {
        [slice, newPointer] = readPushdata(raw, newPointer);
        data2.push(slice);
      }
      const envelopeSize = mark.envelopeEnd - mark.envelopeStart + 1;
      let combinedData = concatUint8Arrays(data2);
      const contentTypeRaw = getKnownFieldValue(fields, knownFields.content_type);
      let contentType = void 0;
      if (contentTypeRaw) {
        contentType = bytesToStrictUnicodeString(contentTypeRaw);
      }
      const contentEncodingRaw = getKnownFieldValue(fields, knownFields.content_encoding);
      let contentEncoding = void 0;
      if (contentEncodingRaw) {
        contentEncoding = bytesToStrictUnicodeString(contentEncodingRaw) ?? "";
      }
      let cachedProperties;
      let decodedDataPromise;
      const getDecoded = () => {
        if (!decodedDataPromise) {
          decodedDataPromise = getDecodedContent(contentEncoding, combinedData);
        }
        return decodedDataPromise;
      };
      return {
        type: "Inscription" /* Inscription */,
        inscriptionId: "REPLACE_THIS",
        // must be overridden in the calling method
        transactionId: "REPLACE_THIS",
        // must be overridden in the calling method
        uniqueId: "REPLACE_THIS",
        // must be overridden in the calling method
        contentType,
        fields,
        getContent: async () => {
          const decodedData = await getDecoded();
          return bytesToUnicodeString(decodedData) + "";
        },
        getData: async () => {
          const decodedData = await getDecoded();
          const content = bytesToBinaryString(decodedData);
          return binaryStringToBase64(content);
        },
        getDataUri: async () => {
          const decodedData = await getDecoded();
          const content = bytesToBinaryString(decodedData);
          const fullBase64Data = binaryStringToBase64(content);
          return `data:${contentType};base64,${fullBase64Data}`;
        },
        getDataRaw: () => {
          return combinedData;
        },
        getPointer: () => {
          const pointerRaw = getKnownFieldValue(fields, knownFields.pointer);
          return extractPointer(pointerRaw);
        },
        getParents: () => {
          const parentsRaw = getKnownFieldValues(fields, knownFields.parent);
          return parentsRaw.map((parentRaw) => extractInscriptionId(parentRaw)).filter((id) => id !== null);
        },
        getMetadata: () => {
          const metadataChunks = getKnownFieldValues(fields, knownFields.metadata);
          if (metadataChunks.length === 0) {
            return void 0;
          }
          try {
            const raw2 = metadataChunks.length === 1 ? metadataChunks[0] : concatUint8Arrays(metadataChunks);
            return CBOR.decodeFirst(raw2, void 0, void 0, true);
          } catch {
            return void 0;
          }
        },
        getMetaprotocol: () => {
          const metaprotocolRaw = getKnownFieldValue(fields, knownFields.metaprotocol);
          if (!metaprotocolRaw) {
            return void 0;
          }
          return bytesToStrictUnicodeString(metaprotocolRaw);
        },
        getNote: () => {
          const noteRaw = getKnownFieldValue(fields, knownFields.note);
          if (!noteRaw) {
            return void 0;
          }
          return bytesToUnicodeString(noteRaw);
        },
        getContentEncoding: () => {
          return contentEncoding;
        },
        getDelegate: () => {
          const delegateRaw = getKnownFieldValue(fields, knownFields.delegate);
          if (!delegateRaw) {
            return void 0;
          }
          return extractInscriptionId(delegateRaw) ?? void 0;
        },
        getDelegates: () => {
          const delegatesRaw = getKnownFieldValues(fields, knownFields.delegate);
          return delegatesRaw.map((parentRaw) => extractInscriptionId(parentRaw)).filter((id) => id !== null);
        },
        getRune: () => {
          return getKnownFieldValue(fields, knownFields.rune);
        },
        getProperties: () => {
          if (!cachedProperties) {
            cachedProperties = parseProperties(fields);
          }
          return cachedProperties;
        },
        hasBody,
        envelopeSize,
        // The size of the envelope including the entire script
        contentSize: combinedData.length
        // The size of the content (the body of the inscription)
      };
    } catch {
      return null;
    }
  }
};

// ../../up/ordpool-space_ordpool-parser/src/labitbu/labitbu-parser.service.helper.ts
var LABITBU_FIRST_HEIGHT = 908070;
function isLabitbuRange(blockHeight) {
  if (blockHeight === void 0 || blockHeight === null) {
    return true;
  }
  return blockHeight >= LABITBU_FIRST_HEIGHT;
}
var LABITBU_NUMS_KEY_HEX = "96053db5b18967b5a410326ecca687441579225a6d190f398e2180deec6e429e";
var LABITBU_CONTROL_BLOCK_HEX_LENGTH = 4129 * 2;
var RIFF_MAGIC_HEX = "52494646";
var MAX_WEBP_HEX_LENGTH = 4096 * 2;
function hasLabitbu(witness) {
  if (witness.length < 3) {
    return false;
  }
  const controlBlock = witness[2];
  if (controlBlock.length !== LABITBU_CONTROL_BLOCK_HEX_LENGTH) {
    return false;
  }
  return controlBlock.includes(LABITBU_NUMS_KEY_HEX);
}
function extractLabitbuImage(witness) {
  if (!hasLabitbu(witness)) {
    return null;
  }
  const controlBlock = witness[2];
  const riffIndex = controlBlock.indexOf(RIFF_MAGIC_HEX);
  if (riffIndex === -1) {
    return null;
  }
  const webpHex = controlBlock.substring(riffIndex, riffIndex + MAX_WEBP_HEX_LENGTH);
  return hexToBytes(webpHex);
}

// ../../up/ordpool-space_ordpool-parser/src/labitbu/labitbu-parser.service.ts
var LabitbuParserService = class {
  /**
   * Parses a transaction and returns a ParsedLabitbu if a Labitbu image is found.
   *
   * Detection is gated by block height like the reference indexer: from
   * `LABITBU_FIRST_HEIGHT` (908070) on, with no upper bound (see
   * `isLabitbuRange`). A height below it short-circuits to null without
   * scanning witnesses. Omitting the height means the tx is unconfirmed, which
   * is above every activation height, so detection runs.
   */
  static parse(transaction, onError, blockHeight) {
    assertEsploraShape(transaction, "LabitbuParserService.parse");
    if (!isLabitbuRange(blockHeight)) {
      return null;
    }
    try {
      let imageData = null;
      for (const vin of transaction.vin) {
        if (vin.witness) {
          imageData = extractLabitbuImage(vin.witness);
          if (imageData) {
            break;
          }
        }
      }
      if (!imageData) {
        return null;
      }
      const data2 = imageData;
      return {
        type: "Labitbu" /* Labitbu */,
        uniqueId: `${"Labitbu" /* Labitbu */}-${transaction.txid}`,
        transactionId: transaction.txid,
        contentType: "image/webp",
        getDataRaw: () => {
          return data2;
        },
        getContent: () => {
          return bytesToUnicodeString(data2);
        },
        getData: () => {
          return bytesToBase64(data2);
        },
        getDataUri: () => {
          return bytesToDataUri(data2, "image/webp");
        }
      };
    } catch (ex) {
      onError?.(ex);
      return null;
    }
  }
  /**
   * Quick check: returns true if a Labitbu image is found in any witness.
   * Same height gate as `parse()`: a height below 908070 returns false.
   */
  static hasLabitbu(transaction, blockHeight) {
    if (!isLabitbuRange(blockHeight)) {
      return false;
    }
    try {
      for (const vin of transaction.vin) {
        if (vin.witness && hasLabitbu(vin.witness)) {
          return true;
        }
      }
      return false;
    } catch (ex) {
      return false;
    }
  }
};

// ../../up/ordpool-space_ordpool-parser/src/stamp/stamp-parser.service.helper.ts
var STAMP_PREFIX = new Uint8Array([115, 116, 97, 109, 112, 58]);
var OP_03 = 0;
var OP_1 = 81;
var OP_3 = 83;
var OP_RETURN3 = 106;
var OP_CHECKMULTISIG2 = 174;
var STAMP_HEIGHTS = {
  /** First Counterparty stamp issuance; stampchain reads issuances from it (config.py:457, blocks.py:553). */
  CP_STAMP_GENESIS_BLOCK: 779652,
  /** A Counterparty SRC-20 is valid only below it (config.py:467, models.py `valid_cp_src20`). */
  CP_SRC20_END_BLOCK: 796e3,
  /** OLGA / P2WSH data on Counterparty stamp issuances (models.py `determine_stamp_data_type`). */
  CP_P2WSH_FEAT_BLOCK_START: 833e3,
  /** First SRC-20 without Counterparty; blocks below it are skipped unless they carry stamp issuances (blocks.py:1813). */
  BTC_SRC20_GENESIS_BLOCK: 793068,
  /** P2WSH (OLGA) data on SRC-20 transactions, only for outputs after the first (transaction_utils.py:434). */
  BTC_SRC20_OLGA_BLOCK: 865e3,
  /** First SRC-721 (models.py `valid_src721`). */
  CP_SRC721_GENESIS_BLOCK: 792370,
  /** First SRC-101 (models.py `valid_src101`). */
  BTC_SRC101_GENESIS_BLOCK: 870652
};
var STAMP_BURNKEYS = [
  "022222222222222222222222222222222222222222222222222222222222222222",
  "033333333333333333333333333333333333333333333333333333333333333333",
  "020202020202020202020202020202020202020202020202020202020202020202",
  "030303030303030303030303030303030303030303030303030303030303030302",
  "030303030303030303030303030303030303030303030303030303030303030303"
];
function isActiveAt(blockHeight, activationHeight) {
  return blockHeight === void 0 || blockHeight >= activationHeight;
}
function scriptChunks(scriptpubkeyHex) {
  try {
    const chunks = parseScript(hexToBytes(scriptpubkeyHex));
    return chunks.length ? chunks : null;
  } catch {
    return null;
  }
}
function isP2wshData(chunks) {
  return chunks.length === 2 && chunks[0] === OP_03 && typeof chunks[1] !== "number" && chunks[1].length === 32;
}
function startsWithStampPrefix(bytes, offset) {
  if (bytes.length < offset + STAMP_PREFIX.length) {
    return false;
  }
  for (let i = 0; i < STAMP_PREFIX.length; i++) {
    if (bytes[offset + i] !== STAMP_PREFIX[i]) {
      return false;
    }
  }
  return true;
}
function readStampMultisig(chunks) {
  if (chunks.length !== 6 || chunks[0] !== OP_1 || chunks[4] !== OP_3 || chunks[5] !== OP_CHECKMULTISIG2) {
    return null;
  }
  const [, key1, key2, key3] = chunks;
  if (typeof key1 === "number" || typeof key2 === "number" || typeof key3 === "number") {
    return null;
  }
  return { pubkeys: [key1, key2], keyburn: STAMP_BURNKEYS.includes(bytesToHex(key3)) };
}
function readStampOutputs(vout) {
  const ordered = [];
  const multisigPubkeys = [];
  const p2wsh = [];
  let keyburn = false;
  let isOpReturn = false;
  for (let index = 0; index < vout.length; index++) {
    const chunks = scriptChunks(vout[index].scriptpubkey);
    if (!chunks) {
      return null;
    }
    if (chunks[chunks.length - 1] === OP_CHECKMULTISIG2) {
      const multisig = readStampMultisig(chunks);
      if (!multisig) {
        return null;
      }
      keyburn = keyburn || multisig.keyburn;
      multisigPubkeys.push(...multisig.pubkeys);
      ordered.push(...multisig.pubkeys);
    } else if (chunks[0] === OP_RETURN3) {
      isOpReturn = true;
    } else if (isP2wshData(chunks)) {
      p2wsh.push({ index, data: chunks[1] });
      ordered.push(chunks[1]);
    }
  }
  return { ordered, multisigPubkeys, p2wsh, keyburn, isOpReturn };
}
function readCpIssuanceOutputs(vout) {
  const outputs = readStampOutputs(vout);
  if (!outputs) {
    return null;
  }
  let olga = null;
  if (outputs.p2wsh.length > 0) {
    const chunk = concatUint8Arrays(outputs.ordered);
    const length = chunk.length < 2 ? 0 : bigEndianBytesToNumber(chunk.subarray(0, 2));
    olga = chunk.subarray(2, 2 + length);
  }
  return { olga, keyburn: outputs.keyburn, isOpReturn: outputs.isOpReturn };
}
function extractSrcOlgaData(vout, blockHeight) {
  if (!isActiveAt(blockHeight, STAMP_HEIGHTS.BTC_SRC20_OLGA_BLOCK)) {
    return { present: false, data: null };
  }
  const outputs = readStampOutputs(vout);
  if (!outputs) {
    return { present: false, data: null };
  }
  const chunks = outputs.p2wsh.filter((c) => c.index > 0).map((c) => c.data);
  if (chunks.length === 0) {
    return { present: false, data: null };
  }
  const joined = concatUint8Arrays(chunks);
  let end = joined.length;
  while (end > 0 && joined[end - 1] === 0) {
    end--;
  }
  const stripped = joined.subarray(0, end);
  if (stripped.length < 2 + STAMP_PREFIX.length) {
    return { present: true, data: null };
  }
  const length = bigEndianBytesToNumber(stripped.subarray(0, 2));
  if (stripped.length < 2 + length) {
    return { present: true, data: null };
  }
  const dataChunk = stripped.subarray(2, 2 + length);
  if (!startsWithStampPrefix(dataChunk, 0)) {
    return { present: true, data: null };
  }
  return { present: true, data: dataChunk.subarray(STAMP_PREFIX.length) };
}
function detectMimeType(data2) {
  if (data2.length < 4) {
    return null;
  }
  if (data2[0] === 137 && data2[1] === 80 && data2[2] === 78 && data2[3] === 71) {
    return "image/png";
  }
  if (data2[0] === 71 && data2[1] === 73 && data2[2] === 70 && data2[3] === 56) {
    return "image/gif";
  }
  if (data2[0] === 82 && data2[1] === 73 && data2[2] === 70 && data2[3] === 70 && data2.length >= 12 && data2[8] === 87 && data2[9] === 69 && data2[10] === 66 && data2[11] === 80) {
    return "image/webp";
  }
  if (data2[0] === 255 && data2[1] === 216 && data2[2] === 255) {
    return "image/jpeg";
  }
  if (data2[0] === 66 && data2[1] === 77 && data2.length >= 14 && data2[6] === 0 && data2[7] === 0 && data2[8] === 0 && data2[9] === 0) {
    return "image/bmp";
  }
  if (data2[0] === 31 && data2[1] === 139) {
    return "application/gzip";
  }
  if (data2[0] === 37 && data2[1] === 80 && data2[2] === 68 && data2[3] === 70) {
    return "application/pdf";
  }
  try {
    const head = new TextDecoder().decode(data2.subarray(0, Math.min(data2.length, 256)));
    const trimmed = head.trimStart();
    if (trimmed.startsWith("<svg") || trimmed.startsWith("<?xml")) {
      return "image/svg+xml";
    }
    const lower = trimmed.toLowerCase();
    if (lower.startsWith("<!doctype html") || lower.startsWith("<html") || lower.startsWith("<head") || lower.startsWith("<body")) {
      return "text/html";
    }
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      return "application/json";
    }
  } catch {
  }
  return null;
}
function decryptStampMultisig(transaction) {
  if (!transaction.vin.length) {
    return null;
  }
  const outputs = readStampOutputs(transaction.vout);
  if (!outputs || !outputs.keyburn || outputs.multisigPubkeys.length === 0) {
    return null;
  }
  const chunk = concatUint8Arrays(outputs.multisigPubkeys.map((key) => key.subarray(1, key.length - 1)));
  const cipher = new Arc4(hexToBytes(transaction.vin[0].txid));
  const decrypted = cipher.processBytes(chunk);
  if (!startsWithStampPrefix(decrypted, 2)) {
    return null;
  }
  const expectedLength = bigEndianBytesToNumber(decrypted.subarray(0, 2));
  if (decrypted.length < 2 + expectedLength) {
    return null;
  }
  return bytesToUnicodeString(decrypted.subarray(2 + STAMP_PREFIX.length, 2 + expectedLength));
}

// ../../up/ordpool-space_ordpool-parser/src/src20/src20-parser.service.ts
var Src20ParserService = class _Src20ParserService {
  /**
   * Decodes an ARC4 multisig stamp whose content starts with `stamp:`, with the
   * same rules as StampParserService's multisig path (decryptStampMultisig):
   * strict 1-of-3 multisig, a burnkey in the third slot, the declared length
   * within the payload, and block 793,068 or later. The content is returned
   * without checking the `p` field; StampParserService routes by protocol.
   */
  static parse(transaction, onError) {
    assertEsploraShape(transaction, "Src20ParserService.parse");
    try {
      const blockHeight = transaction.status?.block_height;
      if (!isActiveAt(blockHeight, STAMP_HEIGHTS.BTC_SRC20_GENESIS_BLOCK)) {
        return null;
      }
      const content = decryptStampMultisig(transaction);
      if (content === null) {
        return null;
      }
      return {
        type: "Src20" /* Src20 */,
        transactionId: transaction.txid,
        uniqueId: `${"Src20" /* Src20 */}-${transaction.txid}`,
        getContent: () => content
      };
    } catch (ex) {
      onError?.(ex);
      return null;
    }
  }
  /**
   * Returns true, if a SRC-20 stamp was found.
   * @param transaction any bitcoin transaction
   * @returns True if this is a SRC-20 transaction
   */
  static hasSrc20(transaction) {
    return !!_Src20ParserService.parse(transaction);
  }
};

// ../../up/ordpool-space_ordpool-parser/src/stamp/stamp-mime.ts
var INVALID_BTC_STAMP_SUFFIX = ["plain", "octet-stream", "js", "css", "x-empty", "json"];
var STAMP_MIME_HEIGHTS = {
  /** `CP_BMN_FEAT_BLOCK_START` (config.py:468): above it a payload starting `BMN` is a BMN audio file. */
  CP_BMN_FEAT_BLOCK_START: 815130,
  /** `STRIP_WHITESPACE` (config.py:494): above it leading ASCII whitespace is stripped before detection. */
  STRIP_WHITESPACE: 797200
};
var TEXT_CTRL = /* @__PURE__ */ new Set([7, 8, 9, 10, 11, 12, 13, 27]);
var HTML_TAG_NEEDLES = [
  "<!doctype html",
  "<html",
  "<head",
  "<body",
  "<title",
  "<script",
  "<style",
  "<meta",
  "<link",
  "<table",
  "<div",
  "<h1",
  "<h2",
  "<h3",
  "<h4",
  "<h5",
  "<h6"
];
var HTML_STRONG_NEEDLES = ["<script", "<style"];
var BMP_DIB_HEADER_SIZES = /* @__PURE__ */ new Set([12, 40, 52, 56, 64, 108, 124]);
var JPEG_FOURTH_BYTES = /* @__PURE__ */ new Set([224, 225, 226, 227, 232, 219, 238, 192, 196]);
var HEIC_BRANDS = /* @__PURE__ */ new Set(["heic", "heix", "heim", "heis", "hevc", "hevx", "hevm", "hevs", "mif1"]);
var ZLIB_FLG = /* @__PURE__ */ new Set([1, 94, 156, 218]);
function startsWithBytes(data2, prefix, offset = 0) {
  if (data2.length < offset + prefix.length) {
    return false;
  }
  for (let i = 0; i < prefix.length; i++) {
    if (data2[offset + i] !== prefix[i]) {
      return false;
    }
  }
  return true;
}
function asciiBytes(text) {
  return Array.from(text, (c) => c.charCodeAt(0));
}
function asciiLower(data2) {
  let out = "";
  for (let i = 0; i < data2.length; i++) {
    const b = data2[i];
    out += String.fromCharCode(b >= 65 && b <= 90 ? b + 32 : b);
  }
  return out;
}
function latin1(data2) {
  let out = "";
  for (let i = 0; i < data2.length; i++) {
    out += String.fromCharCode(data2[i]);
  }
  return out;
}
function readUint32BE(data2, offset) {
  return (data2[offset] << 24 >>> 0) + (data2[offset + 1] << 16) + (data2[offset + 2] << 8) + data2[offset + 3];
}
function readUint32LE(data2, offset) {
  return data2[offset] + (data2[offset + 1] << 8) + (data2[offset + 2] << 16) + (data2[offset + 3] << 24 >>> 0);
}
var PYTHON_STR_WHITESPACE = /* @__PURE__ */ new Set([
  9,
  10,
  11,
  12,
  13,
  28,
  29,
  30,
  31,
  32,
  133,
  160,
  5760,
  8192,
  8193,
  8194,
  8195,
  8196,
  8197,
  8198,
  8199,
  8200,
  8201,
  8202,
  8232,
  8233,
  8239,
  8287,
  12288
]);
function pythonLstrip(text) {
  let i = 0;
  while (i < text.length && PYTHON_STR_WHITESPACE.has(text.charCodeAt(i))) {
    i++;
  }
  return text.slice(i);
}
function pythonStrip(text) {
  let end = text.length;
  while (end > 0 && PYTHON_STR_WHITESPACE.has(text.charCodeAt(end - 1))) {
    end--;
  }
  return pythonLstrip(text.slice(0, end));
}
function bytesLstrip(data2) {
  let i = 0;
  while (i < data2.length && (data2[i] === 32 || data2[i] >= 9 && data2[i] <= 13)) {
    i++;
  }
  return data2.subarray(i);
}
function pythonUtf8Decode(data2) {
  try {
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(data2);
  } catch {
    return null;
  }
}
function utf8SequenceLength(data2, i) {
  const b0 = data2[i];
  if (b0 < 128) {
    return 1;
  }
  const isCont = (j, lo = 128, hi = 191) => j < data2.length && data2[j] >= lo && data2[j] <= hi;
  if (b0 >= 194 && b0 <= 223) {
    return isCont(i + 1) ? 2 : 0;
  }
  if (b0 >= 224 && b0 <= 239) {
    const lo = b0 === 224 ? 160 : 128;
    const hi = b0 === 237 ? 159 : 191;
    return isCont(i + 1, lo, hi) && isCont(i + 2) ? 3 : 0;
  }
  if (b0 >= 240 && b0 <= 244) {
    const lo = b0 === 240 ? 144 : 128;
    const hi = b0 === 244 ? 143 : 191;
    return isCont(i + 1, lo, hi) && isCont(i + 2) && isCont(i + 3) ? 4 : 0;
  }
  return 0;
}
function pythonUtf8DecodeIgnore(data2) {
  const kept = [];
  let i = 0;
  while (i < data2.length) {
    const length = utf8SequenceLength(data2, i);
    if (length === 0) {
      i++;
      continue;
    }
    for (let k = 0; k < length; k++) {
      kept.push(data2[i + k]);
    }
    i += length;
  }
  return new TextDecoder("utf-8", { ignoreBOM: true }).decode(new Uint8Array(kept));
}
function pythonUtf16DecodeIgnore(data2, littleEndian) {
  const units = [];
  for (let i = 0; i + 1 < data2.length; i += 2) {
    units.push(littleEndian ? data2[i] | data2[i + 1] << 8 : data2[i] << 8 | data2[i + 1]);
  }
  let out = "";
  for (let i = 0; i < units.length; i++) {
    const unit = units[i];
    if (unit >= 55296 && unit <= 56319) {
      const next = units[i + 1];
      if (next !== void 0 && next >= 56320 && next <= 57343) {
        out += String.fromCharCode(unit, next);
        i++;
      }
      continue;
    }
    if (unit >= 56320 && unit <= 57343) {
      continue;
    }
    out += String.fromCharCode(unit);
  }
  return out;
}
function pythonJsonLoads(text) {
  let rewritten = "";
  let inString = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inString) {
      rewritten += c;
      if (c === "\\") {
        rewritten += text[i + 1] ?? "";
        i++;
      } else if (c === '"') {
        inString = false;
      }
      continue;
    }
    if (c === '"') {
      inString = true;
      rewritten += c;
      continue;
    }
    if (text.startsWith("-Infinity", i)) {
      rewritten += " 0 ";
      i += "-Infinity".length - 1;
      continue;
    }
    if (text.startsWith("Infinity", i)) {
      rewritten += " 0 ";
      i += "Infinity".length - 1;
      continue;
    }
    if (text.startsWith("NaN", i)) {
      rewritten += " 0 ";
      i += "NaN".length - 1;
      continue;
    }
    rewritten += c;
  }
  try {
    const value = JSON.parse(rewritten);
    return { ok: true, value };
  } catch {
    return { ok: false };
  }
}
function hasHtmlTag(data2) {
  const window2 = data2.subarray(0, 4096);
  if (!window2.includes(60)) {
    return false;
  }
  const lower = asciiLower(window2);
  let i = lower.startsWith("\xEF\xBB\xBF") ? 3 : 0;
  while (i < lower.length && " 	\r\n".includes(lower[i])) {
    i++;
  }
  const startsWithLt = i < lower.length && lower[i] === "<";
  const needles = startsWithLt ? HTML_TAG_NEEDLES : HTML_STRONG_NEEDLES;
  return needles.some((needle) => lower.includes(needle));
}
function looksLikeText(data2) {
  if (data2.length === 0) {
    return false;
  }
  for (let i = 0; i < data2.length; i++) {
    const b = data2[i];
    if (b >= 32 && b <= 126 || TEXT_CTRL.has(b) || b >= 128) {
      continue;
    }
    return false;
  }
  return true;
}
function validatePng(b) {
  return b.length >= 16 && readUint32BE(b, 8) === 13 && startsWithBytes(b, asciiBytes("IHDR"), 12);
}
function validateJpeg(b) {
  return b.length >= 4 && b[0] === 255 && b[1] === 216 && b[2] === 255 && JPEG_FOURTH_BYTES.has(b[3]);
}
function validateGif(b) {
  return b.length >= 13;
}
function validateBmp(b) {
  if (b.length < 18) {
    return false;
  }
  const pixelOffset = readUint32LE(b, 10);
  return pixelOffset !== 0 && pixelOffset <= b.length;
}
function validateWebp(b) {
  if (b.length < 16) {
    return false;
  }
  const chunk = latin1(b.subarray(12, 16));
  return chunk === "VP8 " || chunk === "VP8L" || chunk === "VP8X";
}
function validateGzip(b) {
  return b.length >= 10 && (b[3] & 224) === 0;
}
function validateIsobmff(b) {
  if (b.length < 16) {
    return false;
  }
  const boxSize = readUint32BE(b, 0);
  if (boxSize === 0) {
    return true;
  }
  if (boxSize === 1) {
    return b.length >= 24;
  }
  return boxSize >= 16 && boxSize <= b.length;
}
function classifyStampMime(b) {
  const n = b.length;
  if (n === 0) {
    return "application/x-empty";
  }
  if (startsWithBytes(b, [137, 80, 78, 71, 13, 10, 26, 10])) {
    return validatePng(b) ? "image/png" : "application/octet-stream";
  }
  if (n >= 3 && b[0] === 31 && b[1] === 139 && b[2] === 8) {
    return validateGzip(b) ? "application/gzip" : "application/octet-stream";
  }
  if (n >= 3 && b[0] === 255 && b[1] === 216 && b[2] === 255) {
    return validateJpeg(b) ? "image/jpeg" : "application/octet-stream";
  }
  if (startsWithBytes(b, asciiBytes("GIF87a")) || startsWithBytes(b, asciiBytes("GIF89a"))) {
    return validateGif(b) ? "image/gif" : "application/octet-stream";
  }
  if (n >= 18 && b[0] === 66 && b[1] === 77 && BMP_DIB_HEADER_SIZES.has(readUint32LE(b, 14))) {
    return validateBmp(b) ? "image/bmp" : "application/octet-stream";
  }
  if (n >= 12 && startsWithBytes(b, asciiBytes("RIFF")) && startsWithBytes(b, asciiBytes("WEBP"), 8)) {
    return validateWebp(b) ? "image/webp" : "application/octet-stream";
  }
  if (n >= 12 && startsWithBytes(b, asciiBytes("ftyp"), 4)) {
    if (!validateIsobmff(b)) {
      return "application/octet-stream";
    }
    const brand = latin1(b.subarray(8, 12));
    if (brand === "avif" || brand === "avis") {
      return "image/avif";
    }
    if (HEIC_BRANDS.has(brand)) {
      return "image/heic";
    }
  }
  if (startsWithBytes(b, asciiBytes("ID3"))) {
    return "audio/mpeg";
  }
  if (startsWithBytes(b, [80, 75, 3, 4])) {
    return "application/zip";
  }
  if (n >= 2 && b[0] === 120 && ZLIB_FLG.has(b[1])) {
    return "application/zlib";
  }
  if (n >= 2 && (b[0] === 255 && b[1] === 254 || b[0] === 254 && b[1] === 255)) {
    const head2 = pythonLstrip(pythonUtf16DecodeIgnore(b.subarray(2, 1024), b[0] === 255));
    if (head2.startsWith("<svg")) {
      return "image/svg+xml";
    }
    if (head2.startsWith("<?xml")) {
      return "text/xml";
    }
  }
  let bomEnd = 0;
  while (bomEnd < n && (b[bomEnd] === 239 || b[bomEnd] === 187 || b[bomEnd] === 191)) {
    bomEnd++;
  }
  const head = latin1(b.subarray(bomEnd, bomEnd + 1024));
  if (head.startsWith("<?xml")) {
    return head.includes("<svg") ? "image/svg+xml" : "text/xml";
  }
  if (head.startsWith("<svg") || head.startsWith("<!DOCTYPE svg")) {
    return "image/svg+xml";
  }
  if (hasHtmlTag(b) && looksLikeText(b)) {
    return "text/html";
  }
  if (looksLikeText(b)) {
    return "text/plain";
  }
  return "application/octet-stream";
}
function isLegitimateHtml(data2) {
  if (data2.length === 0) {
    return false;
  }
  const text = pythonUtf8Decode(data2);
  if (text === null) {
    return false;
  }
  let controlBytes = 0;
  for (let i = 0; i < data2.length; i++) {
    const b = data2[i];
    if (b < 32 && b !== 9 && b !== 10 && b !== 13) {
      controlBytes++;
    }
  }
  if (controlBytes / data2.length > 0.05) {
    return false;
  }
  if (startsWithBytes(data2, [137, 80, 78, 71]) || startsWithBytes(data2, [255, 216, 255]) || startsWithBytes(data2, asciiBytes("GIF8"))) {
    return false;
  }
  const lower = text.toLowerCase();
  if (!lower.includes("<html") || !lower.includes("<body")) {
    return false;
  }
  const count = (needle) => lower.split(needle).length - 1;
  return count("<html") === count("</html>") && count("<body") === count("</body>");
}
var WORD = "[\\p{Alphabetic}\\p{M}\\p{Nd}\\p{Pc}\\u200C\\u200D]";
var B = `(?:(?<=${WORD})(?!${WORD})|(?<!${WORD})(?=${WORD}))`;
var JS_PATTERN = new RegExp(
  `${B}(?:function|var|let|const|if|else|for|while|=>|class|import|export|new|return|typeof|instanceof|catch|try|finally)${B}`,
  "iu"
);
var JS_FORMATTING_PATTERNS = [
  `${B}function\\s+${WORD}+\\s*\\(`,
  `${B}var\\s+${WORD}+\\s*=`,
  `${B}let\\s+${WORD}+\\s*=`,
  `${B}const\\s+${WORD}+\\s*=`,
  `${B}else\\s*\\{`,
  `${B}class\\s+${WORD}+\\s*\\{`,
  `${B}export\\s+(?:default\\s+)?${WORD}+\\s*`,
  `${B}new\\s+${WORD}+\\s*\\(`,
  `${B}return\\s+`,
  `${B}typeof\\s+${WORD}+`,
  `${B}instanceof\\s+${WORD}+`,
  `${B}try\\s*\\{`,
  `${B}finally\\s*\\{`,
  `${B}=>\\s*\\{`
].map((pattern) => new RegExp(pattern, "u"));
var JS_BLOCK_TOKENS = ["if", "for", "while", "catch"].map(
  (keyword) => new RegExp(`(${B}${keyword}\\s*\\()|(\\n)|\\)\\s*\\{`, "gu")
);
function hasJsBlock(code, tokens) {
  let open = false;
  for (const [, opening, lineFeed] of code.matchAll(tokens)) {
    if (opening !== void 0) {
      open = true;
    } else if (lineFeed !== void 0) {
      open = false;
    } else if (open) {
      return true;
    }
  }
  return false;
}
var JS_IMPORT = new RegExp(`${B}import(\\s+)`, "gu");
var JS_FROM = /(?<!\s)(\s+)from\s+["']/gu;
function hasJsImport(code) {
  const imports = Array.from(code.matchAll(JS_IMPORT), (match) => ({
    end: match.index + "import".length,
    bodyStart: match.index + match[0].length
  }));
  if (imports.length === 0) {
    return false;
  }
  const lineFeedBefore = lineFeedPositions(code);
  let next = 0;
  for (const match of code.matchAll(JS_FROM)) {
    const bodyEnd = match.index;
    while (next < imports.length && imports[next].end <= bodyEnd) {
      next++;
    }
    let candidate = next - 1;
    if (candidate >= 0 && imports[candidate].end === bodyEnd) {
      if (match[1].length >= 2) {
        return true;
      }
      candidate--;
    }
    if (candidate >= 0 && lineFeedBefore[bodyEnd] < imports[candidate].bodyStart) {
      return true;
    }
  }
  return false;
}
function lineFeedPositions(code) {
  const positions = new Int32Array(code.length + 1);
  let last = -1;
  for (let i = 0; i <= code.length; i++) {
    positions[i] = last;
    if (code.charCodeAt(i) === 10) {
      last = i;
    }
  }
  return positions;
}
function isStampJavascript(data2) {
  const code = pythonUtf8DecodeIgnore(data2);
  if (!JS_PATTERN.test(code)) {
    return false;
  }
  return JS_FORMATTING_PATTERNS.some((pattern) => pattern.test(code)) || JS_BLOCK_TOKENS.some((tokens) => hasJsBlock(code, tokens)) || hasJsImport(code);
}
function detectStampFileType(data2, blockHeight) {
  const above = (height) => blockHeight === void 0 || blockHeight > height;
  if (above(STAMP_MIME_HEIGHTS.CP_BMN_FEAT_BLOCK_START) && startsWithBytes(data2, [66, 77, 78])) {
    return { mimeType: null, fileSuffix: "bmn" };
  }
  const text = pythonUtf8Decode(data2);
  if (text !== null && pythonJsonLoads(text).ok) {
    return { mimeType: "application/json", fileSuffix: "json" };
  }
  const processed = above(STAMP_MIME_HEIGHTS.STRIP_WHITESPACE) ? bytesLstrip(data2) : data2;
  let mimeType = classifyStampMime(processed);
  if (isLegitimateHtml(processed)) {
    mimeType = "text/html";
  }
  let fileSuffix = mimeType === "image/svg+xml" ? "svg" : mimeType.split("/").pop();
  if ((mimeType === "text/plain" || mimeType === "application/javascript") && isStampJavascript(data2)) {
    mimeType = "application/javascript";
    fileSuffix = "js";
  }
  return { mimeType, fileSuffix };
}

// ../../up/ordpool-space_ordpool-parser/src/stamp/stamp-classification.ts
var MIN_ASSET_ID = 26n ** 3n;
var MIN_NUMERIC_ASSET_ID = 26n ** 12n + 1n;
var MAX_ASSET_ID = 2n ** 64n - 1n;
function counterpartyAssetName(assetId) {
  if (assetId === 0n) {
    return "BTC";
  }
  if (assetId === 1n) {
    return "XCP";
  }
  if (assetId < MIN_ASSET_ID || assetId > MAX_ASSET_ID) {
    return null;
  }
  if (assetId >= MIN_NUMERIC_ASSET_ID) {
    return `A${assetId}`;
  }
  const letters = [];
  let n = assetId;
  while (n > 0n) {
    letters.push(String.fromCharCode(65 + Number(n % 26n)));
    n /= 26n;
  }
  return letters.reverse().join("");
}
function classifyStamp(cpid, identKnown, fileSuffix, isOpReturn) {
  if (fileSuffix === "zlib") {
    return null;
  }
  const numericAsset = cpid.startsWith("A");
  const validSuffix = fileSuffix === null || !INVALID_BTC_STAMP_SUFFIX.includes(fileSuffix);
  if (identKnown && numericAsset && !isOpReturn && validSuffix) {
    return "stamp";
  }
  return !numericAsset && validSuffix ? "posh" : "cursed";
}

// ../../up/ordpool-space_ordpool-parser/src/stamp/counterparty-issuance.ts
var DESCRIPTION_MARK_BYTE = 192;
var DESCRIPTION_NULL_ACTION = "NULL";
var CP_EXTENDED_MIME_TYPES_BLOCK = 952800;
var TEXTUAL_APPLICATION_MIME_TYPES = /* @__PURE__ */ new Set([
  "application/xml",
  "application/javascript",
  "application/ecmascript",
  "application/x-javascript",
  "application/json",
  "application/manifest+json",
  "application/x-python-code",
  "application/x-sh",
  "application/x-csh",
  "application/x-tex",
  "application/x-latex",
  "application/postscript",
  "application/yaml",
  "application/x-yaml",
  "application/sql"
]);
var LEGACY_TEXTUAL_APPLICATION_MIME_TYPES = /* @__PURE__ */ new Set([
  "application/xml",
  "application/javascript",
  "application/json",
  "application/manifest+json",
  "application/x-python-code",
  "application/x-sh",
  "application/x-csh",
  "application/x-tex",
  "application/x-latex"
]);
function classifyMimeType(mimeType, blockHeight) {
  if (blockHeight === void 0 || blockHeight >= CP_EXTENDED_MIME_TYPES_BLOCK) {
    if (typeof mimeType !== "string") {
      return "binary";
    }
    const target = mimeType.split(";")[0].trim();
    if (target.startsWith("text/") || target.startsWith("message/") || target.endsWith("+xml") || target.endsWith("+json")) {
      return "text";
    }
    return TEXTUAL_APPLICATION_MIME_TYPES.has(target) ? "text" : "binary";
  }
  if (typeof mimeType !== "string") {
    return null;
  }
  if (mimeType.startsWith("text/") || mimeType.startsWith("message/") || mimeType.endsWith("+xml")) {
    return "text";
  }
  return LEGACY_TEXTUAL_APPLICATION_MIME_TYPES.has(mimeType) ? "text" : "binary";
}
function bigEndianU64(bytes, offset) {
  let value = 0n;
  for (let i = 0; i < 8; i++) {
    value = value << 8n | BigInt(bytes[offset + i]);
  }
  return value;
}
function asBigInt(value) {
  if (typeof value === "bigint") {
    return value;
  }
  if (typeof value === "number" && Number.isInteger(value)) {
    return BigInt(value);
  }
  return null;
}
var LEGACY_FALLBACK = "legacy";
function decodeCbor(message, subasset, blockHeight) {
  let decoded;
  try {
    decoded = CBOR.decodeFirst(message, void 0, void 0, true);
  } catch {
    return LEGACY_FALLBACK;
  }
  if (!Array.isArray(decoded) || decoded.length !== (subasset ? 9 : 7)) {
    return LEGACY_FALLBACK;
  }
  const mimeType = decoded[subasset ? 7 : 5] || "text/plain";
  const rawDescription = decoded[subasset ? 8 : 6];
  let description = null;
  if (rawDescription !== null && rawDescription !== void 0) {
    if (!(rawDescription instanceof Uint8Array)) {
      return LEGACY_FALLBACK;
    }
    const kind = classifyMimeType(mimeType, blockHeight);
    if (kind === null) {
      return LEGACY_FALLBACK;
    }
    if (kind === "text") {
      description = pythonUtf8Decode(rawDescription);
      if (description === null) {
        return LEGACY_FALLBACK;
      }
    } else {
      description = bytesToHex(rawDescription);
    }
  }
  const assetId = asBigInt(decoded[0]);
  const quantity = asBigInt(decoded[1]);
  if (assetId === null || quantity === null) {
    return null;
  }
  return { assetId, quantity, description, subasset };
}
function decodeLegacyDescription(bytes) {
  const text = pythonUtf8Decode(bytes);
  if (text !== null) {
    return text;
  }
  if (bytes[0] === DESCRIPTION_MARK_BYTE && pythonUtf8Decode(bytes.subarray(1)) === DESCRIPTION_NULL_ACTION) {
    return null;
  }
  return "";
}
function decodeCounterpartyIssuance(message, messageTypeId, blockHeight) {
  const subasset = messageTypeId === 21 || messageTypeId === 23;
  if (!subasset && messageTypeId !== 20 && messageTypeId !== 22) {
    return null;
  }
  if (blockHeight === void 0 || blockHeight >= CP_TAPROOT_SUPPORT_BLOCK) {
    const cbor = decodeCbor(message, subasset, blockHeight);
    if (cbor !== LEGACY_FALLBACK) {
      return cbor;
    }
  }
  if (subasset) {
    if (message.length < 20) {
      return null;
    }
    const longnameLength = message[19];
    if (message.length - 20 - longnameLength < 0) {
      return null;
    }
    return {
      assetId: bigEndianU64(message, 0),
      quantity: bigEndianU64(message, 8),
      description: decodeLegacyDescription(message.subarray(20 + longnameLength)),
      subasset
    };
  }
  if (message.length >= 19) {
    return {
      assetId: bigEndianU64(message, 0),
      quantity: bigEndianU64(message, 8),
      description: decodeLegacyDescription(message.subarray(19)),
      subasset
    };
  }
  if (message.length === 17) {
    return { assetId: bigEndianU64(message, 0), quantity: bigEndianU64(message, 8), description: "", subasset };
  }
  return null;
}

// ../../up/ordpool-space_ordpool-parser/src/stamp/stamp-description.ts
var STAMP_BASE64_HEIGHTS = {
  STOP_BASE64_REPAIR: 784550,
  CP_P2WSH_FEAT_BLOCK_START: 833e3
};
function codePointLength(text) {
  return Array.from(text).length;
}
function parseBase64FromDescription(description) {
  if (description === null) {
    return { base64: null, mimeType: null };
  }
  const index = description.toLowerCase().indexOf("stamp:");
  if (index === -1) {
    return { base64: null, mimeType: null };
  }
  const search = pythonStrip(description.slice(index + 6));
  const semicolon = search.indexOf(";");
  if (semicolon !== -1) {
    const mimeType = search.slice(0, semicolon);
    const base64 = search.slice(semicolon + 1);
    return {
      mimeType: codePointLength(mimeType) <= 255 ? pythonStrip(mimeType) : "",
      base64: codePointLength(base64) > 1 ? pythonStrip(base64) : null
    };
  }
  return { mimeType: "", base64: codePointLength(search) > 1 ? pythonStrip(search) : null };
}
function isCanonicalBase64(base64) {
  return /^[A-Za-z0-9+/]+={0,2}$/.test(base64) && base64.length % 4 === 0;
}
var BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function lenientBase64Decode(base64) {
  const out = [];
  let quadPos = 0;
  let leftChar = 0;
  let pads = 0;
  for (let i = 0; i < base64.length; i++) {
    const code = base64.charCodeAt(i);
    if (code > 127) {
      return null;
    }
    if (code === 61) {
      pads++;
      if (quadPos >= 2 && quadPos + pads >= 4) {
        return Uint8Array.from(out);
      }
      continue;
    }
    const value = BASE64_ALPHABET.indexOf(base64[i]);
    if (value === -1) {
      continue;
    }
    pads = 0;
    if (quadPos === 0) {
      quadPos = 1;
      leftChar = value;
    } else if (quadPos === 1) {
      quadPos = 2;
      out.push((leftChar << 2 | value >> 4) & 255);
      leftChar = value & 15;
    } else if (quadPos === 2) {
      quadPos = 3;
      out.push((leftChar << 4 | value >> 2) & 255);
      leftChar = value & 3;
    } else {
      quadPos = 0;
      out.push((leftChar << 6 | value) & 255);
      leftChar = 0;
    }
  }
  return quadPos === 0 ? Uint8Array.from(out) : null;
}
function decodeStampBase64(base64, blockHeight) {
  if (base64 === null) {
    return null;
  }
  if (blockHeight === void 0 || blockHeight >= STAMP_BASE64_HEIGHTS.CP_P2WSH_FEAT_BLOCK_START) {
    if (!isCanonicalBase64(base64)) {
      return null;
    }
  }
  if (blockHeight !== void 0 && blockHeight <= STAMP_BASE64_HEIGHTS.STOP_BASE64_REPAIR) {
    const missing = base64.length % 4;
    return lenientBase64Decode(missing ? base64 + "=".repeat(4 - missing) : base64);
  }
  return lenientBase64Decode(base64);
}

// ../../up/ordpool-space_ordpool-parser/src/stamp/stamp-parser.service.ts
var SUPPORTED_SUB_PROTOCOLS = ["SRC-721", "SRC-20", "SRC-101"];
var SRC721_EXCLUDED_DESCRIPTION_MIME_TYPES = ["text/html", "image/svg+xml"];
var StampParserService = class _StampParserService {
  /**
   * Parses stamp data from a transaction.
   *
   * Returns the most specific type: ParsedStamp, ParsedSrc20, ParsedSrc721, or ParsedSrc101.
   */
  static parse(transaction, onError) {
    assertEsploraShape(transaction, "StampParserService.parse");
    try {
      const blockHeight = transaction.status?.block_height;
      const issuance = _StampParserService.counterpartyStampIssuance(transaction, blockHeight);
      if (issuance) {
        return _StampParserService.parseIssuance(transaction, issuance.decoded, issuance.description, blockHeight);
      }
      const olga = extractSrcOlgaData(transaction.vout, blockHeight);
      if (olga.present) {
        return olga.data ? _StampParserService.routeByProtocol(transaction.txid, new TextDecoder().decode(olga.data), blockHeight) : null;
      }
      if (!isActiveAt(blockHeight, STAMP_HEIGHTS.BTC_SRC20_GENESIS_BLOCK)) {
        return null;
      }
      const content = decryptStampMultisig(transaction);
      if (content) {
        return _StampParserService.routeByProtocol(transaction.txid, content, blockHeight);
      }
      return null;
    } catch (ex) {
      onError?.(ex);
      return null;
    }
  }
  /**
   * The Counterparty stamp issuance of a transaction: an issuance (asset or
   * subasset) whose decoded description, stripped, holds `stamp:` in any case
   * (fetch_utils.py `parse_issuance_from_transaction`, :1658-1726). The
   * description is decoded as counterparty-core does (counterparty-issuance.ts).
   * An issuance whose asset id has no name is invalid in Counterparty ("bad
   * asset name", issuance.py:839-840) and is no stamp issuance.
   */
  static counterpartyStampIssuance(transaction, blockHeight) {
    const counterparty = CounterpartyParserService.parse(transaction);
    if (!counterparty || counterparty.messageType !== "issuance" && counterparty.messageType !== "issuance_subasset") {
      return null;
    }
    const decoded = decodeCounterpartyIssuance(counterparty.getMessageData(), counterparty.messageTypeId, blockHeight);
    if (!decoded) {
      return null;
    }
    const cpid = counterpartyAssetName(decoded.assetId);
    if (cpid === null) {
      return null;
    }
    const description = pythonStrip(decoded.description ?? "");
    return description.toLowerCase().includes("stamp:") ? { decoded: { ...decoded, cpid }, description } : null;
  }
  /**
   * A Counterparty stamp issuance, from block 779,652 (`CP_STAMP_GENESIS_BLOCK`):
   * `determine_stamp_data_type` (models.py:629-636) takes the OLGA file from
   * block 833,000 when the issuance has P2WSH outputs, otherwise the base64
   * after `stamp:` in the description (`get_src_or_img_from_data`,
   * stamp.py:233-268, `decode_base64`, :148-214). A description whose base64
   * does not decode is still a stamp, without a file (`handle_unknown_type`,
   * :469-472).
   */
  static parseIssuance(transaction, issuance, description, blockHeight) {
    if (!isActiveAt(blockHeight, STAMP_HEIGHTS.CP_STAMP_GENESIS_BLOCK)) {
      return null;
    }
    const outputs = readCpIssuanceOutputs(transaction.vout);
    if (!outputs) {
      return null;
    }
    const { base64, mimeType } = parseBase64FromDescription(description);
    const olga = outputs.olga !== null && isActiveAt(blockHeight, STAMP_HEIGHTS.CP_P2WSH_FEAT_BLOCK_START);
    const context = {
      txid: transaction.txid,
      blockHeight,
      cpid: issuance.cpid,
      quantity: issuance.quantity,
      keyburn: outputs.keyburn,
      isOpReturn: olga ? false : outputs.isOpReturn,
      olga,
      descriptionMimeType: mimeType
    };
    const file = olga ? outputs.olga && outputs.olga.length > 0 ? outputs.olga : null : decodeStampBase64(base64, blockHeight);
    if (file === null) {
      return _StampParserService.createStamp(new Uint8Array(0), { mimeType: null, fileSuffix: null }, context, false);
    }
    return _StampParserService.parseIssuanceFile(file, context);
  }
  /**
   * Returns true if the transaction contains stamp data (OLGA or multisig).
   */
  static hasStamp(transaction) {
    return _StampParserService.parse(transaction) !== null;
  }
  /**
   * Routes the JSON of an SRC transaction (no Counterparty issuance) to its
   * protocol, with the per-protocol rules of models.py (b6366fd); both SRC
   * paths imply a key burn (the OLGA path sets it, transaction_utils.py:552):
   * - SRC-20 (`valid_src20`: `is_src20 and not cpid`);
   * - SRC-721 from block 792,370 (`valid_src721`);
   * - SRC-101 from block 870,652 (`valid_src101`, `is_src101`).
   */
  static routeByProtocol(txid, content, blockHeight) {
    let json;
    try {
      json = JSON.parse(content);
    } catch {
      return null;
    }
    if (!json || typeof json !== "object" || Array.isArray(json)) {
      return null;
    }
    const obj = json;
    const rawP = obj.p ?? obj.P;
    const protocol = typeof rawP === "string" ? rawP.toLowerCase() : "";
    if (protocol === "src-20") {
      return _StampParserService.createProtocolArtifact("Src20" /* Src20 */, txid, content);
    }
    if (protocol === "src-721" && isActiveAt(blockHeight, STAMP_HEIGHTS.CP_SRC721_GENESIS_BLOCK)) {
      return _StampParserService.createProtocolArtifact("Src721" /* Src721 */, txid, content);
    }
    if (protocol === "src-101" && isActiveAt(blockHeight, STAMP_HEIGHTS.BTC_SRC101_GENESIS_BLOCK)) {
      return _StampParserService.createSrc101(txid, content, blockHeight);
    }
    return null;
  }
  /**
   * Reads the file of a Counterparty stamp issuance as
   * StampData.check_decoded_data_fetch_ident_mime does (models.py:441-499):
   * - valid UTF-8 that is a JSON object or array once stripped
   *   (`is_valid_json_object_or_array`) is read as JSON
   *   (`decode_and_reformat_src_string`, :330-349): an SRC protocol in `p`
   *   sets the ident (`routeIssuanceJson`), any other JSON object is a stamp
   *   with an unknown ident;
   * - everything else is a file stamp typed by `update_file_suffix_and_mime_type`.
   *
   * The JSON branch raises in stampchain for content `json.loads` rejects
   * unstripped (a ValueError, which stamp.py:48 turns into "no stamp"), for a
   * JSON array (`.items()` on a list) and for a `p` that is truthy but not a
   * string (`.upper()`); each of these is no stamp here.
   */
  static parseIssuanceFile(file, context) {
    const text = pythonUtf8Decode(file);
    if (text !== null && _StampParserService.isValidJsonObjectOrArray(text)) {
      const loaded = pythonJsonLoads(text);
      if (!loaded.ok || Array.isArray(loaded.value) || typeof loaded.value !== "object" || loaded.value === null) {
        return null;
      }
      let protocol = void 0;
      for (const [key, value] of Object.entries(loaded.value)) {
        if (key.toLowerCase() === "p") {
          protocol = value;
        }
      }
      if (protocol && typeof protocol !== "string") {
        return null;
      }
      if (typeof protocol === "string" && protocol && SUPPORTED_SUB_PROTOCOLS.includes(protocol.toUpperCase())) {
        return _StampParserService.routeIssuanceJson(protocol.toUpperCase(), file, context);
      }
      return _StampParserService.createStamp(file, { mimeType: "application/json", fileSuffix: "json" }, context, false);
    }
    return _StampParserService.createStamp(file, detectStampFileType(file, context.blockHeight), context, true);
  }
  /**
   * SRC JSON inside a Counterparty stamp issuance, by the rules of
   * `validate_and_process_stamp_data` (models.py:638-659):
   * - SRC-20 (`valid_cp_src20`, :538-545): key burn, an `A` asset, below block
   *   796,000 and quantity 0; the SRC-20 operation counts.
   * - SRC-721 (`valid_src721`, :555-566; `process_src721`, :694-713): from
   *   block 792,370, the description's MIME type is not HTML or SVG, key burn
   *   or OLGA, quantity at most 1. The stamp then gets suffix `svg` and is
   *   classified; only a regular stamp is a valid SRC-721.
   *
   * Otherwise, SRC-101 included, the JSON is a stamp with a known ident and
   * suffix `json`, which is cursed. stampchain also runs an SRC-101 issuance
   * with a key burn from block 870,652 as an SRC-101 operation
   * (`valid_cp_src101`, :547-548, :568-572); no mainnet transaction of that
   * shape exists, so it is not reported as SRC-101 here.
   */
  static routeIssuanceJson(ident, file, context) {
    const content = new TextDecoder().decode(file);
    const { txid, blockHeight, cpid, quantity, keyburn } = context;
    if (ident === "SRC-20" && keyburn && cpid.startsWith("A") && blockHeight !== void 0 && blockHeight < STAMP_HEIGHTS.CP_SRC20_END_BLOCK && quantity === 0n) {
      return _StampParserService.createProtocolArtifact("Src20" /* Src20 */, txid, content);
    }
    if (ident === "SRC-721" && isActiveAt(blockHeight, STAMP_HEIGHTS.CP_SRC721_GENESIS_BLOCK) && !SRC721_EXCLUDED_DESCRIPTION_MIME_TYPES.includes(context.descriptionMimeType ?? "") && (keyburn || context.olga) && quantity <= 1n) {
      const svgType = { mimeType: "application/json", fileSuffix: "svg" };
      const classification = classifyStamp(cpid, true, svgType.fileSuffix, context.isOpReturn);
      return classification === "stamp" ? _StampParserService.createProtocolArtifact("Src721" /* Src721 */, txid, content) : _StampParserService.createStamp(file, svgType, context, true);
    }
    return _StampParserService.createStamp(file, { mimeType: "application/json", fileSuffix: "json" }, context, true);
  }
  /**
   * `is_valid_json_object_or_array` (models.py:142-150): stripped of Python
   * whitespace, `{...}` or `[...]` that Python's `json.loads` accepts.
   */
  static isValidJsonObjectOrArray(text) {
    const stripped = pythonStrip(text);
    const object = stripped.startsWith("{") && stripped.endsWith("}");
    const array = stripped.startsWith("[") && stripped.endsWith("]");
    return (object || array) && pythonJsonLoads(stripped).ok;
  }
  /**
   * Factory for SRC-20/SRC-721 artifacts (both share the same shape).
   */
  static createProtocolArtifact(type, txid, content) {
    return {
      type,
      uniqueId: `${type}-${txid}`,
      transactionId: txid,
      getContent: () => content
    };
  }
  static createSrc101(txid, content, blockHeight) {
    return {
      type: "Src101" /* Src101 */,
      uniqueId: `${"Src101" /* Src101 */}-${txid}`,
      transactionId: txid,
      getContent: () => content,
      blockHeight
    };
  }
  /**
   * A stamp artifact. `identKnown` is stampchain's `ident != "UNKNOWN"`: true
   * for a file and for SRC JSON, false for any other JSON object and for a
   * stamp without a file.
   */
  static createStamp(fileData, fileType, context, identKnown) {
    const contentType = fileType.mimeType ?? "application/octet-stream";
    const classification = classifyStamp(context.cpid, identKnown, fileType.fileSuffix, context.isOpReturn);
    return {
      type: "Stamp" /* Stamp */,
      uniqueId: `${"Stamp" /* Stamp */}-${context.txid}`,
      transactionId: context.txid,
      contentType,
      fileSuffix: fileType.fileSuffix,
      cpid: context.cpid,
      classification,
      getDataRaw: () => fileData,
      getContent: () => new TextDecoder().decode(fileData),
      getDataUri: () => bytesToDataUri(fileData, contentType)
    };
  }
};

// ../../up/ordpool-space_ordpool-parser/src/digital-artifacts-parser.service.ts
var DigitalArtifactsParserService = class {
  /**
   * Parses a transaction and extracts all supported digital artifacts.
   *
   * @param transaction - The transaction to parse.
   * @param onError - Optional callback for parser errors. By default, errors are silently suppressed.
   * @returns The parsed digital artifacts or an empty array
   */
  static parse(transaction, onError) {
    assertEsploraShape(transaction, "DigitalArtifactsParserService.parse");
    const artifacts = [];
    const blockHeight = transaction.status?.block_height;
    const parsedCat = Cat21ParserService.parse(transaction, onError);
    const parsedRune = RuneParserService.parse(transaction, onError);
    const parsedInscriptions = InscriptionParserService.parse(transaction, onError);
    const parsedAtomical = AtomicalParserService.parse(transaction, onError);
    const parsedLabitbu = LabitbuParserService.parse(transaction, onError, blockHeight);
    const parsedCounterparty = CounterpartyParserService.parse(transaction, onError);
    const parsedSrc20 = Src20ParserService.parse(transaction, onError);
    if (parsedCat) {
      artifacts.unshift(parsedCat);
    }
    if (parsedRune) {
      artifacts.push(parsedRune);
    }
    for (const inscription of parsedInscriptions) {
      artifacts.push(inscription);
    }
    if (parsedAtomical) {
      artifacts.push(parsedAtomical);
    }
    if (parsedLabitbu) {
      artifacts.push(parsedLabitbu);
    }
    if (parsedCounterparty) {
      artifacts.push(parsedCounterparty);
    }
    const parsedStamp = StampParserService.parse(transaction, onError);
    if (parsedStamp) {
      artifacts.push(parsedStamp);
    } else if (parsedSrc20) {
      artifacts.push(parsedSrc20);
    }
    return artifacts;
  }
};

// ../../up/ordpool-space_ordpool-parser/src/types/ordpool-transaction-flags.ts
var OrdpoolTransactionFlags = {
  // Type flags (bits 48–54): always set when an artifact of that type is detected.
  ordpool_atomical: 1n << 48n,
  ordpool_cat21: 1n << 49n,
  ordpool_inscription: 1n << 50n,
  ordpool_rune: 1n << 51n,
  ordpool_brc20: 1n << 52n,
  ordpool_src20: 1n << 53n,
  ordpool_labitbu: 1n << 54n,
  // Stamps-family + counterparty type flags (bits 55–58): treated as type flags
  // because the filter UX wants one chip per protocol family.
  ordpool_counterparty: 1n << 55n,
  ordpool_stamp: 1n << 56n,
  ordpool_src721: 1n << 57n,
  ordpool_src101: 1n << 58n,
  // Inscription sub-ops (bits 59–62). The content-type buckets coexist with
  // ordpool_inscription_mint -- a mint of an image sets both _mint and _image.
  ordpool_inscription_mint: 1n << 59n,
  ordpool_inscription_image: 1n << 60n,
  ordpool_inscription_text: 1n << 61n,
  ordpool_inscription_json: 1n << 62n,
  // Atomical sub-ops (bits 63–64).
  ordpool_atomical_mint: 1n << 63n,
  ordpool_atomical_update: 1n << 64n,
  // CAT-21 sub-op (bit 65). Always set together with ordpool_cat21 (every CAT-21
  // tx is a mint by protocol definition). Kept distinct so per-block stats can
  // count cat mints without the frontend having to know that detail.
  ordpool_cat21_mint: 1n << 65n,
  // Rune sub-ops (bits 66–68).
  ordpool_rune_etch: 1n << 66n,
  ordpool_rune_mint: 1n << 67n,
  ordpool_rune_cenotaph: 1n << 68n,
  // BRC-20 sub-ops (bits 69–71). Set only when the inscription's JSON content
  // parses cleanly as BRC-20 with no flaws.
  ordpool_brc20_deploy: 1n << 69n,
  ordpool_brc20_mint: 1n << 70n,
  ordpool_brc20_transfer: 1n << 71n,
  // SRC-20 sub-ops (bits 72–74). Set only when the stamp content parses
  // cleanly as SRC-20 with no flaws.
  ordpool_src20_deploy: 1n << 72n,
  ordpool_src20_mint: 1n << 73n,
  ordpool_src20_transfer: 1n << 74n,
  // Stamp content-type buckets (bits 75–77). Set on the same content-type rules
  // as the inscription buckets, but driven by ParsedStamp.contentType (always
  // populated for OLGA stamps and Counterparty-encoded stamps).
  ordpool_stamp_image: 1n << 75n,
  ordpool_stamp_text: 1n << 76n,
  ordpool_stamp_json: 1n << 77n,
  // Atomical content-type buckets (bits 78–80). An atomical can carry multiple
  // files in its CBOR payload, so a single tx can set more than one bucket flag
  // (e.g. an NFT with both an image asset and a JSON metadata file).
  ordpool_atomical_image: 1n << 78n,
  ordpool_atomical_text: 1n << 79n,
  ordpool_atomical_json: 1n << 80n,
  // OpenTimestamps calendar commit (bit 81). NOT set by the parser -- OTS
  // commits have no on-chain magic prefix, so identification requires
  // knowing the calendar txid set (kept in MariaDB satellite table
  // ordpool_stats_ots, populated by the backend's OTS poller). The
  // backend's pre-enrichment ORs this bit after parser flags are set.
  // See doc comment above for the architectural rationale.
  ordpool_ots: 1n << 81n,
  // Alkanes (bit 82). Sub-protocol of Runes -- lives inside a Runestone's
  // PROTOCOL tag (16383) as a Protostone with protocol_tag = 1. Genesis
  // block 880000. We don't break it down by op (deploy / call / transfer)
  // yet; this is the visibility flag only.
  ordpool_alkanes: 1n << 82n
};

// ../../up/ordpool-space_ordpool-parser/src/types/ordpool-stats.ts
function getEmptyInscriptionSizeAggregate() {
  return {
    totalEnvelopeSize: 0,
    totalContentSize: 0,
    largestEnvelopeSize: 0,
    largestContentSize: 0,
    largestEnvelopeInscriptionId: null,
    largestContentInscriptionId: null,
    averageEnvelopeSize: 0,
    averageContentSize: 0
  };
}
function getEmptyStats() {
  return {
    amounts: {
      atomical: 0,
      atomicalMint: 0,
      atomicalUpdate: 0,
      cat21: 0,
      cat21Mint: 0,
      inscription: 0,
      inscriptionMint: 0,
      inscriptionImage: 0,
      inscriptionText: 0,
      inscriptionJson: 0,
      rune: 0,
      runeEtch: 0,
      runeMint: 0,
      runeCenotaph: 0,
      brc20: 0,
      brc20Deploy: 0,
      brc20Mint: 0,
      brc20Transfer: 0,
      src20: 0,
      src20Deploy: 0,
      src20Mint: 0,
      src20Transfer: 0,
      counterparty: 0,
      stamp: 0,
      stampImage: 0,
      stampText: 0,
      stampJson: 0,
      src721: 0,
      src101: 0,
      atomicalImage: 0,
      atomicalText: 0,
      atomicalJson: 0,
      alkanes: 0
    },
    fees: {
      runeMints: 0,
      nonUncommonRuneMints: 0,
      brc20Mints: 0,
      src20Mints: 0,
      cat21Mints: 0,
      atomicals: 0,
      inscriptionMints: 0,
      inscriptionImageMints: 0,
      inscriptionTextMints: 0,
      inscriptionJsonMints: 0
    },
    inscriptions: {
      ...getEmptyInscriptionSizeAggregate(),
      image: getEmptyInscriptionSizeAggregate(),
      text: getEmptyInscriptionSizeAggregate(),
      json: getEmptyInscriptionSizeAggregate(),
      brotliCount: 0,
      gzipCount: 0,
      compressedEnvelopeBytes: 0
    },
    runes: {
      mostActiveMint: null,
      mostActiveNonUncommonMint: null,
      runeMintActivity: [],
      runeEtchAttempts: [],
      uniqueMintsCount: 0,
      uniqueMintsCountNonUncommon: 0,
      topMintCount: 0,
      topMintCountNonUncommon: 0
    },
    brc20: {
      mostActiveMint: null,
      brc20MintActivity: [],
      brc20DeployAttempts: []
    },
    src20: {
      mostActiveMint: null,
      src20MintActivity: [],
      src20DeployAttempts: []
    },
    cat21: {
      cat21MintActivity: [],
      minimalCat21MintActivity: void 0,
      genesisCount: 0,
      avgFeeRate: null,
      minFeeRate: null,
      maxFeeRate: null
    },
    atomicals: {
      atomicalOps: []
    },
    counterparty: {
      counterpartyMessages: []
    },
    version: 0
  };
}
function getArtifactTypeMap() {
  return /* @__PURE__ */ new Map([
    [OrdpoolTransactionFlags.ordpool_atomical, "atomical"],
    [OrdpoolTransactionFlags.ordpool_atomical_mint, "atomicalMint"],
    [OrdpoolTransactionFlags.ordpool_atomical_update, "atomicalUpdate"],
    [OrdpoolTransactionFlags.ordpool_cat21, "cat21"],
    [OrdpoolTransactionFlags.ordpool_cat21_mint, "cat21Mint"],
    [OrdpoolTransactionFlags.ordpool_inscription, "inscription"],
    [OrdpoolTransactionFlags.ordpool_inscription_mint, "inscriptionMint"],
    [OrdpoolTransactionFlags.ordpool_inscription_image, "inscriptionImage"],
    [OrdpoolTransactionFlags.ordpool_inscription_text, "inscriptionText"],
    [OrdpoolTransactionFlags.ordpool_inscription_json, "inscriptionJson"],
    [OrdpoolTransactionFlags.ordpool_rune, "rune"],
    [OrdpoolTransactionFlags.ordpool_rune_etch, "runeEtch"],
    [OrdpoolTransactionFlags.ordpool_rune_mint, "runeMint"],
    [OrdpoolTransactionFlags.ordpool_rune_cenotaph, "runeCenotaph"],
    [OrdpoolTransactionFlags.ordpool_brc20, "brc20"],
    [OrdpoolTransactionFlags.ordpool_brc20_deploy, "brc20Deploy"],
    [OrdpoolTransactionFlags.ordpool_brc20_mint, "brc20Mint"],
    [OrdpoolTransactionFlags.ordpool_brc20_transfer, "brc20Transfer"],
    [OrdpoolTransactionFlags.ordpool_src20, "src20"],
    [OrdpoolTransactionFlags.ordpool_src20_deploy, "src20Deploy"],
    [OrdpoolTransactionFlags.ordpool_src20_mint, "src20Mint"],
    [OrdpoolTransactionFlags.ordpool_src20_transfer, "src20Transfer"],
    // ordpool_labitbu intentionally omitted: the flag still fires for
    // historical blocks (908,072–908,196) but block-level stats are not
    // recorded any more — Labitbu is a one-time event with a finite
    // mint window. See `labitbu-parser.service.helper.ts` for the height
    // gate on the parser side.
    [OrdpoolTransactionFlags.ordpool_counterparty, "counterparty"],
    [OrdpoolTransactionFlags.ordpool_stamp, "stamp"],
    [OrdpoolTransactionFlags.ordpool_stamp_image, "stampImage"],
    [OrdpoolTransactionFlags.ordpool_stamp_text, "stampText"],
    [OrdpoolTransactionFlags.ordpool_stamp_json, "stampJson"],
    [OrdpoolTransactionFlags.ordpool_src721, "src721"],
    [OrdpoolTransactionFlags.ordpool_src101, "src101"],
    [OrdpoolTransactionFlags.ordpool_atomical_image, "atomicalImage"],
    [OrdpoolTransactionFlags.ordpool_atomical_text, "atomicalText"],
    [OrdpoolTransactionFlags.ordpool_atomical_json, "atomicalJson"],
    [OrdpoolTransactionFlags.ordpool_alkanes, "alkanes"]
  ]);
}

// ../../up/ordpool-space_ordpool-parser/src/types/parsed-protocol.ts
function parseProtocolJson(content, protocolId, allowedOps, caseInsensitive = false) {
  if (typeof content !== "string" || !content) {
    return null;
  }
  try {
    const trimmed = content.trim();
    if (!trimmed.startsWith("{") || !trimmed.endsWith("}")) {
      return null;
    }
    const parsed = JSON.parse(trimmed);
    if (caseInsensitive) {
      if (typeof parsed?.p !== "string" || parsed.p.toLowerCase() !== protocolId) {
        return null;
      }
      const op = typeof parsed.op === "string" ? parsed.op.toLowerCase() : void 0;
      return op !== void 0 && allowedOps.includes(op) ? { ...parsed, op } : null;
    }
    if (parsed?.p !== protocolId) {
      return null;
    }
    if (allowedOps.includes(parsed.op)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

// ../../up/ordpool-space_ordpool-parser/src/types/parsed-brc20.ts
var BRC20_OPS = ["deploy", "mint", "transfer"];
var BRC20_FIRST_HEIGHT = 779832;
var BRC20_SELF_MINT_HEIGHT = 837090;
var BRC20_PROG_PHASE_ONE_HEIGHT = 912690;
var MAX_DECIMALS = 18;
var MAX_AMOUNT = ((1n << 64n) - 1n) * 10n ** 18n;
var MAX_INTEGER_DIGITS = 20;
var NUL_ESCAPE = "\\u0000";
function parseBrc20Content(content) {
  return parseProtocolJson(content, "brc-20", BRC20_OPS);
}
function isBrc20ContentType(contentType) {
  if (contentType === void 0) {
    return false;
  }
  return contentType === "text/plain" || contentType.startsWith("text/plain;") || contentType === "application/json" || contentType.startsWith("application/json;");
}
function parseBrc20Inscription(contentType, rawBody, blockHeight) {
  if (blockHeight !== void 0 && blockHeight < BRC20_FIRST_HEIGHT) {
    return null;
  }
  if (!isBrc20ContentType(contentType)) {
    return null;
  }
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(rawBody);
  } catch {
    return null;
  }
  if (text.includes(NUL_ESCAPE)) {
    return null;
  }
  return parseBrc20Content(text);
}
function utf8Length(value) {
  return new TextEncoder().encode(value).length;
}
function isAlphanumericalOrDash(value) {
  return /^[a-z0-9-]+$/.test(value);
}
function isValidBrc20Amount(value, decimals, allowZero) {
  if (typeof value !== "string" || !/^[0-9]+(\.[0-9]+)?$/.test(value)) {
    return false;
  }
  const [integerPart, fractionPart = ""] = value.split(".");
  if (fractionPart.length > MAX_DECIMALS || fractionPart.length > decimals) {
    return false;
  }
  if (integerPart.replace(/^0+/, "").length > MAX_INTEGER_DIGITS) {
    return false;
  }
  const baseUnits = BigInt(integerPart + fractionPart.padEnd(MAX_DECIMALS, "0"));
  if (baseUnits > MAX_AMOUNT) {
    return false;
  }
  return allowZero || baseUnits !== 0n;
}
function getBrc20Flaws(parsed, blockHeight) {
  const flaws = [];
  const reached = (height) => blockHeight === void 0 || blockHeight >= height;
  let tickLength = 0;
  if (typeof parsed.tick !== "string") {
    flaws.push("missing_ticker");
  } else if (parsed.tick.includes("\0")) {
    flaws.push("invalid_ticker");
  } else {
    tickLength = utf8Length(parsed.tick);
    const sixByteAllowed = tickLength === 6 && isAlphanumericalOrDash(parsed.tick.toLowerCase()) && reached(BRC20_PROG_PHASE_ONE_HEIGHT);
    if (tickLength !== 4 && tickLength !== 5 && !sixByteAllowed) {
      flaws.push("invalid_ticker_length");
    }
  }
  if (parsed.op === "deploy") {
    const deploy = parsed;
    let decimals = MAX_DECIMALS;
    if (typeof deploy.dec === "string") {
      if (!/^[0-9]+$/.test(deploy.dec) || Number(deploy.dec) > MAX_DECIMALS) {
        flaws.push("invalid_decimals");
      } else {
        decimals = Number(deploy.dec);
      }
    }
    if (typeof deploy.max !== "string") {
      flaws.push("missing_max_supply");
    } else if (!isValidBrc20Amount(deploy.max, decimals, true)) {
      flaws.push("invalid_max_supply");
    }
    if ("lim" in deploy && !isValidBrc20Amount(deploy.lim, decimals, false)) {
      flaws.push("invalid_limit");
    }
    if (tickLength === 5) {
      const selfMint = deploy.self_mint;
      if (!reached(BRC20_SELF_MINT_HEIGHT) || selfMint !== "true") {
        flaws.push("self_mint_required");
      }
    }
  }
  if (parsed.op === "mint" || parsed.op === "transfer") {
    const mintOrTransfer = parsed;
    if (typeof mintOrTransfer.amt !== "string") {
      flaws.push("missing_amount");
    } else if (!isValidBrc20Amount(mintOrTransfer.amt, MAX_DECIMALS, false)) {
      flaws.push("invalid_amount");
    }
  }
  return flaws;
}

// ../../up/ordpool-space_ordpool-parser/src/types/src20-tick-charset.ts
var SUPPORTED_CHARS = ".!#$%&()*0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ^_abcdefghijklmnopqrstuvwxyz~";
var SUPPORTED_UNICODE_CODE_POINTS = [
  126980,
  127183,
  127344,
  127345,
  127358,
  127359,
  127374,
  127377,
  127378,
  127379,
  127380,
  127381,
  127382,
  127383,
  127384,
  127385,
  127386,
  127489,
  127490,
  127514,
  127535,
  127538,
  127539,
  127540,
  127541,
  127542,
  127543,
  127544,
  127545,
  127546,
  127568,
  127569,
  127744,
  127745,
  127746,
  127747,
  127748,
  127749,
  127750,
  127751,
  127752,
  127753,
  127754,
  127755,
  127756,
  127757,
  127758,
  127759,
  127760,
  127761,
  127762,
  127763,
  127764,
  127765,
  127766,
  127767,
  127768,
  127769,
  127770,
  127771,
  127772,
  127773,
  127774,
  127775,
  127776,
  127777,
  127780,
  127781,
  128578,
  127782,
  127783,
  127784,
  127785,
  127786,
  127787,
  127788,
  127789,
  127790,
  127791,
  127792,
  127793,
  127794,
  127795,
  127796,
  127797,
  127798,
  127799,
  127800,
  127801,
  127802,
  127803,
  127804,
  127805,
  127806,
  127807,
  127808,
  127809,
  127810,
  127811,
  127812,
  127813,
  127814,
  127815,
  127816,
  127817,
  127818,
  127819,
  127820,
  127821,
  127822,
  127823,
  127824,
  127825,
  127826,
  127827,
  127828,
  127829,
  127830,
  127831,
  127832,
  127833,
  127834,
  127835,
  127836,
  127837,
  127838,
  127839,
  127840,
  127841,
  127842,
  127843,
  127844,
  127845,
  127846,
  127847,
  127848,
  127849,
  127850,
  127851,
  127852,
  127853,
  127854,
  127855,
  127856,
  127857,
  127858,
  127859,
  127860,
  127861,
  127862,
  127863,
  127864,
  127865,
  127866,
  127867,
  127868,
  127869,
  127870,
  127871,
  127872,
  127873,
  127874,
  127875,
  127876,
  127877,
  127878,
  127879,
  127880,
  127881,
  127882,
  127883,
  127884,
  127885,
  127886,
  127887,
  127888,
  127889,
  127890,
  127891,
  127894,
  127895,
  127897,
  127898,
  127899,
  127902,
  127903,
  127904,
  127905,
  127906,
  127907,
  127908,
  127909,
  127910,
  127911,
  127912,
  127913,
  127914,
  127915,
  127916,
  127917,
  127918,
  127919,
  127920,
  127921,
  127922,
  127923,
  127924,
  127925,
  127926,
  127927,
  127928,
  127929,
  127930,
  127931,
  127932,
  127933,
  127934,
  127935,
  127936,
  127937,
  127938,
  127939,
  127940,
  127941,
  127942,
  127943,
  127944,
  127945,
  127946,
  127947,
  127948,
  127949,
  127950,
  127951,
  127952,
  127953,
  127954,
  127955,
  127956,
  127957,
  127958,
  127959,
  127960,
  127961,
  127962,
  127963,
  127964,
  127965,
  127966,
  127967,
  127968,
  127969,
  127970,
  127971,
  127972,
  127973,
  127974,
  127975,
  127976,
  127977,
  127978,
  127979,
  127980,
  127981,
  127982,
  127983,
  127984,
  127987,
  127988,
  127989,
  127991,
  127992,
  127993,
  127994,
  128e3,
  128001,
  128002,
  128003,
  128004,
  128005,
  128006,
  128007,
  128008,
  128009,
  128010,
  128011,
  128012,
  128013,
  128014,
  128015,
  128016,
  128017,
  128018,
  128019,
  128020,
  128021,
  128022,
  128023,
  128024,
  128025,
  128026,
  128027,
  128028,
  128029,
  128030,
  128031,
  128032,
  128033,
  128034,
  128035,
  128036,
  128037,
  128038,
  128039,
  128040,
  128041,
  128042,
  128043,
  128044,
  128045,
  128046,
  128047,
  128048,
  128049,
  128050,
  128051,
  128052,
  128053,
  128054,
  128055,
  128056,
  128057,
  128058,
  128059,
  128060,
  128061,
  128062,
  128063,
  128064,
  128065,
  128066,
  128067,
  128068,
  128069,
  128070,
  128071,
  128072,
  128073,
  128074,
  128075,
  128076,
  128077,
  128078,
  128079,
  128080,
  128081,
  128082,
  128083,
  128084,
  128085,
  128086,
  128087,
  128088,
  128089,
  128090,
  128091,
  128092,
  128093,
  128094,
  128095,
  128096,
  128097,
  128098,
  128099,
  128100,
  128101,
  128102,
  128103,
  128104,
  128105,
  128106,
  128107,
  128108,
  128109,
  128110,
  128111,
  128112,
  128113,
  128114,
  128115,
  128116,
  128117,
  128118,
  128119,
  128120,
  128121,
  128122,
  128123,
  128124,
  128125,
  128126,
  128127,
  128128,
  128129,
  128130,
  128131,
  128132,
  128133,
  128134,
  128135,
  128136,
  128137,
  128138,
  128139,
  128140,
  128141,
  128142,
  128143,
  128144,
  128145,
  128146,
  128147,
  128148,
  128149,
  128150,
  128151,
  128152,
  128153,
  128154,
  128155,
  128156,
  128157,
  128158,
  128159,
  128160,
  128161,
  128162,
  128163,
  128164,
  128165,
  128166,
  128167,
  128168,
  128169,
  128170,
  128171,
  128172,
  128173,
  128174,
  128175,
  128176,
  128177,
  128178,
  128179,
  128180,
  128181,
  128182,
  128183,
  128184,
  128185,
  128186,
  128187,
  128188,
  128189,
  128190,
  128191,
  128192,
  128193,
  128194,
  128195,
  128196,
  128197,
  128198,
  128199,
  128200,
  128201,
  128202,
  128203,
  128204,
  128205,
  128206,
  128207,
  128208,
  128209,
  128210,
  128211,
  128212,
  128213,
  128214,
  128215,
  128216,
  128217,
  128218,
  128219,
  128220,
  128221,
  128222,
  128223,
  128224,
  128225,
  128226,
  128227,
  128228,
  128229,
  128230,
  128231,
  128232,
  128233,
  128234,
  128235,
  128236,
  128237,
  128238,
  128239,
  128240,
  128241,
  128242,
  128243,
  128244,
  128245,
  128246,
  128247,
  128248,
  128249,
  128250,
  128251,
  128252,
  128253,
  128255,
  128256,
  128257,
  128258,
  128259,
  128260,
  128261,
  128262,
  128263,
  128264,
  128265,
  128266,
  128267,
  128268,
  128269,
  128270,
  128271,
  128272,
  128273,
  128274,
  128275,
  128276,
  128277,
  128278,
  128279,
  128280,
  128281,
  128282,
  128283,
  128284,
  128285,
  128286,
  128287,
  128288,
  128289,
  128290,
  128291,
  128292,
  128293,
  128294,
  128295,
  128296,
  128297,
  128298,
  128299,
  128300,
  128301,
  128302,
  128303,
  128304,
  128305,
  128306,
  128307,
  128308,
  128309,
  128310,
  128311,
  128312,
  128313,
  128314,
  128315,
  128316,
  128317,
  128329,
  128330,
  128331,
  128332,
  128333,
  128334,
  128336,
  128337,
  128338,
  128339,
  128340,
  128341,
  128342,
  128343,
  128344,
  128345,
  128346,
  128347,
  128348,
  128349,
  128350,
  128351,
  128352,
  128353,
  128354,
  128355,
  128356,
  128357,
  128358,
  128359,
  128367,
  128368,
  128371,
  128372,
  128373,
  128374,
  128375,
  128376,
  128377,
  128378,
  128391,
  128394,
  128395,
  128396,
  128397,
  128400,
  128405,
  128406,
  128420,
  128421,
  128424,
  128433,
  128434,
  128444,
  128450,
  128451,
  128452,
  128465,
  128466,
  128467,
  128476,
  128477,
  128478,
  128481,
  128483,
  128488,
  128495,
  128499,
  128506,
  128507,
  128508,
  128509,
  128510,
  128511,
  128512,
  128513,
  128514,
  128515,
  128516,
  128517,
  128518,
  128519,
  128520,
  128521,
  128522,
  128523,
  128524,
  128525,
  128526,
  128527,
  128528,
  128529,
  128530,
  128531,
  128532,
  128533,
  128534,
  128535,
  128536,
  128537,
  128538,
  128539,
  128540,
  128541,
  128542,
  128543,
  128544,
  128545,
  128546,
  128547,
  128548,
  128549,
  128550,
  128551,
  128552,
  128553,
  128554,
  128555,
  128556,
  128557,
  128558,
  128559,
  128560,
  128561,
  128562,
  128563,
  128564,
  128565,
  128566,
  128567,
  128568,
  128569,
  128570,
  128571,
  128572,
  128573,
  128574,
  128575,
  128576,
  128577,
  128578,
  128579,
  128580,
  128581,
  128582,
  128583,
  128584,
  128585,
  128586,
  128587,
  128588,
  128589,
  128590,
  128591,
  128640,
  128641,
  128642,
  128643,
  128644,
  128645,
  128646,
  128647,
  128648,
  128649,
  128650,
  128651,
  128652,
  128653,
  128654,
  128655,
  128656,
  128657,
  128658,
  128659,
  128660,
  128661,
  128662,
  128663,
  128664,
  128665,
  128666,
  128667,
  128668,
  128669,
  128670,
  128671,
  128672,
  128673,
  128674,
  128675,
  128676,
  128677,
  128678,
  128679,
  128680,
  128681,
  128682,
  128683,
  128684,
  128685,
  128686,
  128687,
  128688,
  128689,
  128690,
  128691,
  128692,
  128693,
  128694,
  128695,
  128696,
  128697,
  128698,
  128699,
  128700,
  128701,
  128702,
  128703,
  128704,
  128705,
  128706,
  128707,
  128708,
  128709,
  128715,
  128716,
  128717,
  128718,
  128719,
  128720,
  128721,
  128722,
  128725,
  128726,
  128727,
  128736,
  128737,
  128738,
  128739,
  128740,
  128741,
  128745,
  128747,
  128748,
  128752,
  128755,
  128756,
  128757,
  128758,
  128759,
  128760,
  128761,
  128762,
  128763,
  128764,
  128992,
  128993,
  128994,
  128995,
  128996,
  128997,
  128998,
  128999,
  129e3,
  129001,
  129002,
  129003,
  129292,
  129293,
  129294,
  129295,
  129296,
  129297,
  129298,
  129299,
  129300,
  129301,
  129302,
  129303,
  129304,
  129305,
  129306,
  129307,
  129308,
  129309,
  129310,
  129311,
  129312,
  129313,
  129314,
  129315,
  129316,
  129317,
  129318,
  129319,
  129320,
  129321,
  129322,
  129323,
  129324,
  129325,
  129326,
  129327,
  129328,
  129329,
  129330,
  129331,
  129332,
  129333,
  129334,
  129335,
  129336,
  129337,
  129338,
  129340,
  129341,
  129342,
  129343,
  129344,
  129345,
  129346,
  129347,
  129348,
  129349,
  129351,
  129352,
  129353,
  129354,
  129355,
  129356,
  129357,
  129358,
  129359,
  129360,
  129361,
  129362,
  129363,
  129364,
  129365,
  129366,
  129367,
  129368,
  129369,
  129370,
  129371,
  129372,
  129373,
  129374,
  129375,
  129376,
  129377,
  129378,
  129379,
  129380,
  129381,
  129382,
  129383,
  129384,
  129385,
  129386,
  129387,
  129388,
  129389,
  129390,
  129391,
  129392,
  129393,
  129394,
  129395,
  129396,
  129397,
  129398,
  129399,
  129400,
  129402,
  129403,
  129404,
  129405,
  129406,
  129407,
  129408,
  129409,
  129410,
  129411,
  129412,
  129413,
  129414,
  129415,
  129416,
  129417,
  129418,
  129419,
  129420,
  129421,
  129422,
  129423,
  129424,
  129425,
  129426,
  129427,
  129428,
  129429,
  129430,
  129431,
  129432,
  129433,
  129434,
  129435,
  129436,
  129437,
  129438,
  129439,
  129440,
  129441,
  129442,
  129443,
  129444,
  129445,
  129446,
  129447,
  129448,
  129449,
  129450,
  129451,
  129452,
  129453,
  129454,
  129455,
  129456,
  129457,
  129458,
  129459,
  129460,
  129461,
  129462,
  129463,
  129464,
  129465,
  129466,
  129467,
  129468,
  129469,
  129470,
  129471,
  129472,
  129473,
  129474,
  129475,
  129476,
  129477,
  129478,
  129479,
  129480,
  129481,
  129482,
  129483,
  129485,
  129486,
  129487,
  129488,
  129489,
  129490,
  129491,
  129492,
  129493,
  129494,
  129495,
  129496,
  129497,
  129498,
  129499,
  129500,
  129501,
  129502,
  129503,
  129504,
  129505,
  129506,
  129507,
  129508,
  129509,
  129510,
  129511,
  129512,
  129513,
  129514,
  129515,
  129516,
  129517,
  129518,
  129519,
  129520,
  129521,
  129522,
  129523,
  129524,
  129525,
  129526,
  129527,
  129528,
  129529,
  129530,
  129531,
  129532,
  129533,
  129534,
  129535,
  129648,
  129649,
  129650,
  129651,
  129652,
  129656,
  129657,
  129658,
  129664,
  129665,
  129666,
  129667,
  129668,
  129669,
  129670,
  129680,
  129681,
  129682,
  129683,
  129684,
  129685,
  129686,
  129687,
  129688,
  129689,
  129690,
  129691,
  129692,
  129693,
  129694,
  129695,
  129696,
  129697,
  129698,
  129699,
  129700,
  129701,
  129702,
  129703,
  129704,
  129712,
  129713,
  129714,
  129715,
  129716,
  129717,
  129718,
  129728,
  129729,
  129730,
  129744,
  129745,
  129746,
  129747,
  129748,
  129749,
  129750
];
var SRC20_TICK_CHARSET = /* @__PURE__ */ new Set([
  ...SUPPORTED_CHARS,
  ...SUPPORTED_UNICODE_CODE_POINTS.map((cp) => String.fromCodePoint(cp))
]);

// ../../up/ordpool-space_ordpool-parser/src/types/parsed-src20.ts
var SRC20_OPS = ["deploy", "mint", "transfer"];
function parseSrc20Content(content) {
  return parseProtocolJson(content, "src-20", SRC20_OPS, true);
}
var SRC20_NUMERIC_REGEX = /^[0-9]+(\.[0-9]*)?$/;
var SRC20_DECIMAL_REGEX = /^[0-9]+$/;
var SRC20_UINT64_MAX = 18446744073709551615n;
var SRC20_NUMBER_SAFE_LIMIT = Number.MAX_SAFE_INTEGER;
function isCanonicalSrc20Numeric(v) {
  let str;
  if (typeof v === "number") {
    if (!Number.isFinite(v)) {
      return false;
    }
    str = String(v);
  } else if (typeof v === "string") {
    str = v;
  } else {
    return false;
  }
  if (!SRC20_NUMERIC_REGEX.test(str)) {
    return false;
  }
  const dot = str.indexOf(".");
  const integerPart = dot < 0 ? str : str.substring(0, dot);
  if (integerPart.length <= 15) {
    return Number(integerPart) <= SRC20_NUMBER_SAFE_LIMIT;
  }
  try {
    return BigInt(integerPart) <= SRC20_UINT64_MAX;
  } catch {
    return false;
  }
}
function getSrc20Flaws(parsed) {
  const flaws = [];
  if (!parsed.tick || typeof parsed.tick !== "string" || parsed.tick.trim() === "") {
    flaws.push("missing_ticker");
  } else {
    const tickChars = [...parsed.tick];
    if (tickChars.length > 5) {
      flaws.push("ticker_too_long");
    }
    if (!tickChars.every((char) => SRC20_TICK_CHARSET.has(char))) {
      flaws.push("invalid_ticker");
    }
  }
  if (parsed.op === "deploy") {
    const deploy = parsed;
    if (!isCanonicalSrc20Numeric(deploy.max)) {
      flaws.push("missing_max_supply");
    }
    if (!isCanonicalSrc20Numeric(deploy.lim)) {
      flaws.push("missing_mint_limit");
    }
    if (deploy.dec !== void 0 && deploy.dec !== null && deploy.dec !== "") {
      const decStr = String(deploy.dec);
      if (!SRC20_DECIMAL_REGEX.test(decStr) || Number(decStr) > 18) {
        flaws.push("invalid_decimals");
      }
    }
  }
  if (parsed.op === "mint" || parsed.op === "transfer") {
    const mintOrTransfer = parsed;
    if (!isCanonicalSrc20Numeric(mintOrTransfer.amt)) {
      flaws.push("missing_amount");
    }
  }
  return flaws;
}

// ../../up/ordpool-space_ordpool-parser/src/types/parsed-src721.ts
var SRC721_OPS = ["deploy", "mint"];
function parseSrc721Content(content) {
  return parseProtocolJson(content, "src-721", SRC721_OPS, true);
}
function getSrc721Flaws(parsed) {
  const flaws = [];
  if (parsed.op !== "deploy" && parsed.op !== "mint") {
    flaws.push("unknown_op");
    return flaws;
  }
  if (parsed.op === "deploy") {
    const deploy = parsed;
    const tickStr = typeof deploy.tick === "string" ? deploy.tick.trim() : "";
    const symbolStr = typeof deploy.symbol === "string" ? deploy.symbol.trim() : "";
    if (!tickStr && !symbolStr) {
      flaws.push("missing_collection_symbol");
    }
  }
  if (parsed.op === "mint") {
    const mint = parsed;
    if (typeof mint.c !== "string" || mint.c.trim() === "") {
      flaws.push("missing_collection_id");
    }
  }
  return flaws;
}

// ../../up/ordpool-space_ordpool-parser/src/types/parsed-src101.ts
var SRC101_OPS = ["deploy", "mint", "transfer", "renew", "setrecord"];
var BTC_SRC101_IMG_OPTIONAL_BLOCK = 872200;
var SRC101_KEYS = {
  deploy: ["p", "root", "op", "name", "lim", "owner", "rec", "tick", "pri", "desc", "mintstart", "mintend", "wla", "imglp", "imgf", "idua"],
  transfer: ["p", "op", "hash", "toaddress", "tokenid"],
  setrecord: ["p", "op", "hash", "tokenid", "type", "data", "prim"],
  renew: ["p", "op", "hash", "tokenid", "dua"]
};
var SRC101_MINT_KEYS = ["p", "op", "hash", "toaddress", "tokenid", "dua", "prim", "sig", "coef"];
function sameKeySet(actual, expected) {
  return actual.length === expected.length && expected.every((key) => actual.includes(key));
}
function hasValidKeySet(parsed, blockHeight) {
  const keys = Object.keys(parsed);
  if (parsed.op !== "mint") {
    return sameKeySet(keys, SRC101_KEYS[parsed.op]);
  }
  if (blockHeight !== void 0 && blockHeight < BTC_SRC101_IMG_OPTIONAL_BLOCK) {
    return sameKeySet(keys, [...SRC101_MINT_KEYS, "img"]);
  }
  return SRC101_MINT_KEYS.every((key) => keys.includes(key));
}
function parseSrc101Content(content) {
  return parseProtocolJson(content, "src-101", SRC101_OPS, true);
}
function getSrc101Flaws(parsed, blockHeight) {
  const flaws = [];
  if (!SRC101_OPS.includes(parsed.op)) {
    flaws.push("unknown_op");
    return flaws;
  }
  if (!hasValidKeySet(parsed, blockHeight)) {
    flaws.push("invalid_keys");
  }
  if (parsed.op === "deploy") {
    const deploy = parsed;
    if (typeof deploy.name !== "string" || deploy.name.trim() === "") {
      flaws.push("missing_name");
    }
    if (typeof deploy.root !== "string" || deploy.root.trim() === "") {
      flaws.push("missing_root");
    }
    return flaws;
  }
  const nonDeploy = parsed;
  if (typeof nonDeploy.hash !== "string" || nonDeploy.hash.trim() === "") {
    flaws.push("missing_hash");
  }
  if (!Array.isArray(nonDeploy.tokenid) || nonDeploy.tokenid.length === 0) {
    flaws.push("missing_tokenid");
  }
  return flaws;
}

// ../../up/ordpool-space_ordpool-parser/src/digital-artifact-analyser.service.ts
function updateSizeAggregate(agg, inscription) {
  agg.totalEnvelopeSize += inscription.envelopeSize;
  agg.totalContentSize += inscription.contentSize;
  if (inscription.envelopeSize > agg.largestEnvelopeSize) {
    agg.largestEnvelopeSize = inscription.envelopeSize;
    agg.largestEnvelopeInscriptionId = inscription.inscriptionId;
  }
  if (inscription.contentSize > agg.largestContentSize) {
    agg.largestContentSize = inscription.contentSize;
    agg.largestContentInscriptionId = inscription.inscriptionId;
  }
}
function finaliseSizeAggregate(agg, count) {
  return {
    ...agg,
    averageEnvelopeSize: count ? agg.totalEnvelopeSize / count : 0,
    averageContentSize: count ? agg.totalContentSize / count : 0
  };
}
var DigitalArtifactAnalyserService = class _DigitalArtifactAnalyserService {
  static version = 1;
  /**
   * Analyzes an array of transactions, parses digital artifacts,
   * and returns an OrdpoolStats object with counted amounts for each artifact type.
   * These counted amounts are stored in the blocks table, too.
   *
   * Used by the backend in the Blocks class:
   * - ordpool: backend/src/api/blocks.ts
   *
   * Compatible with Blocks.$updateBlocks() --> Blocks.$getBlockExtended
   * (this one calls the method with a list of transactions)
   *
   * NOT Compatible with Blocks.$indexBlock --> Blocks.$getBlockExtended
   * (this one calls the method only with a list of one transaction, which is the coinbase txn)
   *
   * @param transactions - The array of transactions to analyze.
   * @param options - Optional callback for per-artifact errors. The decoder
   *   layer (brotli/gzip) is already lenient, but a future parser bug could
   *   still throw on a single artifact. We catch at the artifact granularity
   *   so the rest of the block still classifies; the consumer (ordpool-backend)
   *   can use `onArtifactError` to log the skip.
   * @returns The OrdpoolStats object with counted amounts for each artifact type.
   */
  static async analyseTransactions(transactions, options) {
    const artifactTypeMap = getArtifactTypeMap();
    const stats = getEmptyStats();
    stats.version = this.version;
    const runeMintActivity = /* @__PURE__ */ new Map();
    const runeNonUncommonGoodsActivity = /* @__PURE__ */ new Map();
    let totalRuneMintFees = 0;
    let totalNonUncommonRuneMintFees = 0;
    let mostActiveRuneMint = null;
    let mostActiveRuneMintCount = 0;
    let mostActiveNonUncommonRuneMint = null;
    let mostActiveNonUncommonRuneMintCount = 0;
    const brc20MintActivity = /* @__PURE__ */ new Map();
    let totalBrc20MintFees = 0;
    let mostActiveBrc20Mint = null;
    let mostActiveBrc20MintCount = 0;
    const src20MintActivity = /* @__PURE__ */ new Map();
    let totalSrc20MintFees = 0;
    let mostActiveSrc20Mint = null;
    let mostActiveSrc20MintCount = 0;
    const cat21MintActivity = [];
    let totalCat21MintFees = 0;
    let totalAtomicalFees = 0;
    let totalInscriptionMintFees = 0;
    let totalInscriptionImageMintFees = 0;
    let totalInscriptionTextMintFees = 0;
    let totalInscriptionJsonMintFees = 0;
    const globalSizeAgg = getEmptyInscriptionSizeAggregate();
    const imageSizeAgg = getEmptyInscriptionSizeAggregate();
    const textSizeAgg = getEmptyInscriptionSizeAggregate();
    const jsonSizeAgg = getEmptyInscriptionSizeAggregate();
    let globalInscriptionCount = 0;
    let imageInscriptionCount = 0;
    let textInscriptionCount = 0;
    let jsonInscriptionCount = 0;
    let inscriptionsBrotliCount = 0;
    let inscriptionsGzipCount = 0;
    let inscriptionsCompressedEnvelopeBytes = 0;
    const runeEtchAttempts = [];
    const brc20DeployAttempts = [];
    const src20DeployAttempts = [];
    const atomicalOps = [];
    const counterpartyMessages = [];
    let txIndex = -1;
    for (const tx of transactions) {
      txIndex++;
      const artifacts = DigitalArtifactsParserService.parse(tx);
      let runeMintFeeAdded = false;
      let nonUncommonRuneMintFeeAdded = false;
      let brc20MintFeeAdded = false;
      let src20MintFeeAdded = false;
      let cat21MintFeeAdded = false;
      let atomicalFeeAdded = false;
      let inscriptionMintFeeAdded = false;
      let inscriptionBucketFeeAdded = false;
      let txOrdpoolFlags = 0n;
      let artifactIndex = -1;
      for (const artifact of artifacts) {
        artifactIndex++;
        let analysed;
        try {
          analysed = await _DigitalArtifactAnalyserService.analyse(artifact, tx.status?.block_height);
        } catch (error) {
          options?.onArtifactError?.({
            txid: tx.txid,
            artifactIndex,
            artifactType: artifact.type,
            error
          });
          continue;
        }
        const { flags, brc20, src20Content } = analysed;
        txOrdpoolFlags |= flags;
        for (const [flag, statKey] of artifactTypeMap.entries()) {
          if ((flags & flag) === flag) {
            stats.amounts[statKey] = (stats.amounts[statKey] ?? 0) + 1;
          }
        }
        const txFee = tx.fee ?? 0;
        if ((flags & OrdpoolTransactionFlags.ordpool_rune_mint) === OrdpoolTransactionFlags.ordpool_rune_mint) {
          const runestone = artifact;
          if (runestone.runestone?.mint) {
            const { block, tx: mintTx } = runestone.runestone.mint;
            const mintKey = `${block.toString()}:${mintTx}`;
            const runeCount = (runeMintActivity.get(mintKey) ?? 0) + 1;
            runeMintActivity.set(mintKey, runeCount);
            if (runeCount > mostActiveRuneMintCount) {
              mostActiveRuneMint = mintKey;
              mostActiveRuneMintCount = runeCount;
            }
            const isUncommonGoods = isUncommonGoodsMint(runestone.runestone);
            if (!isUncommonGoods) {
              const nonUncommonCount = (runeNonUncommonGoodsActivity.get(mintKey) ?? 0) + 1;
              runeNonUncommonGoodsActivity.set(mintKey, nonUncommonCount);
              if (nonUncommonCount > mostActiveNonUncommonRuneMintCount) {
                mostActiveNonUncommonRuneMint = mintKey;
                mostActiveNonUncommonRuneMintCount = nonUncommonCount;
              }
            }
            if (!runeMintFeeAdded) {
              totalRuneMintFees += txFee;
              runeMintFeeAdded = true;
            }
            if (!nonUncommonRuneMintFeeAdded && !isUncommonGoods) {
              totalNonUncommonRuneMintFees += txFee;
              nonUncommonRuneMintFeeAdded = true;
            }
          }
        }
        if ((flags & OrdpoolTransactionFlags.ordpool_brc20_mint) === OrdpoolTransactionFlags.ordpool_brc20_mint && brc20) {
          const mintKey = brc20.tick ?? "unknown";
          const brc20Count = (brc20MintActivity.get(mintKey) ?? 0) + 1;
          brc20MintActivity.set(mintKey, brc20Count);
          if (brc20Count > mostActiveBrc20MintCount) {
            mostActiveBrc20Mint = mintKey;
            mostActiveBrc20MintCount = brc20Count;
          }
          if (!brc20MintFeeAdded) {
            totalBrc20MintFees += txFee;
            brc20MintFeeAdded = true;
          }
        }
        if ((flags & OrdpoolTransactionFlags.ordpool_src20_mint) === OrdpoolTransactionFlags.ordpool_src20_mint && src20Content) {
          const mintKey = src20Content.tick ?? "unknown";
          const src20Count = (src20MintActivity.get(mintKey) ?? 0) + 1;
          src20MintActivity.set(mintKey, src20Count);
          if (src20Count > mostActiveSrc20MintCount) {
            mostActiveSrc20Mint = mintKey;
            mostActiveSrc20MintCount = src20Count;
          }
          if (!src20MintFeeAdded) {
            totalSrc20MintFees += txFee;
            src20MintFeeAdded = true;
          }
        }
        if ((flags & OrdpoolTransactionFlags.ordpool_cat21_mint) === OrdpoolTransactionFlags.ordpool_cat21_mint) {
          const cat = artifact;
          const cat21Mint = constructCat21Mint(cat, txIndex, tx);
          if (cat21Mint) {
            cat21MintActivity.push(cat21Mint);
          }
          if (!cat21MintFeeAdded) {
            totalCat21MintFees += txFee;
            cat21MintFeeAdded = true;
          }
        }
        if ((flags & OrdpoolTransactionFlags.ordpool_atomical) === OrdpoolTransactionFlags.ordpool_atomical) {
          if (!atomicalFeeAdded) {
            totalAtomicalFees += txFee;
            atomicalFeeAdded = true;
          }
          const atomical = artifact;
          let ticker = null;
          try {
            const args = atomical.getArgs();
            const rawTicker = args?.["request_ticker"];
            if (typeof rawTicker === "string" && rawTicker.length > 0) {
              ticker = rawTicker;
            }
          } catch {
          }
          atomicalOps.push({
            txId: tx.txid,
            operation: atomical.operation,
            ticker
          });
        }
        if ((flags & OrdpoolTransactionFlags.ordpool_counterparty) === OrdpoolTransactionFlags.ordpool_counterparty) {
          const counterparty = artifact;
          counterpartyMessages.push({
            txId: tx.txid,
            messageType: counterparty.messageType,
            messageTypeId: counterparty.messageTypeId,
            encoding: counterparty.encoding
          });
        }
        if ((flags & OrdpoolTransactionFlags.ordpool_inscription_mint) === OrdpoolTransactionFlags.ordpool_inscription_mint) {
          if (!inscriptionMintFeeAdded) {
            totalInscriptionMintFees += txFee;
            inscriptionMintFeeAdded = true;
          }
          const inscription = artifact;
          let bucket = null;
          if ((flags & OrdpoolTransactionFlags.ordpool_inscription_json) === OrdpoolTransactionFlags.ordpool_inscription_json) {
            bucket = "json";
          } else if ((flags & OrdpoolTransactionFlags.ordpool_inscription_image) === OrdpoolTransactionFlags.ordpool_inscription_image) {
            bucket = "image";
          } else if ((flags & OrdpoolTransactionFlags.ordpool_inscription_text) === OrdpoolTransactionFlags.ordpool_inscription_text) {
            bucket = "text";
          }
          updateSizeAggregate(globalSizeAgg, inscription);
          globalInscriptionCount++;
          if (bucket === "json") {
            updateSizeAggregate(jsonSizeAgg, inscription);
            jsonInscriptionCount++;
          }
          if (bucket === "image") {
            updateSizeAggregate(imageSizeAgg, inscription);
            imageInscriptionCount++;
          }
          if (bucket === "text") {
            updateSizeAggregate(textSizeAgg, inscription);
            textInscriptionCount++;
          }
          if (!inscriptionBucketFeeAdded && bucket !== null) {
            if (bucket === "json") {
              totalInscriptionJsonMintFees += txFee;
            }
            if (bucket === "image") {
              totalInscriptionImageMintFees += txFee;
            }
            if (bucket === "text") {
              totalInscriptionTextMintFees += txFee;
            }
            inscriptionBucketFeeAdded = true;
          }
          const encoding = inscription.getContentEncoding?.();
          if (encoding === "br") {
            inscriptionsBrotliCount++;
            inscriptionsCompressedEnvelopeBytes += inscription.envelopeSize;
          } else if (encoding === "gzip") {
            inscriptionsGzipCount++;
            inscriptionsCompressedEnvelopeBytes += inscription.envelopeSize;
          }
        }
        if ((flags & OrdpoolTransactionFlags.ordpool_rune_etch) === OrdpoolTransactionFlags.ordpool_rune_etch) {
          const runestone = artifact;
          const runeEtchAttempt = contructRuneEtchAttempt(tx.txid, tx.status.block_height ?? -1, txIndex, runestone.runestone?.etching);
          if (runeEtchAttempt) {
            runeEtchAttempts.push(runeEtchAttempt);
          }
        }
        if ((flags & OrdpoolTransactionFlags.ordpool_brc20_deploy) === OrdpoolTransactionFlags.ordpool_brc20_deploy) {
          if (brc20 && brc20.op === "deploy") {
            brc20DeployAttempts.push({
              txId: tx.txid,
              ticker: brc20.tick ?? "ERROR",
              maxSupply: brc20.max ?? "ERROR",
              mintLimit: brc20.lim,
              decimals: brc20.dec
            });
          }
        }
        if ((flags & OrdpoolTransactionFlags.ordpool_src20_deploy) === OrdpoolTransactionFlags.ordpool_src20_deploy) {
          if (src20Content && src20Content.op === "deploy") {
            src20DeployAttempts.push({
              txId: tx.txid,
              ticker: src20Content.tick ?? "ERROR",
              maxSupply: src20Content.max != null ? String(src20Content.max) : "ERROR",
              mintLimit: src20Content.lim != null ? String(src20Content.lim) : "ERROR",
              decimals: src20Content.dec != null ? String(src20Content.dec) : void 0
            });
          }
        }
      }
      tx._ordpoolFlags = Number(txOrdpoolFlags);
    }
    stats.runes.mostActiveMint = mostActiveRuneMint;
    stats.runes.mostActiveNonUncommonMint = mostActiveNonUncommonRuneMint;
    stats.runes.uniqueMintsCount = runeMintActivity.size;
    stats.runes.uniqueMintsCountNonUncommon = runeNonUncommonGoodsActivity.size;
    stats.runes.topMintCount = mostActiveRuneMintCount;
    stats.runes.topMintCountNonUncommon = mostActiveNonUncommonRuneMintCount;
    stats.fees.runeMints = totalRuneMintFees;
    stats.fees.nonUncommonRuneMints = totalNonUncommonRuneMintFees;
    stats.brc20.mostActiveMint = mostActiveBrc20Mint;
    stats.fees.brc20Mints = totalBrc20MintFees;
    stats.src20.mostActiveMint = mostActiveSrc20Mint;
    stats.fees.src20Mints = totalSrc20MintFees;
    stats.fees.cat21Mints = totalCat21MintFees;
    stats.fees.atomicals = totalAtomicalFees;
    stats.fees.inscriptionMints = totalInscriptionMintFees;
    stats.fees.inscriptionImageMints = totalInscriptionImageMintFees;
    stats.fees.inscriptionTextMints = totalInscriptionTextMintFees;
    stats.fees.inscriptionJsonMints = totalInscriptionJsonMintFees;
    stats.inscriptions = {
      ...finaliseSizeAggregate(globalSizeAgg, globalInscriptionCount),
      image: finaliseSizeAggregate(imageSizeAgg, imageInscriptionCount),
      text: finaliseSizeAggregate(textSizeAgg, textInscriptionCount),
      json: finaliseSizeAggregate(jsonSizeAgg, jsonInscriptionCount),
      brotliCount: inscriptionsBrotliCount,
      gzipCount: inscriptionsGzipCount,
      compressedEnvelopeBytes: inscriptionsCompressedEnvelopeBytes
    };
    stats.runes.runeMintActivity = convertToActivities(runeMintActivity).sort((a, b) => b[1] - a[1]);
    stats.brc20.brc20MintActivity = convertToActivities(brc20MintActivity).sort((a, b) => b[1] - a[1]);
    stats.src20.src20MintActivity = convertToActivities(src20MintActivity).sort((a, b) => b[1] - a[1]);
    stats.runes.runeEtchAttempts = runeEtchAttempts;
    stats.brc20.brc20DeployAttempts = brc20DeployAttempts;
    stats.src20.src20DeployAttempts = src20DeployAttempts;
    stats.cat21.cat21MintActivity = cat21MintActivity;
    stats.atomicals.atomicalOps = atomicalOps;
    stats.counterparty.counterpartyMessages = counterpartyMessages;
    if (cat21MintActivity.length > 0) {
      let genesisCount = 0;
      let feeRateSum = 0;
      let minFeeRate = Infinity;
      let maxFeeRate = -Infinity;
      for (const cat of cat21MintActivity) {
        if (cat.traits.genesis) {
          genesisCount++;
        }
        feeRateSum += cat.feeRate;
        if (cat.feeRate < minFeeRate) {
          minFeeRate = cat.feeRate;
        }
        if (cat.feeRate > maxFeeRate) {
          maxFeeRate = cat.feeRate;
        }
      }
      stats.cat21.genesisCount = genesisCount;
      stats.cat21.avgFeeRate = feeRateSum / cat21MintActivity.length;
      stats.cat21.minFeeRate = minFeeRate;
      stats.cat21.maxFeeRate = maxFeeRate;
    }
    return stats;
  }
  /**
   * Returns the corresponding ordpool flags and any parsed intermediate data
   * for the given digital asset. Parsed data (BRC-20, SRC-20) is returned
   * alongside flags so that callers don't need to re-parse the same content.
   *
   * @param artifact - The digital artifact to analyze.
   * @param blockHeight - Height of the block holding the transaction, for the
   *   protocols whose reference indexer starts at an activation height
   *   (Alkanes, BRC-20). Omitted for an unconfirmed transaction, which confirms above
   *   every activation height.
   * @returns Flags + parsed data for the artifact.
   */
  static async analyse(artifact, blockHeight) {
    let flags = BigInt(0);
    let brc20;
    let src20Content;
    switch (artifact.type) {
      case "Cat21" /* Cat21 */:
        flags |= OrdpoolTransactionFlags.ordpool_cat21;
        flags |= OrdpoolTransactionFlags.ordpool_cat21_mint;
        break;
      case "Atomical" /* Atomical */:
        flags |= OrdpoolTransactionFlags.ordpool_atomical;
        const atomical = artifact;
        switch (atomical.operation) {
          // Create new atomicals — these are mints
          case "nft":
          case "ft":
          case "dft":
          case "dmt":
          case "dat":
            flags |= OrdpoolTransactionFlags.ordpool_atomical_mint;
            break;
          // Modify existing atomicals — these are updates
          case "mod":
          case "evt":
          case "sl":
            flags |= OrdpoolTransactionFlags.ordpool_atomical_update;
            break;
        }
        for (const file of atomical.getFiles?.() ?? []) {
          const ct = file.contentType;
          if (isImageContentType(ct)) {
            flags |= OrdpoolTransactionFlags.ordpool_atomical_image;
          } else if (ct.startsWith("text/plain") || ct.startsWith("text/html") || ct.startsWith("text/markdown") || ct.startsWith("text/css") || ct.startsWith("text/javascript") || ct.startsWith("application/javascript") || ct.startsWith("application/x-javascript")) {
            flags |= OrdpoolTransactionFlags.ordpool_atomical_text;
          } else if (ct.startsWith("application/json")) {
            flags |= OrdpoolTransactionFlags.ordpool_atomical_json;
          }
        }
        break;
      case "Labitbu" /* Labitbu */:
        flags |= OrdpoolTransactionFlags.ordpool_labitbu;
        break;
      case "Counterparty" /* Counterparty */:
        flags |= OrdpoolTransactionFlags.ordpool_counterparty;
        break;
      case "Stamp" /* Stamp */:
        flags |= OrdpoolTransactionFlags.ordpool_stamp;
        const stamp = artifact;
        const stampCt = stamp.contentType || "";
        if (isImageContentType(stampCt)) {
          flags |= OrdpoolTransactionFlags.ordpool_stamp_image;
        } else if (stampCt.startsWith("text/plain") || stampCt.startsWith("text/html") || stampCt.startsWith("text/markdown") || stampCt.startsWith("text/css") || stampCt.startsWith("text/javascript") || stampCt.startsWith("application/javascript") || stampCt.startsWith("application/x-javascript")) {
          flags |= OrdpoolTransactionFlags.ordpool_stamp_text;
        } else if (stampCt.startsWith("application/json")) {
          flags |= OrdpoolTransactionFlags.ordpool_stamp_json;
        }
        break;
      // ordpool_stamp is the Stamps-family catch-all: any stamp-shaped
      // artifact lights it up. The protocol-specific src20 / src721 / src101
      // flags only fire when the content passes the canonical validator.
      case "Src721" /* Src721 */: {
        flags |= OrdpoolTransactionFlags.ordpool_stamp;
        const parsed = parseSrc721Content(artifact.getContent());
        if (parsed && getSrc721Flaws(parsed).length === 0) {
          flags |= OrdpoolTransactionFlags.ordpool_src721;
        }
        break;
      }
      case "Src101" /* Src101 */: {
        flags |= OrdpoolTransactionFlags.ordpool_stamp;
        const src101 = artifact;
        const parsed = parseSrc101Content(src101.getContent());
        if (parsed && getSrc101Flaws(parsed, src101.blockHeight).length === 0) {
          flags |= OrdpoolTransactionFlags.ordpool_src101;
        }
        break;
      }
      case "Inscription" /* Inscription */:
        const inscription = artifact;
        flags |= OrdpoolTransactionFlags.ordpool_inscription;
        flags |= OrdpoolTransactionFlags.ordpool_inscription_mint;
        const contentType = inscription.contentType;
        if (contentType) {
          if (isImageContentType(contentType)) {
            flags |= OrdpoolTransactionFlags.ordpool_inscription_image;
          } else if (contentType.startsWith("text/plain") || contentType.startsWith("text/html") || contentType.startsWith("text/markdown") || contentType.startsWith("text/css") || contentType.startsWith("text/javascript") || contentType.startsWith("application/javascript") || contentType.startsWith("application/x-javascript")) {
            flags |= OrdpoolTransactionFlags.ordpool_inscription_text;
          }
        }
        if (contentType?.startsWith("text/plain") || contentType?.startsWith("application/json")) {
          const inscriptionContent = await inscription.getContent();
          if (parseJsonObject(inscriptionContent)) {
            flags |= OrdpoolTransactionFlags.ordpool_inscription_json;
          }
          brc20 = parseBrc20Inscription(contentType, inscription.getDataRaw(), blockHeight) ?? void 0;
          if (brc20) {
            flags |= OrdpoolTransactionFlags.ordpool_brc20;
            const brc20Flaws = getBrc20Flaws(brc20, blockHeight);
            if (brc20Flaws.length === 0) {
              if (brc20.op === "deploy") {
                flags |= OrdpoolTransactionFlags.ordpool_brc20_deploy;
              } else if (brc20.op === "mint") {
                flags |= OrdpoolTransactionFlags.ordpool_brc20_mint;
              } else if (brc20.op === "transfer") {
                flags |= OrdpoolTransactionFlags.ordpool_brc20_transfer;
              }
            }
          }
        }
        break;
      case "Runestone" /* Runestone */:
        const runestone = artifact;
        flags |= OrdpoolTransactionFlags.ordpool_rune;
        if (runestone.runestone) {
          if (runestone.runestone.etching) {
            flags |= OrdpoolTransactionFlags.ordpool_rune_etch;
          }
          if (runestone.runestone.mint) {
            flags |= OrdpoolTransactionFlags.ordpool_rune_mint;
          }
          if (isAlkanesActive(blockHeight) && hasAlkanesProtostone(runestone.runestone.protocol)) {
            flags |= OrdpoolTransactionFlags.ordpool_alkanes;
          }
        }
        if (runestone.cenotaph) {
          flags |= OrdpoolTransactionFlags.ordpool_rune_cenotaph;
        }
        break;
      case "Src20" /* Src20 */: {
        flags |= OrdpoolTransactionFlags.ordpool_stamp;
        const parsed = parseSrc20Content(artifact.getContent());
        if (parsed && getSrc20Flaws(parsed).length === 0) {
          src20Content = parsed;
          flags |= OrdpoolTransactionFlags.ordpool_src20;
          if (parsed.op === "deploy") {
            flags |= OrdpoolTransactionFlags.ordpool_src20_deploy;
          } else if (parsed.op === "mint") {
            flags |= OrdpoolTransactionFlags.ordpool_src20_mint;
          } else if (parsed.op === "transfer") {
            flags |= OrdpoolTransactionFlags.ordpool_src20_transfer;
          }
        }
        break;
      }
      default:
        break;
    }
    return { flags, brc20, src20Content };
  }
  /**
   * Checks for top-level ordpool flags on a transaction (which may or may not have the flags property).
   * The transaction must have already been analysed - otherwise the flags property is null and false will be returned.
   *
   * Since only the top-level ordpool flags are considered,
   * it works with the results from `analyseTransactions` as well as `analyseTransaction`.
   *
   * Used by the BlockOverviewTooltipComponent:
   * - ordpool: frontend/src/app/components/block-overview-tooltip/block-overview-tooltip.component.ts
   *
   * @param tx - The transaction to check.
   * @returns True if one or more of our ordpool flags are set, false otherwise.
   */
  static hasAnyOrdpoolFlag(tx) {
    if (!tx.flags) {
      return false;
    }
    return isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_atomical) || isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_cat21) || isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_inscription) || isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_labitbu) || isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_counterparty) || isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_rune) || isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_brc20) || isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_src20) || isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_stamp) || isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_src721) || isFlagSetOnTransaction(tx, OrdpoolTransactionFlags.ordpool_src101);
  }
  /**
   * Computes and returns the transaction flags for the given transaction.
   *
   * Used in:
   * - ordpool: backend/src/api/common.ts
   * - ordpool: frontend/src/app/shared/transaction.utils.ts
   *
   * @param tx - The transaction to be evaluated for digital artifacts.
   * @param flags - The existing flags to which new flags will be added.
   * @param options - Optional callback for per-artifact errors (see
   *   `analyseTransactions`).
   * @return The updated flags with the appropriate ordpool transaction flags set.
   */
  static async analyseTransaction(tx, flags, options) {
    const artifacts = DigitalArtifactsParserService.parse(tx);
    let txOrdpoolFlags = 0n;
    let artifactIndex = -1;
    for (const artifact of artifacts) {
      artifactIndex++;
      try {
        const { flags: ordpoolFlags } = await _DigitalArtifactAnalyserService.analyse(artifact, tx.status?.block_height);
        txOrdpoolFlags |= ordpoolFlags;
      } catch (error) {
        options?.onArtifactError?.({
          txid: tx.txid,
          artifactIndex,
          artifactType: artifact.type,
          error
        });
      }
    }
    tx._ordpoolFlags = Number(txOrdpoolFlags);
    flags |= txOrdpoolFlags;
    return flags;
  }
};

// ../../up/ordpool-space_ordpool-parser/src/inscription/decode-data-uri.ts
function decodeDataURI(uri) {
  const match = uri.match(/^data:([^,]+);base64,(.*)$/);
  if (!match || !match[2]) {
    throw new Error("Invalid data URI format");
  }
  const mimeType = match[1];
  const base64Data = match[2];
  const binaryStr = atob(base64Data);
  if (mimeType.startsWith("text/") || mimeType === "image/svg+xml") {
    const bytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) {
      bytes[i] = binaryStr.charCodeAt(i);
    }
    return new TextDecoder("utf-8").decode(bytes);
  } else {
    return binaryStr;
  }
}

// ../../up/ordpool-space_ordpool-parser/src/inscription/inscription-preview.service.ts
function isDecodeFailureSentinel(content) {
  if (content === INVALID_COMPRESSED_DATA_MESSAGE) return "invalid-data";
  if (content === MAX_DECOMPRESSED_SIZE_MESSAGE) return "size-limit";
  return null;
}
var InscriptionPreviewService = class {
  static async getPreview(inscription) {
    if (!inscription) {
      return {
        instructionsFor: void 0,
        previewContent: await getPreviewUnknown(),
        renderDirectly: false
      };
    }
    if (rendersDirectly(inscription)) {
      return {
        instructionsFor: inscription.inscriptionId,
        previewContent: "",
        renderDirectly: true
      };
    }
    const decodedContent = await inscription.getContent();
    const failureReason = isDecodeFailureSentinel(decodedContent);
    if (failureReason) {
      return {
        instructionsFor: inscription.inscriptionId,
        previewContent: getPreviewDecodeFailure(failureReason),
        renderDirectly: false
      };
    }
    const previewFunction = PREVIEW_FUNCTIONS[getPreviewKind(inscription.contentType, inscription.hasBody)];
    if (previewFunction === getPreviewUnknown) {
      return {
        instructionsFor: inscription.inscriptionId,
        previewContent: await previewFunction(inscription),
        renderDirectly: false
      };
    }
    return {
      instructionsFor: inscription.inscriptionId,
      previewContent: await previewFunction(inscription),
      renderDirectly: false
    };
  }
  /**
   * Determines how to display the content of an inscription based on its content type.
   *
   * @param inscription - The parsed inscription object, which includes metadata and content.
   *
   * @returns A Promise resolving to an object with:
   *  - `content`: The content of the inscription if it is valid JSON or code; `undefined` otherwise.
   *  - `whatToShow`: A string indicating the recommended way to display the content:
   *      - `'json'`: The content is valid JSON and can be rendered in a JSON viewer.
   *      - `'code'`: The content should be rendered as code (e.g., YAML, CSS, or JavaScript).
   *      - `'preview'`: The content should be displayed in the preview mode (default case for all other types).
   *
   * @remarks
   * - This function handles content types such as `text/plain`, `application/json`, `application/yaml`, `text/css`, and JavaScript variants.
   * - If the content type is `text/plain` or `application/json`, it attempts to parse the content as JSON. If valid, it returns `json` as `whatToShow`.
   * - For content types such as YAML, CSS, or JavaScript, it returns `code` as `whatToShow`.
   * - For other content types, it defaults to returning `preview`.
   */
  static async getContentTypeInstructions(inscription) {
    const ct = inscription.contentType;
    const isJsonish = ct?.startsWith("text/plain") || ct?.startsWith("application/json");
    const isCodish = ct?.startsWith("application/yaml") || ct?.startsWith("text/css") || ct?.startsWith("text/javascript") || ct?.startsWith("application/javascript") || // not mapped by ord, but valid as per RFC 4329
    ct?.startsWith("application/x-javascript");
    if (!isJsonish && !isCodish) {
      return { content: void 0, whatToShow: "preview" };
    }
    const content = await inscription.getContent();
    const failureReason = isDecodeFailureSentinel(content);
    if (failureReason) {
      return { content: void 0, whatToShow: "decode-failure", reason: failureReason };
    }
    if (isJsonish && validateJson(content)) {
      return { content, whatToShow: "json" };
    }
    if (isCodish) {
      return { content, whatToShow: "code" };
    }
    return { content: void 0, whatToShow: "preview" };
  }
};
var PREVIEW_TABLE = /* @__PURE__ */ new Map([
  ["application/cbor", "unknown"],
  ["application/json", "text"],
  ["application/octet-stream", "unknown"],
  ["application/pdf", "pdf"],
  ["application/pgp-signature", "text"],
  ["application/protobuf", "unknown"],
  ["application/x-bittorrent", "unknown"],
  ["application/x-javascript", "text"],
  ["application/javascript", "text"],
  // not mapped by ord, but valid as per RFC 4329
  ["application/yaml", "text"],
  ["audio/flac", "audio"],
  ["audio/mpeg", "audio"],
  ["audio/ogg", "audio"],
  ["audio/ogg;codecs=opus", "audio"],
  ["audio/wav", "audio"],
  ["font/otf", "font"],
  ["font/ttf", "font"],
  ["font/woff", "font"],
  ["font/woff2", "font"],
  ["image/apng", "image"],
  ["image/avif", "image"],
  ["image/gif", "image"],
  ["image/jpeg", "image"],
  ["image/jxl", "image"],
  ["image/png", "image"],
  ["image/svg+xml", "iframe"],
  ["image/webp", "image"],
  ["model/gltf+json", "model"],
  ["model/gltf-binary", "model"],
  ["model/stl", "unknown"],
  ["text/css", "text"],
  ["text/html", "iframe"],
  ["text/html;charset=utf-8", "iframe"],
  ["text/javascript", "text"],
  ["text/markdown", "markdown"],
  ["text/markdown;charset=utf-8", "markdown"],
  ["text/plain", "text"],
  ["text/plain;charset=utf-8", "text"],
  ["text/x-python", "text"],
  ["video/mp4", "video"],
  ["video/webm", "video"]
]);
function getPreviewKind(contentType, hasBody) {
  if (!hasBody || contentType === void 0) {
    return "unknown";
  }
  return PREVIEW_TABLE.get(contentType) ?? "unknown";
}
function rendersDirectly(inscription) {
  return getPreviewKind(inscription.contentType, inscription.hasBody) === "iframe";
}
var PREVIEW_FUNCTIONS = {
  audio: getPreviewAudio,
  font: getPreviewFont,
  iframe: getPreviewIframe,
  image: getPreviewImage,
  markdown: getPreviewMarkdown,
  model: getPreviewModel,
  pdf: getPreviewPdf,
  text: getPreviewText,
  unknown: getPreviewUnknown,
  video: getPreviewVideo
};
async function getPreviewIframe(_inscription) {
  return "";
}
async function getPreviewAudio(inscription) {
  const dataUri = await inscription.getDataUri();
  return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset=utf-8>
    <link rel='stylesheet' href='/resources/inscription-assets/preview-audio.css'>
  </head>
  <body>
    <audio controls>
      <source src='${dataUri}'>
    </audio>
  </body>
</html>`;
}
async function getPreviewFont(inscription) {
  const dataUri = await inscription.getDataUri();
  return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
    <style>
      @font-face {
        font-family: 'Inscription';
        src: url('${dataUri}');
      }
      html, body, textarea {
        background-color: #292c2f;
        height: 100%;
      }
      body {
        margin: 0;
      }
      textarea {
        border: 0;
        box-sizing: border-box;
        color: #a1adb8;
        font-family: 'Inscription';
        font-size: 24px;
        padding: 5vmin;
        resize: none;
        width: 100%;
      }
    </style>
  </head>
  <body>
    <textarea>Sphinx of black quartz, judge my vow.</textarea>
  </body>
</html>`;
}
async function getPreviewImage(inscription) {
  const dataUri = await inscription.getDataUri();
  return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
    <meta name='format-detection' content='telephone=no'>
    <style>
      html {
        background-color: #131516;
        height: 100%;
      }

      body {
        background-image: url('${dataUri}');
        background-position: center;
        background-repeat: no-repeat;
        background-size: contain;
        height: 100%;
        image-rendering: pixelated;
        margin: 0;
      }

      img {
        height: 100%;
        opacity: 0;
        width: 100%;
      }
    </style>
  </head>
  <body>
    <img src='${dataUri}'></img>
  </body>
</html>`;
}
async function getPreviewMarkdown(inscription) {
  const dataUri = await inscription.getDataUri();
  return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
    <link rel='stylesheet' href='/resources/inscription-assets/preview-markdown.css'></link>
    <script>window.markdownBase64 = '${dataUri}'</script>
    <script src='/resources/inscription-assets/preview-markdown.js' type=module defer></script>
  </head>
  <body>
  </body>
</html>`;
}
async function getPreviewModel(inscription) {
  const dataUri = await inscription.getDataUri();
  return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
    <script src='/resources/inscription-assets/preview-model-viewer.js' type='module'></script>
    <style>
      model-viewer {
        position: fixed;
        width: 100%;
        height: 100%;
      }
    </style>
  </head>
  <body>
    <model-viewer src='${dataUri}' auto-rotate='true' camera-controls='true' shadow-intensity='1'></model-viewer>
  </body>
</html>`;
}
async function getPreviewPdf(inscription) {
  const dataUri = await inscription.getDataUri();
  return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
    <link rel='stylesheet' href='/resources/inscription-assets/preview-pdf.css'>
    <script>window.pdfBase64 = '${dataUri}'</script>
    <script src='/resources/inscription-assets/preview-pdf.js' defer type='module'></script>
  </head>
  <body>
    <canvas></canvas>
  </body>
</html>`;
}
async function getPreviewText(inscription) {
  const instructions2 = await InscriptionPreviewService.getContentTypeInstructions(inscription);
  if (instructions2.whatToShow === "json") {
    const formatedText = instructions2.content ? formatJSON(instructions2.content) : "";
    const bytes = unicodeStringToBytes(formatedText);
    const content = bytesToBinaryString(bytes);
    const fullBase64Data = binaryStringToBase64(content);
    const dataUri2 = `data:${inscription.contentType};base64,${fullBase64Data}`;
    return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
    <link href='/resources/inscription-assets/preview-text.css' rel='stylesheet'>

    <script>window.textBase64 = '${dataUri2}'</script>
    <script src='/resources/inscription-assets/preview-text-json.js' defer type='module'></script>  </head>
  <body>
    <pre><code></code></pre>
  </body>
</html>`;
  }
  if (instructions2.whatToShow === "code") {
    const formatedText = instructions2.content || "";
    const bytes = unicodeStringToBytes(formatedText);
    const content = bytesToBinaryString(bytes);
    const fullBase64Data = binaryStringToBase64(content);
    const dataUri2 = `data:${inscription.contentType};base64,${fullBase64Data}`;
    return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
    <link href='/resources/inscription-assets/preview-text.css' rel='stylesheet'>

    <script>window.textBase64 = '${dataUri2}'</script>
    <script src='/resources/inscription-assets/preview-text-code.js' defer type='module'></script>
  </head>
  <body>
    <pre><code></code></pre>
  </body>
</html>`;
  }
  const dataUri = await inscription.getDataUri();
  return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
    <meta name='format-detection' content='telephone=no'>
    <link href='/resources/inscription-assets/preview-text.css' rel='stylesheet'>

    <script>window.textBase64 = '${dataUri}'</script>
    <script src='/resources/inscription-assets/preview-text.js' defer type='module'></script>
  </head>
  <body>
    <pre></pre>
  </body>
</html>`;
}
async function getPreviewUnknown(_inscription) {
  return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
  </head>
  <body>
    <h1 style="color:white;font-family: sans-serif;text-align:center;">?</h1>
  </body>
</html>
`;
}
function getPreviewDecodeFailure(reason) {
  const headline = reason === "size-limit" ? "Inscription too large to decode" : "Inscription content cannot be decoded";
  const detail = reason === "size-limit" ? `The decompressed content exceeds the ${MAX_DECOMPRESSED_SIZE / 1024 / 1024}&#160;MB safety limit. The data is preserved on chain and remains accessible via the raw content link.` : `The inscription declares a brotli or gzip Content-Encoding that doesn't match its actual body. The data is preserved on chain and remains accessible via the raw content link.`;
  return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
    <style>
      html, body { margin: 0; padding: 0; height: 100%; background: #131516; color: #d3d4d5; font-family: system-ui, -apple-system, sans-serif; }
      .wrap { display: flex; align-items: center; justify-content: center; height: 100%; padding: 1.5rem; box-sizing: border-box; }
      .panel { max-width: 32rem; text-align: center; }
      .panel h1 { margin: 0 0 0.6rem; font-size: 1.05rem; font-weight: 600; color: #ff9f43; }
      .panel p { margin: 0; line-height: 1.5; font-size: 0.9rem; color: #b1b3b5; }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="panel">
        <h1>${headline}</h1>
        <p>${detail}</p>
      </div>
    </div>
  </body>
</html>`;
}
async function getPreviewVideo(inscription) {
  const dataUri = await inscription.getDataUri();
  return `<!doctype html>
<html lang='en'>
  <head>
    <meta charset='utf-8'>
    <link rel='stylesheet' href='/resources/inscription-assets/preview-video.css'>
  </head>
  <body>
    <video controls loop muted autoplay>
      <source src="${dataUri}">
    </video>
  </body>
</html>`;
}
function validateJson(str) {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
}
var MAX_JSON_GROWTH = 20;
var SMALL_JSON = 1e3;
var MAX_FORMATTED_JSON = 2e6;
function indentationOf(json, indentation) {
  let depth = 0;
  let added = 0;
  let inString = false;
  for (let i = 0; i < json.length; i++) {
    const c = json[i];
    if (inString) {
      if (c === "\\") i++;
      else if (c === '"') inString = false;
    } else if (c === '"') {
      inString = true;
    } else if (c === "[" || c === "{") {
      depth++;
      added += 1 + depth * indentation;
    } else if (c === "]" || c === "}") {
      depth--;
      added += 1 + depth * indentation;
    } else if (c === ",") {
      added += 1 + depth * indentation;
    }
  }
  return added;
}
function formatJSON(jsonString, indentation = 2) {
  const parsed = JSON.parse(jsonString);
  if (jsonString.length > SMALL_JSON) {
    const added = indentationOf(jsonString, indentation);
    if (added > jsonString.length * MAX_JSON_GROWTH || jsonString.length + added > MAX_FORMATTED_JSON) {
      return jsonString;
    }
  }
  return JSON.stringify(parsed, null, indentation);
}

// ../../up/ordpool-space_ordpool-parser/src/lib/bitcoin-rpc.ts
function translateScriptPubKeyType(outputType) {
  const typeMapping = {
    "pubkey": "p2pk",
    // Pay-to-Public-Key
    "pubkeyhash": "p2pkh",
    // Pay-to-Public-Key-Hash
    "scripthash": "p2sh",
    // Pay-to-Script-Hash
    "witness_v0_keyhash": "v0_p2wpkh",
    // SegWit Pay-to-Witness-Public-Key-Hash
    "witness_v0_scripthash": "v0_p2wsh",
    // SegWit Pay-to-Witness-Script-Hash
    "witness_v1_taproot": "v1_p2tr",
    // Taproot (SegWit v1)
    "nonstandard": "nonstandard",
    // Non-standard scripts
    "multisig": "multisig",
    // Multi-signature script
    "anchor": "anchor",
    // Anchor output
    "nulldata": "op_return"
    // Unspendable metadata (OP_RETURN)
    // NOT included in translateScriptPubKeyType - will result to `unknown`
    // 'witness_unknown': 'witness_unknown' // Unknown Witness versions
  };
  return typeMapping[outputType] || "unknown";
}
function convertVerboseBlockToSimplePlus(block) {
  return block.tx.map((tx) => {
    const isCoinbase = !!tx.vin[0]?.coinbase;
    return {
      txid: tx.txid,
      locktime: tx.locktime,
      weight: tx.weight,
      fee: Math.round((tx.fee ?? 0) * 1e8),
      // should be always set for verbosity 2
      size: tx.size,
      vin: tx.vin.map((vin) => ({
        /**
         * txid:
         * - Hardcoded to zeros for coinbase transactions (Bitcoin Core/Esplora convention).
         * - For other transactions, uses the actual txid from the input.
         */
        txid: isCoinbase ? "0000000000000000000000000000000000000000000000000000000000000000" : vin.txid,
        /**
         * Witness data:
         *
         * Mempool converter uses empty array if no witness data is present.
         * We will use `undefined` to stay closer to the Esplora implementation
         */
        // witness: vin.txinwitness || [],
        witness: vin.txinwitness
        // NOT REQUIRED
        // /**
        //  * vout:
        //  * - Set to `undefined` for coinbase transactions.
        //  * - Actual vout index for regular transactions.
        //  */
        // vout: isCoinbase ? undefined : vin.vout!,
        // NOT REQUIRED
        // /**
        //  * Coinbase field:
        //  * - Included for coinbase transactions to preserve original data.
        //  */
        // coinbase: vin.coinbase || undefined,
        // NOT REQUIRED
        // /**
        //  * The script sequence number,
        //  * maximum value 4294967295 (0xFFFFFFFF) for coinbase
        //  */
        // sequence: vin.sequence,
      })),
      vout: tx.vout.map((vout) => ({
        /**
         * Value of the output in satoshis.
         */
        value: Math.round(vout.value * 1e8),
        /**
         * Hex-encoded scriptPubKey.
         */
        scriptpubkey: vout.scriptPubKey.hex,
        /**
         * Type of the scriptPubKey (e.g., p2pkh, v0_p2wpkh, etc.). esplora style
         */
        scriptpubkey_type: translateScriptPubKeyType(vout.scriptPubKey.type),
        // Mempool implementation, with addresses array -- not provided by the RPC?!
        // /**
        //  * Address associated with the scriptPubKey.
        //  * - Uses `address` if available.
        //  * - Falls back to `addresses[0]` if multiple addresses exist.
        //  * - Undefined if no address is available.
        //  */
        // scriptpubkey_address: vout.scriptPubKey.address ||
        //   (vout.scriptPubKey.addresses ? vout.scriptPubKey.addresses[0] : undefined),
        scriptpubkey_address: vout.scriptPubKey.address
      })),
      status: {
        block_hash: block.hash,
        block_height: block.height,
        block_time: block.time
      }
    };
  });
}

// ../../up/ordpool-space_ordpool-parser/src/lib/error.ts
function errString(e) {
  if (e instanceof Error) return e.message;
  try {
    return String(e);
  } catch {
    return "unknown error";
  }
}

// ../../up/ordpool-space_ordpool-parser/src/lib/sha256-stream.ts
async function sha256Stream(input) {
  const hasher = createHash("sha256");
  const reader = input.stream().getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value && value.length > 0) hasher.update(value);
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {
    }
  }
  return hasher.digest();
}
async function sha256StreamFromIterable(source) {
  const hasher = createHash("sha256");
  for await (const chunk of source) {
    if (chunk && chunk.length > 0) hasher.update(chunk);
  }
  return hasher.digest();
}

// ../../up/ordpool-space_ordpool-parser/src/src20/src20-parser.service.helper.ts
var knownKeyBurnAddresses = STAMP_BURNKEYS;
function hasKeyBurn(transaction) {
  for (const vout of transaction.vout) {
    if (vout.scriptpubkey_type === "multisig" || vout.scriptpubkey_type === "unknown") {
      for (const keyBurn of knownKeyBurnAddresses) {
        if (vout.scriptpubkey.includes(keyBurn)) {
          return true;
        }
      }
    }
  }
  return false;
}

// ../../up/ordpool-space_ordpool-parser/src/types/ordpool-flag-windows.ts
var INSCRIPTIONS = {
  first: 767430,
  source: 'ord src/chain.rs:46-48 first_inscription_height "Self::Mainnet => 767430" @ordinals/ord 5a0d2d770bac965de52763e11958d43063239c02; inscription 0 6fb976ab49dcec017f1e201e84395983204ae1a7c2abf7ced0a85d692e442799i0 in block 767430'
};
var RUNES = {
  first: 84e4,
  source: "ord crates/ordinals/src/rune.rs:50-58 first_rune_height = SUBSIDY_HALVING_INTERVAL * 4 for Network::Bitcoin (210000 * 4) @ordinals/ord 5a0d2d770bac965de52763e11958d43063239c02; first etching 2bb85f4b004be6da54f766c17c1e855187327112c231ef2ff35ebad0ea67c69e in block 840000"
};
var CAT21 = {
  first: 824205,
  source: 'cat21-ord src/chain.rs:60-66 "genesis cat (cat #0, block 824205, txid 98316dcb...ac03892)" @c8aca1d760c4af80f46cbd5c64eb542e9f76d52f (first_cat21_height 815855 there is only where the scan starts); CAT21-RARITY-SCORE.md "revealed at block 824 205"; genesis cat 98316dcb21daaa221865208fe0323616ee6dd84e6020b78bc6908e914ac03892 in block 824205'
};
var BRC20 = {
  first: 779832,
  source: 'OPI crates/opi-brc20/src/config/config.rs:18-20 FIRST_BRC20_HEIGHTS "map.insert(Network::Bitcoin, 779_832)" @bestinslot-xyz/OPI b1eea5ca18979d7b566f3136020efde791ad2f72; first deploy (ordi) b61b0172d95e266c18aea0c624db987e971a5d6d4ebc2aaed85da4642d635735i0 in block 779832'
};
var STAMPS = {
  first: 779652,
  source: 'btc_stamps indexer/src/config.py:457 "CP_STAMP_GENESIS_BLOCK: int = 779652  # block height of first valid stamp transaction on counterparty" @stampchain-io/btc_stamps b6366fd2198667884d7b5946d6979b1132c79607; stamp 0 17686488353b65b128d19031240478ba50f1387d0ea7e5f188ea7fda78ea06f4 in block 779652'
};
var SRC20 = {
  first: 788041,
  source: 'btc_stamps indexer/src/config.py:458 "CP_SRC20_GENESIS_BLOCK: int = 788041  # This initial start of SRC-20 on Counterparty" @stampchain-io/btc_stamps b6366fd2198667884d7b5946d6979b1132c79607 (BTC_SRC20_GENESIS_BLOCK 793068 at :459 is where SRC-20 without Counterparty encoding starts); first deploy (KEVIN) 23765f9bc6b87e078b1f93ed213f90b9004998336575f726e46f34ddbea5e5f3 in block 788041'
};
var ATOMICALS = {
  first: 808080,
  source: 'atomicals-electrumx electrumx/lib/coins.py:692 "ATOMICALS_ACTIVATION_HEIGHT = 808080" @atomicals/atomicals-electrumx 8df23747835c20230fc8b8097d469e7a1d97c3e0; atomical #0 (dft ATOM) 1d2f39f54320631d0432fa495a45a4f298a2ca1b18adef8e4356e327d003a694i0 in block 808081'
};
var ORDPOOL_FLAG_WINDOWS = {
  ordpool_inscription: INSCRIPTIONS,
  ordpool_inscription_mint: INSCRIPTIONS,
  ordpool_inscription_image: INSCRIPTIONS,
  ordpool_inscription_text: INSCRIPTIONS,
  ordpool_inscription_json: INSCRIPTIONS,
  ordpool_rune: RUNES,
  ordpool_rune_etch: RUNES,
  ordpool_rune_mint: RUNES,
  ordpool_rune_cenotaph: RUNES,
  ordpool_cat21: CAT21,
  ordpool_cat21_mint: CAT21,
  ordpool_brc20: BRC20,
  ordpool_brc20_deploy: BRC20,
  ordpool_brc20_mint: BRC20,
  ordpool_brc20_transfer: BRC20,
  ordpool_stamp: STAMPS,
  ordpool_stamp_image: STAMPS,
  ordpool_stamp_text: STAMPS,
  ordpool_stamp_json: STAMPS,
  ordpool_src20: SRC20,
  ordpool_src20_deploy: SRC20,
  ordpool_src20_mint: SRC20,
  ordpool_src20_transfer: SRC20,
  ordpool_src721: {
    first: 792370,
    source: 'btc_stamps indexer/src/config.py:461 "CP_SRC721_GENESIS_BLOCK: int = 792370  # block height of first SRC-721" @stampchain-io/btc_stamps b6366fd2198667884d7b5946d6979b1132c79607; first SRC-721 303f282b785e6343e4e253e64e260c2c4994c29756615f28fd714b4d1797848b in block 792370'
  },
  ordpool_src101: {
    first: 870652,
    source: 'btc_stamps indexer/src/config.py:463 "BTC_SRC101_GENESIS_BLOCK: int = 870652  # block height of first SRC-101" @stampchain-io/btc_stamps b6366fd2198667884d7b5946d6979b1132c79607; first valid SRC-101 (deploy BitNameService) 5d18994d0981c421c115bf18a1ec0047cf63c06a4c94384a560ab74d6d0552f9 in block 871022'
  },
  ordpool_counterparty: {
    first: 278270,
    source: 'counterparty-core counterparty-core/counterpartycore/lib/config.py:234 "BLOCK_FIRST_MAINNET = 278270" @CounterpartyXCP/counterparty-core 1cad18a5843bdbb58070060deaf293ef8c7b92fe; first Counterparty transaction (burn, tx_index 0) 685623401c3f5e9d2eaaf0657a50454e56a270ee7630d409e98d3bc257560098 in block 278319'
  },
  ordpool_atomical: ATOMICALS,
  ordpool_atomical_mint: ATOMICALS,
  ordpool_atomical_update: ATOMICALS,
  ordpool_atomical_image: ATOMICALS,
  ordpool_atomical_text: ATOMICALS,
  ordpool_atomical_json: ATOMICALS,
  ordpool_alkanes: {
    first: 88e4,
    source: `alkanes-rs src/network.rs:295 "pub const GENESIS_BLOCK: u64 = 880_000;" and :386-387 is_active "height >= genesis::GENESIS_BLOCK" @kungfuflex/alkanes-rs ea38c878931ff4b6dd64dd011962f2203d6e0a35 (ALK-10); no primary source names a first transaction: the first flagged in ordpool's index is 0f8b433391e245856668e8c204e0e56081677a380cadddc8ad58b6e8a411744d in block 880004 (blocks 880000-880004 scanned gaplessly on 2026-12-16)`
  },
  ordpool_labitbu: {
    first: 908072,
    last: 908196,
    source: "the collection's mint window: first and last block holding a Labitbu in ordpool's index on 2026-12-16 (10024 transactions in 79 of the 125 blocks 908072-908196, none in the four blocks on either side); the reference indexer starts looking at 908070 (LAB-02)"
  },
  ordpool_ots: {
    // ESTIMATE, not a known first commit (see `estimate`).
    first: 426994,
    estimate: "GUESS: the first OpenTimestamps calendar commit is not known. 426994 is only a lower bound: the first block of the day the calendar's commit code was written. The real first commit lies at or after it; ordpool's index holds calendar commits only from block 927277 on (2026-12-16), and the wallet walk in ordpool's ots backfill (ordpool-ots-backfill.ts) would find the real one",
    source: 'opentimestamps-server otsserver/stamper.py: calendar commits (one input, change plus OP_RETURN <32-byte root>) are written by the code added in commit 784fbe88f8126787681a5701e6f075f4ee2fd891 "Add bitcoin timestamping" (2016-08-27T08:02:32Z) @opentimestamps/opentimestamps-server; block 426994 (2016-08-27T00:00:21Z) follows block 426993 (2016-08-26T23:50:09Z); announcement petertodd.org/2016/opentimestamps-announcement (2016-09-15). The earlier hello-world timestamp 7e9f0f7d9daa2d9e51b2e22f4abe814c3f90539afa778a9bef88dc64627cb2ec in block 358391 predates the calendars and has no OP_RETURN output'
  }
};
function isMainnet(network) {
  return network === "" || network === "mainnet";
}
function isOrdpoolFlagShownAt(key, blockHeight, network) {
  const window2 = ORDPOOL_FLAG_WINDOWS[key];
  if (!window2 || !isMainnet(network)) {
    return true;
  }
  if (blockHeight === void 0 || blockHeight === null) {
    return window2.last === void 0;
  }
  return blockHeight >= window2.first && (window2.last === void 0 || blockHeight <= window2.last);
}
function ordpoolFlagsShownAt(flags, blockHeight, network) {
  let shown = flags;
  for (const key of Object.keys(ORDPOOL_FLAG_WINDOWS)) {
    if (!isOrdpoolFlagShownAt(key, blockHeight, network)) {
      shown &= ~OrdpoolTransactionFlags[key];
    }
  }
  return shown;
}

// ../../up/ordpool-space_ordpool-parser/src/lib/keccak256.ts
var MASK_64 = (1n << 64n) - 1n;
var ROUND_CONSTANTS = [
  0x0000000000000001n,
  0x0000000000008082n,
  0x800000000000808an,
  0x8000000080008000n,
  0x000000000000808bn,
  0x0000000080000001n,
  0x8000000080008081n,
  0x8000000000008009n,
  0x000000000000008an,
  0x0000000000000088n,
  0x0000000080008009n,
  0x000000008000000an,
  0x000000008000808bn,
  0x800000000000008bn,
  0x8000000000008089n,
  0x8000000000008003n,
  0x8000000000008002n,
  0x8000000000000080n,
  0x000000000000800an,
  0x800000008000000an,
  0x8000000080008081n,
  0x8000000000008080n,
  0x0000000080000001n,
  0x8000000080008008n
];
var ROTATIONS = [
  0,
  1,
  62,
  28,
  27,
  36,
  44,
  6,
  55,
  20,
  3,
  10,
  43,
  25,
  39,
  41,
  45,
  15,
  21,
  8,
  18,
  2,
  61,
  56,
  14
];
function rotl64(value, shift) {
  if (shift === 0) {
    return value;
  }
  const s = BigInt(shift);
  return (value << s | value >> 64n - s) & MASK_64;
}
function keccakF1600(state) {
  const c = new Array(5);
  const b = new Array(25);
  for (let round = 0; round < 24; round++) {
    for (let x = 0; x < 5; x++) {
      c[x] = state[x] ^ state[x + 5] ^ state[x + 10] ^ state[x + 15] ^ state[x + 20];
    }
    for (let x = 0; x < 5; x++) {
      const d = c[(x + 4) % 5] ^ rotl64(c[(x + 1) % 5], 1);
      for (let y = 0; y < 25; y += 5) {
        state[x + y] ^= d;
      }
    }
    for (let x = 0; x < 5; x++) {
      for (let y = 0; y < 5; y++) {
        b[y + 5 * ((2 * x + 3 * y) % 5)] = rotl64(state[x + 5 * y], ROTATIONS[x + 5 * y]);
      }
    }
    for (let x = 0; x < 5; x++) {
      for (let y = 0; y < 25; y += 5) {
        state[x + y] = b[x + y] ^ ~b[(x + 1) % 5 + y] & MASK_64 & b[(x + 2) % 5 + y];
      }
    }
    state[0] ^= ROUND_CONSTANTS[round];
  }
}
function keccak256(message) {
  const rate = 136;
  const paddedLength = (Math.floor(message.length / rate) + 1) * rate;
  const padded = new Uint8Array(paddedLength);
  padded.set(message, 0);
  padded[message.length] ^= 1;
  padded[paddedLength - 1] ^= 128;
  const state = new Array(25).fill(0n);
  for (let offset = 0; offset < paddedLength; offset += rate) {
    for (let lane = 0; lane < rate / 8; lane++) {
      let value = 0n;
      for (let i = 7; i >= 0; i--) {
        value = value << 8n | BigInt(padded[offset + lane * 8 + i]);
      }
      state[lane] ^= value;
    }
    keccakF1600(state);
  }
  const out = new Uint8Array(32);
  for (let lane = 0; lane < 4; lane++) {
    let value = state[lane];
    for (let i = 0; i < 8; i++) {
      out[lane * 8 + i] = Number(value & 0xffn);
      value >>= 8n;
    }
  }
  return out;
}

// ../../up/ordpool-space_ordpool-parser/src/lib/ripemd160.ts
function rotl32(x, n) {
  return (x << n | x >>> 32 - n) >>> 0;
}
function f(j, x, y, z) {
  if (j < 16) return (x ^ y ^ z) >>> 0;
  if (j < 32) return (x & y | ~x & z) >>> 0;
  if (j < 48) return ((x | ~y) ^ z) >>> 0;
  if (j < 64) return (x & z | y & ~z) >>> 0;
  return (x ^ (y | ~z)) >>> 0;
}
var K2 = [0, 1518500249, 1859775393, 2400959708, 2840853838];
var KP = [1352829926, 1548603684, 1836072691, 2053994217, 0];
var R = [
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  7,
  4,
  13,
  1,
  10,
  6,
  15,
  3,
  12,
  0,
  9,
  5,
  2,
  14,
  11,
  8,
  3,
  10,
  14,
  4,
  9,
  15,
  8,
  1,
  2,
  7,
  0,
  6,
  13,
  11,
  5,
  12,
  1,
  9,
  11,
  10,
  0,
  8,
  12,
  4,
  13,
  3,
  7,
  15,
  14,
  5,
  6,
  2,
  4,
  0,
  5,
  9,
  7,
  12,
  2,
  10,
  14,
  1,
  3,
  8,
  11,
  6,
  15,
  13
];
var RP = [
  5,
  14,
  7,
  0,
  9,
  2,
  11,
  4,
  13,
  6,
  15,
  8,
  1,
  10,
  3,
  12,
  6,
  11,
  3,
  7,
  0,
  13,
  5,
  10,
  14,
  15,
  8,
  12,
  4,
  9,
  1,
  2,
  15,
  5,
  1,
  3,
  7,
  14,
  6,
  9,
  11,
  8,
  12,
  2,
  10,
  0,
  4,
  13,
  8,
  6,
  4,
  1,
  3,
  11,
  15,
  0,
  5,
  12,
  2,
  13,
  9,
  7,
  10,
  14,
  12,
  15,
  10,
  4,
  1,
  5,
  8,
  7,
  6,
  2,
  13,
  14,
  0,
  3,
  9,
  11
];
var S = [
  11,
  14,
  15,
  12,
  5,
  8,
  7,
  9,
  11,
  13,
  14,
  15,
  6,
  7,
  9,
  8,
  7,
  6,
  8,
  13,
  11,
  9,
  7,
  15,
  7,
  12,
  15,
  9,
  11,
  7,
  13,
  12,
  11,
  13,
  6,
  7,
  14,
  9,
  13,
  15,
  14,
  8,
  13,
  6,
  5,
  12,
  7,
  5,
  11,
  12,
  14,
  15,
  14,
  15,
  9,
  8,
  9,
  14,
  5,
  6,
  8,
  6,
  5,
  12,
  9,
  15,
  5,
  11,
  6,
  8,
  13,
  12,
  5,
  12,
  13,
  14,
  11,
  8,
  5,
  6
];
var SP = [
  8,
  9,
  9,
  11,
  13,
  15,
  15,
  5,
  7,
  7,
  8,
  11,
  14,
  14,
  12,
  6,
  9,
  13,
  15,
  7,
  12,
  8,
  9,
  11,
  7,
  7,
  12,
  7,
  6,
  15,
  13,
  11,
  9,
  7,
  15,
  11,
  8,
  6,
  6,
  14,
  12,
  13,
  5,
  14,
  13,
  13,
  7,
  5,
  15,
  5,
  8,
  11,
  14,
  14,
  6,
  14,
  6,
  9,
  12,
  9,
  12,
  5,
  15,
  8,
  8,
  5,
  12,
  9,
  12,
  5,
  14,
  6,
  8,
  13,
  6,
  5,
  15,
  13,
  11,
  11
];
function processBlock(state, block) {
  let aa = state[0], bb = state[1], cc = state[2], dd = state[3], ee = state[4];
  let aap = state[0], bbp = state[1], ccp = state[2], ddp = state[3], eep = state[4];
  for (let j = 0; j < 80; j++) {
    const round = j / 16 | 0;
    let t2 = aa + f(j, bb, cc, dd) + block[R[j]] + K2[round] >>> 0;
    t2 = rotl32(t2, S[j]) + ee >>> 0;
    aa = ee;
    ee = dd;
    dd = rotl32(cc, 10);
    cc = bb;
    bb = t2;
    let tp = aap + f(79 - j, bbp, ccp, ddp) + block[RP[j]] + KP[round] >>> 0;
    tp = rotl32(tp, SP[j]) + eep >>> 0;
    aap = eep;
    eep = ddp;
    ddp = rotl32(ccp, 10);
    ccp = bbp;
    bbp = tp;
  }
  const t = state[1] + cc + ddp >>> 0;
  state[1] = state[2] + dd + eep >>> 0;
  state[2] = state[3] + ee + aap >>> 0;
  state[3] = state[4] + aa + bbp >>> 0;
  state[4] = state[0] + bb + ccp >>> 0;
  state[0] = t;
}
function ripemd160(message) {
  const state = new Uint32Array([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
  const bitLen = BigInt(message.length) * 8n;
  const padLen = message.length % 64 < 56 ? 56 - message.length % 64 : 120 - message.length % 64;
  const padded = new Uint8Array(message.length + padLen + 8);
  padded.set(message, 0);
  padded[message.length] = 128;
  const dv = new DataView(padded.buffer);
  dv.setUint32(padded.length - 8, Number(bitLen & 0xffffffffn), true);
  dv.setUint32(padded.length - 4, Number(bitLen >> 32n) & 4294967295, true);
  const block = new Uint32Array(16);
  for (let off = 0; off < padded.length; off += 64) {
    for (let i = 0; i < 16; i++) {
      block[i] = padded[off + i * 4] | padded[off + i * 4 + 1] << 8 | padded[off + i * 4 + 2] << 16 | padded[off + i * 4 + 3] << 24;
    }
    processBlock(state, block);
  }
  const out = new Uint8Array(20);
  const odv = new DataView(out.buffer);
  odv.setUint32(0, state[0], true);
  odv.setUint32(4, state[1], true);
  odv.setUint32(8, state[2], true);
  odv.setUint32(12, state[3], true);
  odv.setUint32(16, state[4], true);
  return out;
}

// ../../up/ordpool-space_ordpool-parser/src/ots/ots-parser.service.ts
var MAX_VARUINT_BYTES = 9;
var MAX_ATTESTATION_HEIGHT = 2 ** 32 - 1;
function readAttestationHeight(r) {
  const height = r.readVaruint();
  if (height > MAX_ATTESTATION_HEIGHT) {
    throw new Error(`OTS: block height too large; ${height} > ${MAX_ATTESTATION_HEIGHT}`);
  }
  return height;
}
var MAX_OP_LENGTH = 4096;
var MAX_HEXLIFY_LENGTH = MAX_OP_LENGTH / 2;
var OtsReader = class {
  constructor(bytes) {
    this.bytes = bytes;
  }
  offset = 0;
  remaining() {
    return this.bytes.length - this.offset;
  }
  isAtEnd() {
    return this.offset >= this.bytes.length;
  }
  readByte() {
    if (this.offset >= this.bytes.length) throw new Error("OTS: unexpected EOF (byte)");
    return this.bytes[this.offset++];
  }
  readBytes(n) {
    if (this.offset + n > this.bytes.length) throw new Error(`OTS: unexpected EOF (read ${n} bytes)`);
    const out = this.bytes.subarray(this.offset, this.offset + n);
    this.offset += n;
    return out;
  }
  /**
   * LEB128 unsigned varint of at most 9 bytes, as python-opentimestamps reads
   * it (`MAX_VARUINT_BYTES = 9`, core/serialize.py:195-208). Accumulated with
   * multiplication, not 32-bit bit operators, so values at or above 2^32 are
   * read as themselves instead of wrapping. Above 2^53 a JS number loses
   * precision; every caller bounds the value far below that (lengths by
   * their max, heights by `MAX_ATTESTATION_HEIGHT`).
   */
  readVaruint() {
    let value = 0;
    let factor = 1;
    for (let i = 0; i < MAX_VARUINT_BYTES; i++) {
      const b = this.readByte();
      value += (b & 127) * factor;
      if ((b & 128) === 0) {
        return value;
      }
      factor *= 128;
    }
    throw new Error(`OTS: varuint exceeds ${MAX_VARUINT_BYTES} bytes`);
  }
  readVarbytes(maxLen = 8192) {
    const len = this.readVaruint();
    if (len > maxLen) throw new Error(`OTS: varbytes length ${len} > max ${maxLen}`);
    return this.readBytes(len);
  }
  expectMagic(magic) {
    const got = this.readBytes(magic.length);
    for (let i = 0; i < magic.length; i++) {
      if (got[i] !== magic[i]) {
        throw new Error("OTS: bad magic header (not a .ots file)");
      }
    }
  }
};
var OTS_HEADER_MAGIC = new Uint8Array([
  0,
  79,
  112,
  101,
  110,
  84,
  105,
  109,
  101,
  115,
  116,
  97,
  109,
  112,
  115,
  0,
  0,
  80,
  114,
  111,
  111,
  102,
  0,
  191,
  137,
  226,
  232,
  132,
  232,
  146,
  148
]);
var MAJOR_VERSION = 1;
var SHA256_FILE_HASH_TAG = 8;
function looksLikeOts(bytes) {
  if (bytes.length < OTS_HEADER_MAGIC.length) return false;
  for (let i = 0; i < OTS_HEADER_MAGIC.length; i++) {
    if (bytes[i] !== OTS_HEADER_MAGIC[i]) return false;
  }
  return true;
}
function assembleOtsFile(fileHash, subtrees) {
  if (subtrees.length === 0) throw new Error("assembleOtsFile: at least one subtree required");
  let total = OTS_HEADER_MAGIC.length + 1 + 1 + fileHash.length;
  for (let i = 0; i < subtrees.length; i++) {
    total += subtrees[i].length + (i < subtrees.length - 1 ? 1 : 0);
  }
  const out = new Uint8Array(total);
  let p = 0;
  out.set(OTS_HEADER_MAGIC, p);
  p += OTS_HEADER_MAGIC.length;
  out[p++] = MAJOR_VERSION;
  out[p++] = SHA256_FILE_HASH_TAG;
  out.set(fileHash, p);
  p += fileHash.length;
  for (let i = 0; i < subtrees.length; i++) {
    if (i < subtrees.length - 1) out[p++] = 255;
    out.set(subtrees[i], p);
    p += subtrees[i].length;
  }
  return out;
}
function sliceOpsBeforeAttestation(body) {
  const r = new OtsReader(body);
  while (!r.isAtEnd()) {
    const opStart = body.length - r.remaining();
    const tag = r.readByte();
    if (tag === 0) return body.slice(0, opStart);
    if (tag === 255) throw new Error("OTS body has unexpected continuation");
    if (tag === 240 || tag === 241) {
      r.readVarbytes(MAX_OP_LENGTH);
    }
  }
  throw new Error("OTS body has no attestation marker");
}
var OP_TAG = {
  sha1: 2,
  ripemd160: 3,
  sha256: 8,
  keccak256: 103,
  append: 240,
  prepend: 241,
  reverse: 242,
  hexlify: 243
};
var ATTESTATION_TAG = {
  pending: "83dfe30d2ef90c8e",
  bitcoin: "0588960d73d71901",
  litecoin: "06869a0d73d71b45",
  ethereum: "30fe8087b5c7ead7"
  // dubious but documented
};
var DIGEST_LEN = {
  [OP_TAG.sha1]: 20,
  [OP_TAG.ripemd160]: 20,
  [OP_TAG.sha256]: 32,
  [OP_TAG.keccak256]: 32
};
var MAX_RECURSION = 256;
function tagToFileHashAlgo(tag) {
  switch (tag) {
    case OP_TAG.sha1:
      return "sha1";
    case OP_TAG.ripemd160:
      return "ripemd160";
    case OP_TAG.sha256:
      return "sha256";
    case OP_TAG.keccak256:
      return "keccak256";
    default:
      throw new Error(`OTS: unknown file-hash op tag 0x${tag.toString(16).padStart(2, "0")}`);
  }
}
function readOp(r, tag) {
  switch (tag) {
    case OP_TAG.sha1:
      return { kind: "sha1" };
    case OP_TAG.ripemd160:
      return { kind: "ripemd160" };
    case OP_TAG.sha256:
      return { kind: "sha256" };
    case OP_TAG.keccak256:
      return { kind: "keccak256" };
    case OP_TAG.reverse:
      return { kind: "reverse" };
    case OP_TAG.hexlify:
      return { kind: "hexlify" };
    case OP_TAG.append:
      return { kind: "append", arg: new Uint8Array(r.readVarbytes(MAX_OP_LENGTH)) };
    case OP_TAG.prepend:
      return { kind: "prepend", arg: new Uint8Array(r.readVarbytes(MAX_OP_LENGTH)) };
    default:
      throw new Error(`OTS: unknown op tag 0x${tag.toString(16).padStart(2, "0")}`);
  }
}
function readAttestation(r) {
  const tagBytes = r.readBytes(8);
  const tagHex = bytesToHex(tagBytes);
  const payload = new Uint8Array(r.readVarbytes());
  switch (tagHex) {
    case ATTESTATION_TAG.bitcoin: {
      const sub = new OtsReader(payload);
      const height = readAttestationHeight(sub);
      return { kind: "bitcoin", height };
    }
    case ATTESTATION_TAG.litecoin: {
      const sub = new OtsReader(payload);
      const height = readAttestationHeight(sub);
      return { kind: "litecoin", height };
    }
    case ATTESTATION_TAG.ethereum: {
      const sub = new OtsReader(payload);
      const height = readAttestationHeight(sub);
      return { kind: "ethereum", height };
    }
    case ATTESTATION_TAG.pending: {
      const sub = new OtsReader(payload);
      const uriBytes = sub.readVarbytes();
      const uri = new TextDecoder("utf-8").decode(uriBytes);
      return { kind: "pending", uri };
    }
    default:
      return { kind: "unknown", tag: tagHex, payload };
  }
}
async function applyOp(op, msg) {
  const maxMessage = op.kind === "hexlify" ? MAX_HEXLIFY_LENGTH : MAX_OP_LENGTH;
  if (msg.length > maxMessage) {
    throw new Error(`OTS: message too long for ${op.kind}; ${msg.length} > ${maxMessage}`);
  }
  const result = await computeOp(op, msg);
  if (result.length > MAX_OP_LENGTH) {
    throw new Error(`OTS: result of ${op.kind} too long; ${result.length} > ${MAX_OP_LENGTH}`);
  }
  return result;
}
async function computeOp(op, msg) {
  switch (op.kind) {
    case "sha256": {
      const buf = await crypto.subtle.digest("SHA-256", msg);
      return new Uint8Array(buf);
    }
    case "sha1": {
      const buf = await crypto.subtle.digest("SHA-1", msg);
      return new Uint8Array(buf);
    }
    case "ripemd160":
      return ripemd160(msg);
    case "keccak256":
      return keccak256(msg);
    case "reverse": {
      const out = new Uint8Array(msg.length);
      for (let i = 0; i < msg.length; i++) out[i] = msg[msg.length - 1 - i];
      return out;
    }
    case "hexlify": {
      const hex = bytesToHex(msg);
      return new TextEncoder().encode(hex);
    }
    case "append": {
      const out = new Uint8Array(msg.length + op.arg.length);
      out.set(msg, 0);
      out.set(op.arg, msg.length);
      return out;
    }
    case "prepend": {
      const out = new Uint8Array(op.arg.length + msg.length);
      out.set(op.arg, 0);
      out.set(msg, op.arg.length);
      return out;
    }
  }
}
async function readNode(r, msg, depth) {
  if (depth > MAX_RECURSION) throw new Error("OTS: tree recursion limit exceeded");
  const node = { msg, attestations: [], children: [] };
  const handleOne = async (tag2) => {
    if (tag2 === 0) {
      node.attestations.push(readAttestation(r));
    } else {
      const op = readOp(r, tag2);
      const childMsg = await applyOp(op, msg);
      const childNode = await readNode(r, childMsg, depth + 1);
      node.children.push({ op, node: childNode });
    }
  };
  let tag = r.readByte();
  while (tag === 255) {
    await handleOne(r.readByte());
    tag = r.readByte();
  }
  await handleOne(tag);
  return node;
}
async function parseOtsFile(bytes) {
  const r = new OtsReader(bytes);
  r.expectMagic(OTS_HEADER_MAGIC);
  const major = r.readByte();
  if (major !== MAJOR_VERSION) {
    throw new Error(`OTS: unsupported major version ${major}; expected ${MAJOR_VERSION}`);
  }
  const fileHashTag = r.readByte();
  const fileHashAlgo = tagToFileHashAlgo(fileHashTag);
  const digestLen = DIGEST_LEN[fileHashTag];
  const fileHash = new Uint8Array(r.readBytes(digestLen));
  const root = await readNode(r, fileHash, 0);
  if (!r.isAtEnd()) {
    throw new Error(`OTS: ${r.remaining()} trailing bytes after timestamp tree`);
  }
  return { fileHashAlgo, fileHash, root };
}
function collectBitcoinAttestations(file) {
  const out = [];
  const visit = (node) => {
    for (const att of node.attestations) {
      if (att.kind === "bitcoin") {
        out.push({ blockheight: att.height, expectedMerkleRoot: node.msg });
      }
    }
    for (const c of node.children) visit(c.node);
  };
  visit(file.root);
  return out;
}
async function parseAndCollectBitcoinAttestations(bytes) {
  return collectBitcoinAttestations(await parseOtsFile(bytes));
}

// ../../up/ordpool-space_ordpool-parser/src/ots/merkle-math.ts
function estimatedBatchSize(depth) {
  return {
    min: (1n << BigInt(depth - 1)) + 1n,
    max: 1n << BigInt(depth)
  };
}
function computeMerkleMath(file) {
  const out = [];
  const pathOps = [];
  const subtreeCount = Math.max(1, file.root.children.length);
  const visit = (node, subtreeIndex) => {
    for (const att of node.attestations) {
      if (att.kind === "bitcoin") {
        out.push(buildMath(att, node.msg, pathOps.slice(), subtreeIndex, subtreeCount));
      }
    }
    for (const c of node.children) {
      pathOps.push(opToPathOp(c.op));
      visit(c.node, subtreeIndex);
      pathOps.pop();
    }
  };
  for (const att of file.root.attestations) {
    if (att.kind === "bitcoin") {
      out.push(buildMath(att, file.root.msg, [], 0, subtreeCount));
    }
  }
  for (let i = 0; i < file.root.children.length; i++) {
    const c = file.root.children[i];
    pathOps.push(opToPathOp(c.op));
    visit(c.node, i);
    pathOps.pop();
  }
  return out;
}
function opToPathOp(op) {
  switch (op.kind) {
    case "append":
      return { kind: "append", payloadBytes: op.arg.length };
    case "prepend":
      return { kind: "prepend", payloadBytes: op.arg.length };
    default:
      return { kind: op.kind };
  }
}
var HASH_OP_KINDS = /* @__PURE__ */ new Set(["sha1", "ripemd160", "sha256", "keccak256"]);
function isHashOp(op) {
  return HASH_OP_KINDS.has(op.kind);
}
function buildMath(att, attNodeMsg, pathOps, subtreeIndex, subtreeCount) {
  let hashRoundCount = 0;
  let proofPayloadBytes = 0;
  for (const op of pathOps) {
    if (op.kind === "append" || op.kind === "prepend") proofPayloadBytes += op.payloadBytes;
    else if (isHashOp(op)) hashRoundCount++;
  }
  const bitcoinPeel = peelTreeLevels(
    pathOps,
    pathOps.length,
    /* sha256RoundsPerLevel */
    2
  );
  const calendarEnd = findCalendarTail(pathOps, bitcoinPeel.remaining);
  const calendarPeel = calendarEnd === -1 ? null : peelTreeLevels(
    pathOps,
    calendarEnd,
    /* sha256RoundsPerLevel */
    1
  );
  return {
    blockheight: att.height,
    subtreeIndex,
    subtreeCount,
    merkleRootInternal: attNodeMsg,
    pathOps,
    hashRoundCount,
    proofPayloadBytes,
    calendar: calendarPeel && calendarPeel.depth > 0 ? { depth: calendarPeel.depth, leafIndex: calendarPeel.leafIndex } : null,
    bitcoin: bitcoinPeel.depth > 0 ? { depth: bitcoinPeel.depth, leafIndex: bitcoinPeel.leafIndex } : null
  };
}
function peelTreeLevels(pathOps, end, sha256RoundsPerLevel) {
  const levelSize = 1 + sha256RoundsPerLevel;
  let i = end;
  let depth = 0;
  let leafIndex = 0n;
  while (i >= levelSize) {
    let allSha = true;
    for (let k = 0; k < sha256RoundsPerLevel; k++) {
      if (pathOps[i - 1 - k].kind !== "sha256") {
        allSha = false;
        break;
      }
    }
    if (!allSha) break;
    const sib = pathOps[i - levelSize];
    if (sib.kind !== "append" && sib.kind !== "prepend") break;
    if (sib.payloadBytes !== 32) break;
    const bit = sib.kind === "prepend" ? 1n : 0n;
    leafIndex = leafIndex << 1n | bit;
    depth++;
    i -= levelSize;
  }
  return { depth, leafIndex, remaining: i };
}
function findCalendarTail(pathOps, after) {
  let i = after;
  while (i >= 2) {
    const last = pathOps[i - 1];
    const beforeLast = pathOps[i - 2];
    if (last.kind === "sha256" && (beforeLast.kind === "append" || beforeLast.kind === "prepend") && beforeLast.payloadBytes === 32) {
      return i;
    }
    i -= 1;
  }
  return -1;
}

// ../../up/ordpool-space_ordpool-parser/src/ots/ots-calendars.ts
var DEFAULT_OTS_CALENDARS = Object.freeze([
  Object.freeze({ nickname: "alice", url: "https://alice.btc.calendar.opentimestamps.org" }),
  Object.freeze({ nickname: "bob", url: "https://bob.btc.calendar.opentimestamps.org" }),
  Object.freeze({ nickname: "finney", url: "https://finney.calendar.eternitywall.com" }),
  Object.freeze({ nickname: "catallaxy", url: "https://btc.calendar.catallaxy.com" })
]);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ALKANES_GENESIS_HEIGHT,
  ALKANES_PROTOCOL_TAG,
  ALKANE_SELECTOR_COLLECT_FEES,
  ALKANE_SELECTOR_INITIALIZE,
  ALKANE_SELECTOR_LABELS,
  ALKANE_SELECTOR_MINT,
  ALKANE_SELECTOR_NAME,
  ALKANE_SELECTOR_SYMBOL,
  ALKANE_SELECTOR_TOTAL_SUPPLY,
  ALKANE_SELECTOR_UPGRADE,
  ATOMICALS_ACTIVATION_HEIGHT,
  ATOMICAL_OPERATION_LABELS,
  AlkanesParserService,
  Arc4,
  AtomicalParserService,
  BRC20_FIRST_HEIGHT,
  BRC20_PROG_PHASE_ONE_HEIGHT,
  BRC20_SELF_MINT_HEIGHT,
  BTC_SRC101_IMG_OPTIONAL_BLOCK,
  BURN_END_MAINNET,
  BURN_START_MAINNET,
  CATEGORIES,
  CATEGORY_RANGES,
  CBOR,
  CP_CORRECT_TRANSACTION_FEE_BLOCK,
  CP_MULTISIG_ADDRESSES_BLOCK,
  CP_P2SH_ADDRESSES_BLOCK,
  CP_P2SH_DISABLED_BLOCK,
  CP_P2SH_ENCODING_BLOCK,
  CP_SEGWIT_BLOCK,
  CP_TAPROOT_SUPPORT_BLOCK,
  Cat21ParserService,
  CounterpartyParserService,
  DEFAULT_OTS_CALENDARS,
  DigitalArtifactAnalyserService,
  DigitalArtifactType,
  DigitalArtifactsParserService,
  HSLToRGB,
  Hash,
  INVALID_BTC_STAMP_SUFFIX,
  INVALID_COMPRESSED_DATA_MESSAGE,
  InscriptionParserService,
  InscriptionPreviewService,
  LABITBU_FIRST_HEIGHT,
  LabitbuParserService,
  MAX_DECOMPRESSED_SIZE,
  MAX_DECOMPRESSED_SIZE_MESSAGE,
  MondrianLayout,
  MooncatParser,
  NULL_VALUE,
  OPS_BY_NAME,
  OP_0,
  OP_1NEGATE,
  OP_ENDIF,
  OP_FALSE,
  OP_IF,
  OP_PUSHBYTES_3,
  OP_PUSHBYTES_4,
  OP_PUSHDATA1,
  OP_PUSHDATA2,
  OP_PUSHDATA4,
  OP_PUSHNUM_1,
  OP_PUSHNUM_10,
  OP_PUSHNUM_11,
  OP_PUSHNUM_12,
  OP_PUSHNUM_13,
  OP_PUSHNUM_14,
  OP_PUSHNUM_15,
  OP_PUSHNUM_16,
  OP_PUSHNUM_2,
  OP_PUSHNUM_3,
  OP_PUSHNUM_4,
  OP_PUSHNUM_5,
  OP_PUSHNUM_6,
  OP_PUSHNUM_7,
  OP_PUSHNUM_8,
  OP_PUSHNUM_9,
  OP_RESERVED,
  OP_RETURN,
  ORDPOOL_FLAG_WINDOWS,
  OTS_HEADER_MAGIC,
  OrdpoolTransactionFlags,
  PROTOCOL_ID_HEX,
  RGBToHSL,
  RGBToHex,
  RuneFlaw,
  RuneParserService,
  STAMP_BURNKEYS,
  STAMP_HEIGHTS,
  STAMP_MIME_HEIGHTS,
  Src20ParserService,
  StampParserService,
  TRAIT_COUNT_ATTR,
  UNSPENDABLE_MAINNET_SCRIPTPUBKEY,
  asmToHex,
  assembleOtsFile,
  assertEsploraShape,
  bigEndianBytesToNumber,
  binaryStringToBase64,
  brc20DeployAttemptsToCompact,
  brotliDecode,
  brotliDecodeUint8Array,
  bytesToBase64,
  bytesToBinaryString,
  bytesToDataUri,
  bytesToHex,
  bytesToStrictUnicodeString,
  bytesToUnicodeString,
  classifyStamp,
  classifyStampMime,
  collectBitcoinAttestations,
  commitmentHasAtLeast6Confirmations,
  compactColorsToTraits,
  compactToBrc20DeployAttempts,
  compactToMinimalCat21Mints,
  compactToMintActivity,
  compactToRuneEtchAttempts,
  compactToSrc20DeployAttempts,
  computeMerkleMath,
  concatUint8Arrays,
  concatenateMultisigPubkeys,
  constructCat21Mint,
  contructRuneEtchAttempt,
  convertToActivities,
  convertVerboseBlockToSimplePlus,
  counterpartyAssetName,
  createCatHash,
  createHash,
  decodeCellpack,
  decodeDataURI,
  decodeProtostoneU128Stream,
  decodeProtostones,
  decryptStampMultisig,
  deriveCategory,
  deriveDarkPalette,
  derivePalette,
  detectMimeType,
  detectStampFileType,
  detectTransactionShape,
  errString,
  estimatedBatchSize,
  extractAtomicalEnvelope,
  extractAtomicalEnvelopeFromWitness,
  extractAtomicalOperation,
  extractAtomicalOperationFromWitness,
  extractInscriptionId,
  extractLabitbuImage,
  extractPointer,
  extractPubkeys,
  extractPubkeysRaw,
  extractSrcOlgaData,
  feeRateToColor,
  findEnvelopeMarks,
  formatJSON,
  generativeColorPalette,
  getArtifactTypeMap,
  getBrc20Flaws,
  getCatColorCategory,
  getDecodedContent,
  getEmptyInscriptionSizeAggregate,
  getEmptyStats,
  getFirstInscriptionHeight,
  getKnownFieldValue,
  getKnownFieldValues,
  getNextAtomicalMark,
  getPreviewKind,
  getSrc101Flaws,
  getSrc20Flaws,
  getSrc721Flaws,
  getTapscriptElement,
  getUnlockedRuneNameRange,
  gzipDecode,
  hasAlkanesProtostone,
  hasAtomical,
  hasInscription,
  hasKeyBurn,
  hasLabitbu,
  hexToBytes,
  hueToColorCategory,
  isActiveAt,
  isAlkanesActive,
  isBrc20ContentType,
  isDecodeFailureSentinel,
  isFlagSet,
  isFlagSetOnTransaction,
  isImageContentType,
  isLabitbuRange,
  isLegitimateHtml,
  isOrdpoolFlagShownAt,
  isReservedRuneName,
  isRuneNameUnlocked,
  isRunestone,
  isStampJavascript,
  isStringInArrayOfStrings,
  isTaprootPrevoutType,
  isUncommonGoodsMint,
  isValidBrc20Amount,
  isValidInscriptionId,
  isValidRuneName,
  isValidTxid,
  knownFields,
  knownKeyBurnAddresses,
  littleEndianBytesToBigInt,
  littleEndianBytesToNumber,
  logTxSize,
  looksLikeOts,
  map,
  mapMessageType,
  measureInscriptionSize,
  minimalCat21MintsToCompact,
  mintActivityToCompact,
  ordpoolFlagsShownAt,
  parseAndCollectBitcoinAttestations,
  parseBitmapHeight,
  parseBrc20Content,
  parseBrc20Inscription,
  parseCounterpartyOutputs,
  parseJsonObject,
  parseOtsFile,
  parseScript,
  parseSrc101Content,
  parseSrc20Content,
  parseSrc721Content,
  parseVout,
  protocolFieldToBytes,
  protostoneProtocolTags,
  pythonJsonLoads,
  pythonLstrip,
  pythonStrip,
  pythonUtf8Decode,
  pythonUtf8DecodeIgnore,
  readBytes,
  readCpIssuanceOutputs,
  readInstruction,
  readPushdata,
  removeSpacers,
  renderBitmapSvg,
  rendersDirectly,
  runeEtchAttemptsToCompact,
  sanitizeU128,
  sanitizeU64,
  sanitizeU8,
  scoreAndRank,
  sha256Hash,
  sha256Stream,
  sha256StreamFromIterable,
  sliceOpsBeforeAttestation,
  someVinWitness,
  src20DeployAttemptsToCompact,
  traitsToCompactColors,
  translateScriptPubKeyType,
  tryDecodeRunestone,
  tryDetectBurn,
  txSatsToSizes,
  unicodeStringToBytes,
  validateJson,
  validateRuneEtchingSpec,
  walkProtostones
});
