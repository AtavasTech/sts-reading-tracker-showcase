/* Independent fictional-data reporting demonstration; no production code or backend. */
(function(root) {
  "use strict";
  function report(records, month, site = "all") {
    if (typeof month !== "string" || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error("Invalid month");
    const relevant = records.filter(r => r.date.slice(0, 7) === month && (site === "all" || site === r.site));
    const grouped = new Map();
    for (const r of relevant) {
      if (!Number.isInteger(r.minutes) || r.minutes <= 0) throw new Error("Invalid reading minutes");
      const key = JSON.stringify([r.reader, r.site]);
      if (!grouped.has(key)) grouped.set(key, {reader:r.reader, site:r.site, count:0, minutes:0});
      const row = grouped.get(key); row.count++; row.minutes += r.minutes;
    }
    return { sessions: relevant.length, minutes: relevant.reduce((n,r)=>n+r.minutes,0),
      readers: new Set(relevant.map(r=>r.reader)).size,
      rows: [...grouped.values()].sort((a,b)=>a.reader.localeCompare(b.reader)||a.site.localeCompare(b.site)) };
  }
  function csvCell(value) {
    const s = String(value);
    const safe = /^[\s\x00-\x1f]*[=+@-]|^[\t\r\n]/.test(s) ? "'" + s : s;
    return '"' + safe.replace(/"/g, '""') + '"';
  }
  function csv(result, month) {
    return [["Fictional reader","Demo site","Month","Sessions","Minutes"],
      ...result.rows.map(r=>[r.reader,r.site,month,r.count,r.minutes])]
      .map(row=>row.map(csvCell).join(",")).join("\r\n") + "\r\n";
  }
  const api = {report,csv,csvCell};
  if (typeof module === "object" && module.exports) module.exports=api;
  else root.ShowcaseReport=api;
})(typeof globalThis === "object" ? globalThis : this);
