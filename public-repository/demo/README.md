# Fictional reading activity report

This is newly authored demonstration code based on reviewed reporting requirements. It is not copied client code, a production screenshot or a production interface. No data is transmitted or stored. Open index.html in a modern browser to explore filters, totals and local CSV download.

Run tests with Node.js 18+ from this directory:

```sh
node --test report.test.js
```

The demo is intentionally client-side and uses only fixed fictional data. Production access control, database query scoping, pagination and account management are not implemented here. The demo must not be used to process student or production records. Test coverage includes aggregation, month/site filtering, empty state, invalid inputs and CSV formula/escaping examples. Manual browser and assistive technology checks remain recommended.

Package verification: all seven local Node tests passed; UI script syntax passed. Visual browser and assistive technology checks were not performed.
