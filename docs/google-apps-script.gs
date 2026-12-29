/**
 * ============================================================================
 *  GOOGLE APPS SCRIPT — CONTROLE DE PRESENTES EM TEMPO REAL
 *  Chá de Casa Nova — Nubia & Daniel
 * ============================================================================
 *  COMO USAR (leva 1 minuto):
 *  1. Crie uma Planilha no Google (sheets.new) com o nome "Presentes Nubia e Daniel".
 *  2. No menu superior da planilha, clique em: Extensões → Apps Script.
 *  3. Apague o código que aparecer e cole TODO este arquivo.
 *  4. Clique no ícone de Salvar (💾) e depois em: Implantar → Nova implantação.
 *  5. Em "Selecionar tipo" (engrenagem), escolha "App da Web".
 *     - Executar como: Eu (seu e-mail)
 *     - Quem pode acessar: Qualquer pessoa
 *  6. Clique em "Implantar", autorize o acesso à sua planilha e copie a
 *     "URL do app da Web" (termina com /exec).
 *  7. Cole essa URL em config.js (ou mande no chat que eu coloco e publico!).
 *
 *  PARA DESFAZER UMA RESERVA:
 *  Basta apagar a linha correspondente na aba "Reservas" da planilha —
 *  o presente volta automaticamente para a lista do site!
 * ============================================================================
 */

var SHEET_NAME = "Reservas";

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Data e Hora",
      "ID do Presente",
      "Nome do Presente",
      "Quem Escolheu",
      "Observacao",
    ]);
    sheet.getRange(1, 1, 1, 5).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getReservedIds_(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  var values = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  var seen = {};
  var ids = [];
  for (var i = 0; i < values.length; i++) {
    var id = String(values[i][0] || "").trim();
    if (id && !seen[id]) {
      seen[id] = true;
      ids.push(id);
    }
  }
  return ids;
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * GET: retorna todos os IDs de presentes já reservados na planilha.
 */
function doGet() {
  try {
    var sheet = getOrCreateSheet_();
    var reservedIds = getReservedIds_(sheet);
    return jsonResponse_({
      ok: true,
      reservedIds: reservedIds,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: String(err),
      reservedIds: [],
    });
  }
}

/**
 * POST: reserva um presente com trava (LockService) para evitar duas pessoas
 * reservarem o mesmo item no mesmo segundo.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (lockErr) {
    return jsonResponse_({
      ok: false,
      error: "Sistema ocupado no momento. Tente novamente em alguns segundos.",
    });
  }

  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var body = JSON.parse(raw);

    var giftId = String(body.giftId || "").trim();
    var giftName = String(body.giftName || "").trim();
    var guestName = String(body.guestName || "").trim();
    var note = String(body.note || "").trim();

    if (!giftId || !guestName) {
      return jsonResponse_({
        ok: false,
        error: "Informe seu nome para reservar o presente.",
      });
    }

    var sheet = getOrCreateSheet_();
    var reservedIds = getReservedIds_(sheet);

    if (reservedIds.indexOf(giftId) !== -1) {
      return jsonResponse_({
        ok: false,
        alreadyReserved: true,
        error: "Ops! Alguém acabou de escolher este presente há poucos instantes.",
        reservedIds: reservedIds,
      });
    }

    var nowStr = Utilities.formatDate(
      new Date(),
      "America/Sao_Paulo",
      "dd/MM/yyyy HH:mm:ss"
    );

    sheet.appendRow([nowStr, giftId, giftName || giftId, guestName, note]);
    reservedIds.push(giftId);

    return jsonResponse_({
      ok: true,
      reservedId: giftId,
      reservedIds: reservedIds,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: "Erro ao registrar reserva: " + String(err),
    });
  } finally {
    lock.releaseLock();
  }
}
