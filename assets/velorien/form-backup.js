/* VELORIEN — backup route for enquiry forms.
   Formspree is the main route. Some internet providers can't reach formspree.io, so when the
   main send fails the forms send the same fields to Web3Forms (api.web3forms.com) instead,
   which emails the same inbox. KEY is the Web3Forms access key (public by design); while it is empty the
   backup is off and the forms behave exactly as before. */
(function () {
  var KEY = 'eec3c626-e435-4801-873f-f13fef75fee0';
  window.hbvBackupSend = function (fields) {
    if (!KEY || !window.fetch) return Promise.resolve(false);
    var body = { access_key: KEY, from_name: 'Velorien website (backup route)' };
    Object.keys(fields || {}).forEach(function (k) {
      if (k === '_gotcha' || k === '_replyto') return;
      if (k === '_subject') { body.subject = fields[k] + ' (backup route)'; return; }
      body[k] = fields[k];
    });
    if (!body.subject) body.subject = 'New enquiry (backup route)';
    return fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.success !== false; }); })
      .catch(function () { return false; });
  };
})();
