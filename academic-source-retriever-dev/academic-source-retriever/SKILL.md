---
name: academic-source-retriever
description: Academic research assistant for finding papers, managing citations, and verifying sources. Use when Gemini CLI needs to find peer-reviewed literature, retrieve BibTeX/APA citations, or verify DOI information.
---

# Academic Source Retriever

## Overview

The Academic Source Retriever skill transforms Gemini CLI into a specialized research assistant for scholarly discovery and citation management. It provides a structured approach to finding papers, extracting key information, and generating professional citations across diverse disciplines.

## Quick Start

- **Search:** "Find recent papers on LLM hallucination on arXiv"
- **Citation:** "Get the BibTeX for 10.1145/1327452.1327492"
- **Verify:** "Is this DOI valid? 10.1038/s41586-020-2012-7"
- **Report:** "Create a research bibliography for 'Quantum Computing Security'"

## Core Workflows

### 1. Scholarly Search & Discovery

Use `google_web_search` and `web_fetch` with specialized search operators to locate high-quality sources.

- **Prefer Open Access:** Prioritize repositories like arXiv, PubMed Central (PMC), and bioRxiv.
- **Advanced Querying:** See [academic_databases.md](references/academic_databases.md) for database-specific URLs and search patterns.
- **Paper Identification:** Identify the title, authors, year, and DOI/URL of each potential source.

### 2. Deep Retrieval & Synthesis

When a source is identified:
- **Abstract Extraction:** Use `web_fetch` to retrieve the abstract.
- **Key Finding Identification:** Summarize the core contribution, methodology, and results in 2-3 sentences.
- **Source Evaluation:** Assess credibility based on journal reputation, citation count (if available via Google Scholar), and author h-index.

### 3. Citation & Bibliography Management

- **Formatting:** Provide citations in BibTeX, APA, MLA, or Chicago styles. See [citation_formats.md](references/citation_formats.md) for templates.
- **DOI Verification:** Use the `scripts/verify_doi.cjs` script to validate DOI strings.
- **Organization:** Use the [bibliography_template.md](assets/bibliography_template.md) template to present findings to the user.

## Resource Reference

- **`references/academic_databases.md`**: Guide to major scholarly repositories and advanced search syntax.
- **`references/citation_formats.md`**: Templates for APA, MLA, Chicago, and BibTeX styles.
- **`scripts/verify_doi.cjs`**: Utility script to validate DOI formats.
- **`assets/bibliography_template.md`**: Markdown template for organizing research findings.
