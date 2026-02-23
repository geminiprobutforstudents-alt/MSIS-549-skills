# Academic Databases & Search Strategies

This reference provides search patterns and URLs for major academic databases to facilitate source retrieval using `google_web_search` and `web_fetch`.

## Primary Repositories

| Repository | Scope | Search Pattern / URL |
| :--- | :--- | :--- |
| **arXiv** | Physics, CS, Math | `https://arxiv.org/search/?query={query}&searchtype=all` |
| **PubMed** | Medicine, Biology | `https://pubmed.ncbi.nlm.nih.gov/?term={query}` |
| **bioRxiv** | Biology | `https://www.biorxiv.org/search/{query}` |
| **IEEE Xplore** | Engineering, Tech | `https://ieeexplore.ieee.org/search/searchresult.jsp?newsearch=true&queryText={query}` |
| **Google Scholar** | General Academic | `https://scholar.google.com/scholar?q={query}` |

## Advanced Search Operators

Use these in `google_web_search` for more precise results:

- `site:arxiv.org {query}`: Search specifically within arXiv.
- `filetype:pdf {query}`: Find PDF versions of papers.
- `"{query}"`: Exact phrase matching.
- `author:"{name}"`: Search for specific authors.
- `intitle:"{query}"`: Search for keywords in the title.

## Accessing Full Text

When using `web_fetch`, prioritize:
1. Open Access versions (arXiv, bioRxiv, PMC).
2. "PDF" links on publisher pages.
3. Institutional login pages (note: `web_fetch` might be blocked by paywalls).
