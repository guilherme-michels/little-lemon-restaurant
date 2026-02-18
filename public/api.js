// Mantido como script global (carregado via index.html).
// Expõe `fetchAPI` e `submitAPI` em `globalThis` para uso no app e nos testes.

(function apiGlobals() {
  const seededRandom = (seed) => {
    const m = 2 ** 35 - 31;
    const a = 185852;
    let s = seed % m;
    return () => ((s = (s * a) % m) / m);
  };

  /**
   * @param {Date} date
   * @returns {string[]}
   */
  function fetchAPI(date) {
    const result = [];
    const random = seededRandom(date.getDate());

    for (let i = 17; i <= 23; i += 1) {
      if (random() < 0.5) result.push(`${i}:00`);
      if (random() < 0.5) result.push(`${i}:30`);
    }

    return result;
  }

  /**
   * @param {unknown} formData
   * @returns {boolean}
   */
  function submitAPI(formData) {
    void formData;
    return true;
  }

  globalThis.fetchAPI = fetchAPI;
  globalThis.submitAPI = submitAPI;
})();