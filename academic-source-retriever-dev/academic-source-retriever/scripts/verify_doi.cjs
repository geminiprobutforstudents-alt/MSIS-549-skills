/**
 * @file verify_doi.cjs
 * @description Validates DOIs based on the standard DOI pattern: 10.\d{4,9}/[-._;()/:a-zA-Z0-9]+
 * @usage node verify_doi.cjs <doi>
 */

const doiPattern = /^10\.\d{4,9}\/[-._;()/:a-zA-Z0-9]+$/;

function verifyDoi(doi) {
  if (!doi) {
    console.error("Error: No DOI provided.");
    process.exit(1);
  }

  const normalizedDoi = doi.trim();
  if (doiPattern.test(normalizedDoi)) {
    console.log(`✅ Success: DOI '${normalizedDoi}' is valid.`);
  } else {
    console.log(`❌ Error: DOI '${normalizedDoi}' is NOT valid.`);
  }
}

const args = process.argv.slice(2);
verifyDoi(args[0]);
