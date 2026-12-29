/**
 * ============================================================================
 *  GERADOR DE PIX (BR CODE / EMVCo) + QR CODE SVG PURO (ZERO DEPENDÊNCIAS)
 * ============================================================================
 *  - Gera payload Pix oficial compatível com o padrão do Banco Central (BCB).
 *  - Gera QR Code ISO/IEC 18004 (versões 1 a 14, correção de erro nível M,
 *    modo Byte), com Reed-Solomon completo e escolha automática de máscara.
 * ============================================================================
 */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
   * 1. GERADOR DE PAYLOAD PIX (BR CODE - EMVCo)
   * ------------------------------------------------------------------------ */

  function sanitizeAscii(str, maxLen, toUpper) {
    var clean = String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\x20-\x7E]/g, "")
      .trim();
    if (toUpper) clean = clean.toUpperCase();
    return clean.slice(0, maxLen);
  }

  function formatTLV(id, value) {
    var str = String(value);
    var len = str.length;
    if (len > 99) {
      str = str.slice(0, 99);
      len = 99;
    }
    return id + (len < 10 ? "0" : "") + len + str;
  }

  function crc16CCITT(payload) {
    var crc = 0xffff;
    for (var i = 0; i < payload.length; i++) {
      crc ^= payload.charCodeAt(i) << 8;
      for (var bit = 0; bit < 8; bit++) {
        if ((crc & 0x8000) !== 0) {
          crc = ((crc << 1) ^ 0x1021) & 0xffff;
        } else {
          crc = (crc << 1) & 0xffff;
        }
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }

  function generatePixPayload(options) {
    var chave = String(options.chave || "").trim();
    var titular = sanitizeAscii(options.titular || "ANFITRIOES", 25, true) || "ANFITRIOES";
    var cidade = sanitizeAscii(options.cidade || "BRASIL", 15, true) || "BRASIL";
    var descricao = sanitizeAscii(options.descricao || "", 35, false);
    var txid = sanitizeAscii(options.txid || "***", 25, false).replace(/\s+/g, "") || "***";
    var valorNum = typeof options.valor === "number" ? options.valor : parseFloat(options.valor);

    // Merchant Account Information (Tag 26)
    var gui = formatTLV("00", "br.gov.bcb.pix");
    var keyField = formatTLV("01", chave);
    var descField = descricao ? formatTLV("02", descricao) : "";
    // Tag 26 total content must be <= 99 chars
    var maiContent = gui + keyField + descField;
    if (maiContent.length > 99) {
      var availableDesc = 99 - (gui.length + keyField.length) - 4;
      descField = availableDesc > 0 ? formatTLV("02", descricao.slice(0, availableDesc)) : "";
      maiContent = gui + keyField + descField;
    }

    var payload = "";
    payload += formatTLV("00", "01"); // Payload Format Indicator
    payload += formatTLV("26", maiContent); // Merchant Account Information (Pix)
    payload += formatTLV("52", "0000"); // Merchant Category Code
    payload += formatTLV("53", "986"); // Currency: BRL

    if (!isNaN(valorNum) && valorNum > 0) {
      payload += formatTLV("54", valorNum.toFixed(2));
    }

    payload += formatTLV("58", "BR"); // Country Code
    payload += formatTLV("59", titular); // Merchant Name
    payload += formatTLV("60", cidade); // Merchant City
    payload += formatTLV("62", formatTLV("05", txid)); // Additional Data Field (txid)
    payload += "6304"; // CRC16 header

    return payload + crc16CCITT(payload);
  }

  /* --------------------------------------------------------------------------
   * 2. GERADOR DE QR CODE ISO/IEC 18004 (VERSÕES 1–14, ECC LEVEL M, BYTE MODE)
   * ------------------------------------------------------------------------ */

  // GF(256) with primitive polynomial 0x11D (x^8 + x^4 + x^3 + x^2 + 1)
  var GF_EXP = new Uint8Array(512);
  var GF_LOG = new Uint8Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      GF_EXP[j] = GF_EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecCount) {
    var gen = rsGeneratorPoly(ecCount);
    var rem = new Array(ecCount).fill(0);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ rem[0];
      rem.shift();
      rem.push(0);
      if (factor !== 0) {
        for (var j = 0; j < ecCount; j++) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  // ISO/IEC 18004 Table 9 — Level M parameters for versions 1..14
  // [totalDataCodewords, ecPerBlock, [[numBlocks, dataCodewordsPerBlock], ...]]
  var QR_LEVEL_M = [
    null, // 0 (unused)
    { dataBytes: 16, ecPerBlock: 10, blocks: [[1, 16]] },             // V1  (cap 14 bytes)
    { dataBytes: 28, ecPerBlock: 16, blocks: [[1, 28]] },             // V2  (cap 26)
    { dataBytes: 44, ecPerBlock: 26, blocks: [[1, 44]] },             // V3  (cap 42)
    { dataBytes: 64, ecPerBlock: 18, blocks: [[2, 32]] },             // V4  (cap 62)
    { dataBytes: 86, ecPerBlock: 24, blocks: [[2, 43]] },             // V5  (cap 84)
    { dataBytes: 108, ecPerBlock: 16, blocks: [[4, 27]] },            // V6  (cap 106)
    { dataBytes: 124, ecPerBlock: 18, blocks: [[4, 31]] },            // V7  (cap 122)
    { dataBytes: 154, ecPerBlock: 22, blocks: [[2, 38], [2, 39]] },   // V8  (cap 152)
    { dataBytes: 182, ecPerBlock: 22, blocks: [[3, 36], [2, 37]] },   // V9  (cap 180)
    { dataBytes: 216, ecPerBlock: 26, blocks: [[4, 43], [1, 44]] },   // V10 (cap 213)
    { dataBytes: 254, ecPerBlock: 30, blocks: [[1, 50], [4, 51]] },   // V11 (cap 251)
    { dataBytes: 290, ecPerBlock: 22, blocks: [[6, 36], [2, 37]] },   // V12 (cap 287)
    { dataBytes: 334, ecPerBlock: 22, blocks: [[8, 37], [1, 38]] },   // V13 (cap 331)
    { dataBytes: 365, ecPerBlock: 24, blocks: [[4, 40], [5, 41]] },   // V14 (cap 362)
  ];

  // ISO/IEC 18004 Annex E — Alignment pattern center coordinates
  var ALIGNMENT_CENTERS = [
    [],
    [],                   // V1
    [6, 18],              // V2
    [6, 22],              // V3
    [6, 26],              // V4
    [6, 30],              // V5
    [6, 34],              // V6
    [6, 22, 38],          // V7
    [6, 24, 42],          // V8
    [6, 26, 46],          // V9
    [6, 28, 50],          // V10
    [6, 30, 54],          // V11
    [6, 32, 58],          // V12
    [6, 34, 62],          // V13
    [6, 26, 46, 66],      // V14
  ];

  // Remainder bits after codewords (ISO/IEC 18004 Table 1)
  var REMAINDER_BITS = [0, 0, 7, 7, 7, 7, 7, 0, 0, 0, 0, 0, 0, 0, 3];

  function toUtf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    var bytes = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) {
        bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return bytes;
  }

  function pickVersion(byteLen) {
    for (var v = 1; v < QR_LEVEL_M.length; v++) {
      var charCountBits = v <= 9 ? 8 : 16;
      var neededBits = 4 + charCountBits + byteLen * 8;
      if (neededBits <= QR_LEVEL_M[v].dataBytes * 8) {
        return v;
      }
    }
    throw new Error("Texto muito longo para o gerador de QR Code.");
  }

  function encodeDataCodewords(bytes, version) {
    var spec = QR_LEVEL_M[version];
    var totalBits = spec.dataBytes * 8;
    var bits = [];

    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) {
        bits.push((val >>> i) & 1);
      }
    }

    // Mode indicator: Byte (0100)
    pushBits(0b0100, 4);
    // Character count indicator
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    // Data bytes
    for (var i = 0; i < bytes.length; i++) {
      pushBits(bytes[i], 8);
    }
    // Terminator (up to 4 zeros)
    var termLen = Math.min(4, totalBits - bits.length);
    for (var t = 0; t < termLen; t++) bits.push(0);
    // Pad to byte boundary
    while (bits.length % 8 !== 0) bits.push(0);

    var codewords = [];
    for (var b = 0; b < bits.length; b += 8) {
      var val = 0;
      for (var k = 0; k < 8; k++) val = (val << 1) | bits[b + k];
      codewords.push(val);
    }

    // Pad codewords alternating 0xEC and 0x11
    var padToggle = true;
    while (codewords.length < spec.dataBytes) {
      codewords.push(padToggle ? 0xec : 0x11);
      padToggle = !padToggle;
    }

    // Split into blocks & compute Reed-Solomon EC codewords
    var dataBlocks = [];
    var ecBlocks = [];
    var offset = 0;
    for (var g = 0; g < spec.blocks.length; g++) {
      var numBlocks = spec.blocks[g][0];
      var blockSize = spec.blocks[g][1];
      for (var n = 0; n < numBlocks; n++) {
        var block = codewords.slice(offset, offset + blockSize);
        offset += blockSize;
        dataBlocks.push(block);
        ecBlocks.push(rsComputeRemainder(block, spec.ecPerBlock));
      }
    }

    // Interleave data codewords, then EC codewords
    var finalBytes = [];
    var maxDataLen = Math.max.apply(
      null,
      dataBlocks.map(function (bl) {
        return bl.length;
      })
    );
    for (var di = 0; di < maxDataLen; di++) {
      for (var bi = 0; bi < dataBlocks.length; bi++) {
        if (di < dataBlocks[bi].length) finalBytes.push(dataBlocks[bi][di]);
      }
    }
    for (var ei = 0; ei < spec.ecPerBlock; ei++) {
      for (var ebi = 0; ebi < ecBlocks.length; ebi++) {
        finalBytes.push(ecBlocks[ebi][ei]);
      }
    }

    // Convert to bit stream + remainder bits
    var finalBits = [];
    for (var fb = 0; fb < finalBytes.length; fb++) {
      for (var shift = 7; shift >= 0; shift--) {
        finalBits.push((finalBytes[fb] >>> shift) & 1);
      }
    }
    for (var rb = 0; rb < REMAINDER_BITS[version]; rb++) {
      finalBits.push(0);
    }
    return finalBits;
  }

  function createEmptyMatrix(size) {
    var modules = [];
    var isFunction = [];
    for (var y = 0; y < size; y++) {
      modules.push(new Uint8Array(size));
      isFunction.push(new Uint8Array(size));
    }
    return { size: size, modules: modules, isFunction: isFunction };
  }

  function setFunctionModule(mat, x, y, isDark) {
    mat.modules[y][x] = isDark ? 1 : 0;
    mat.isFunction[y][x] = 1;
  }

  function drawFinderPattern(mat, cx, cy) {
    for (var dy = -4; dy <= 4; dy++) {
      for (var dx = -4; dx <= 4; dx++) {
        var x = cx + dx;
        var y = cy + dy;
        if (x < 0 || x >= mat.size || y < 0 || y >= mat.size) continue;
        var dist = Math.max(Math.abs(dx), Math.abs(dy));
        var dark = dist !== 2 && dist !== 4;
        setFunctionModule(mat, x, y, dark);
      }
    }
  }

  function drawAlignmentPattern(mat, cx, cy) {
    for (var dy = -2; dy <= 2; dy++) {
      for (var dx = -2; dx <= 2; dx++) {
        var dist = Math.max(Math.abs(dx), Math.abs(dy));
        setFunctionModule(mat, cx + dx, cy + dy, dist !== 1);
      }
    }
  }

  function drawVersionInfo(mat, version) {
    if (version < 7) return;
    var rem = version;
    for (var i = 0; i < 12; i++) {
      rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    }
    var bits = (version << 12) | rem;
    for (var k = 0; k < 18; k++) {
      var dark = ((bits >>> k) & 1) !== 0;
      var a = mat.size - 11 + (k % 3);
      var b = Math.floor(k / 3);
      setFunctionModule(mat, a, b, dark);
      setFunctionModule(mat, b, a, dark);
    }
  }

  function drawFormatBits(mat, maskPattern) {
    // Error correction level M = 00 (binary) -> (0 << 3) | maskPattern
    var data = (0 << 3) | maskPattern;
    var rem = data;
    for (var i = 0; i < 10; i++) {
      rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    }
    var bits = ((data << 10) | rem) ^ 0x5412;

    // First copy around top-left finder
    for (var j = 0; j <= 5; j++) setFunctionModule(mat, 8, j, ((bits >>> j) & 1) !== 0);
    setFunctionModule(mat, 8, 7, ((bits >>> 6) & 1) !== 0);
    setFunctionModule(mat, 8, 8, ((bits >>> 7) & 1) !== 0);
    setFunctionModule(mat, 7, 8, ((bits >>> 8) & 1) !== 0);
    for (var k = 9; k < 15; k++) setFunctionModule(mat, 14 - k, 8, ((bits >>> k) & 1) !== 0);

    // Second copy split between top-right and bottom-left
    for (var m = 0; m < 8; m++) setFunctionModule(mat, mat.size - 1 - m, 8, ((bits >>> m) & 1) !== 0);
    for (var n = 8; n < 15; n++) setFunctionModule(mat, 8, mat.size - 15 + n, ((bits >>> n) & 1) !== 0);
    setFunctionModule(mat, 8, mat.size - 8, true); // Dark module
  }

  function buildFunctionPatterns(version) {
    var size = version * 4 + 17;
    var mat = createEmptyMatrix(size);

    // Timing patterns
    for (var i = 0; i < size; i++) {
      setFunctionModule(mat, 6, i, i % 2 === 0);
      setFunctionModule(mat, i, 6, i % 2 === 0);
    }

    // Finder patterns (3 corners)
    drawFinderPattern(mat, 3, 3);
    drawFinderPattern(mat, size - 4, 3);
    drawFinderPattern(mat, 3, size - 4);

    // Alignment patterns
    var centers = ALIGNMENT_CENTERS[version];
    for (var ay = 0; ay < centers.length; ay++) {
      for (var ax = 0; ax < centers.length; ax++) {
        var isCorner =
          (ax === 0 && ay === 0) ||
          (ax === 0 && ay === centers.length - 1) ||
          (ax === centers.length - 1 && ay === 0);
        if (!isCorner) {
          drawAlignmentPattern(mat, centers[ax], centers[ay]);
        }
      }
    }

    // Reserve format & version areas
    drawFormatBits(mat, 0);
    drawVersionInfo(mat, version);

    return mat;
  }

  function placeDataBits(mat, bits) {
    var bitIdx = 0;
    var size = mat.size;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        for (var j = 0; j < 2; j++) {
          var x = right - j;
          var upward = ((right + 1) & 2) === 0;
          var y = upward ? size - 1 - vert : vert;
          if (!mat.isFunction[y][x] && bitIdx < bits.length) {
            mat.modules[y][x] = bits[bitIdx++];
          }
        }
      }
    }
  }

  function maskBit(mask, x, y) {
    switch (mask) {
      case 0: return (x + y) % 2 === 0;
      case 1: return y % 2 === 0;
      case 2: return x % 3 === 0;
      case 3: return (x + y) % 3 === 0;
      case 4: return (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0;
      case 5: return ((x * y) % 2) + ((x * y) % 3) === 0;
      case 6: return (((x * y) % 2) + ((x * y) % 3)) % 2 === 0;
      case 7: return (((x + y) % 2) + ((x * y) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function applyMask(mat, mask) {
    for (var y = 0; y < mat.size; y++) {
      for (var x = 0; x < mat.size; x++) {
        if (!mat.isFunction[y][x] && maskBit(mask, x, y)) {
          mat.modules[y][x] ^= 1;
        }
      }
    }
  }

  function computePenalty(mat) {
    var size = mat.size;
    var penalty = 0;
    var m = mat.modules;

    // Rule 1: 5+ consecutive same-color modules in row or col
    for (var y = 0; y < size; y++) {
      var runColor = m[y][0];
      var runLen = 1;
      for (var x = 1; x < size; x++) {
        if (m[y][x] === runColor) {
          runLen++;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runColor = m[y][x];
          runLen = 1;
        }
      }
    }
    for (var cx = 0; cx < size; cx++) {
      var cColor = m[0][cx];
      var cLen = 1;
      for (var cy = 1; cy < size; cy++) {
        if (m[cy][cx] === cColor) {
          cLen++;
          if (cLen === 5) penalty += 3;
          else if (cLen > 5) penalty += 1;
        } else {
          cColor = m[cy][cx];
          cLen = 1;
        }
      }
    }

    // Rule 2: 2x2 blocks of same color
    for (var by = 0; by < size - 1; by++) {
      for (var bx = 0; bx < size - 1; bx++) {
        var c = m[by][bx];
        if (c === m[by][bx + 1] && c === m[by + 1][bx] && c === m[by + 1][bx + 1]) {
          penalty += 3;
        }
      }
    }

    // Rule 3: Finder-like 1:1:3:1:1 patterns with 4 light modules on either side
    var pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
    var pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    for (var py = 0; py < size; py++) {
      for (var px = 0; px <= size - 11; px++) {
        var ok1 = true, ok2 = true;
        for (var k = 0; k < 11; k++) {
          if (m[py][px + k] !== pat1[k]) ok1 = false;
          if (m[py][px + k] !== pat2[k]) ok2 = false;
        }
        if (ok1 || ok2) penalty += 40;
      }
    }
    for (var qx = 0; qx < size; qx++) {
      for (var qy = 0; qy <= size - 11; qy++) {
        var qok1 = true, qok2 = true;
        for (var qk = 0; qk < 11; qk++) {
          if (m[qy + qk][qx] !== pat1[qk]) qok1 = false;
          if (m[qy + qk][qx] !== pat2[qk]) qok2 = false;
        }
        if (qok1 || qok2) penalty += 40;
      }
    }

    // Rule 4: Dark/light balance
    var darkCount = 0;
    for (var dy = 0; dy < size; dy++) {
      for (var dx = 0; dx < size; dx++) {
        if (m[dy][dx]) darkCount++;
      }
    }
    var total = size * size;
    var k5 = Math.floor(Math.abs(darkCount * 20 - total * 10) / total);
    penalty += k5 * 10;

    return penalty;
  }

  function createQrMatrix(text) {
    var bytes = toUtf8Bytes(text);
    var version = pickVersion(bytes.length);
    var bits = encodeDataCodewords(bytes, version);
    var mat = buildFunctionPatterns(version);
    placeDataBits(mat, bits);

    var bestMask = 0;
    var bestPenalty = Infinity;
    for (var mask = 0; mask < 8; mask++) {
      applyMask(mat, mask);
      drawFormatBits(mat, mask);
      var p = computePenalty(mat);
      if (p < bestPenalty) {
        bestPenalty = p;
        bestMask = mask;
      }
      applyMask(mat, mask); // undo
    }

    applyMask(mat, bestMask);
    drawFormatBits(mat, bestMask);
    return mat;
  }

  function renderQrSvg(text, options) {
    var opts = options || {};
    var darkColor = opts.darkColor || "#3B2E26";
    var lightColor = opts.lightColor || "#FCF9F4";
    var quietZone = typeof opts.quietZone === "number" ? opts.quietZone : 4;

    var mat = createQrMatrix(text);
    var dim = mat.size + quietZone * 2;
    var paths = [];

    for (var y = 0; y < mat.size; y++) {
      for (var x = 0; x < mat.size; x++) {
        if (mat.modules[y][x]) {
          var rx = x + quietZone;
          var ry = y + quietZone;
          paths.push("M" + rx + "," + ry + "h1v1h-1z");
        }
      }
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      dim +
      " " +
      dim +
      '" shape-rendering="crispEdges" role="img" aria-label="QR Code Pix">' +
      '<rect width="100%" height="100%" fill="' +
      lightColor +
      '"/>' +
      '<path d="' +
      paths.join("") +
      '" fill="' +
      darkColor +
      '"/>' +
      "</svg>"
    );
  }

  global.PixQR = {
    generatePixPayload: generatePixPayload,
    createQrMatrix: createQrMatrix,
    renderQrSvg: renderQrSvg,
  };
})(typeof window !== "undefined" ? window : globalThis);
