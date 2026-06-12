const Ledger = require('../models/Ledger');

/**
 * Records a validated double-entry record
 * @param {object} session - Mongoose session
 * @param {object} data - Ledger record
 */
async function createEntry(session, data) {
  const { transactionId, debitAccount, creditAccount, amount, reference } = data;
  
  if (amount <= 0) throw new Error('Non-positive amount forbidden in ledger');

  return await Ledger.create(
    [
      {
        transactionId,
        debitAccount,
        creditAccount,
        amount,
        reference,
      },
    ],
    { session }
  );
}

module.exports = { createEntry };
