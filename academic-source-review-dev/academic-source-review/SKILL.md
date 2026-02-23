---
name: academic-source-review
description: Academic critical review assistant for analyzing papers for methodology, sample size, and potential biases. Use when Gemini CLI needs to perform a systematic review of academic sources or identify strengths and weaknesses in a given research paper.
---

# Academic Source Review

## Overview

The Academic Source Review skill enables Gemini CLI to perform a structured and critical appraisal of scholarly literature. It helps researchers understand the methodology, sample characteristics, and potential biases of a source, ensuring more rigorous and informed literature reviews.

## Quick Start

- **Review:** "Review this paper for methodology and sample size."
- **Bias:** "Identify potential biases in this study."
- **Analysis:** "Provide a critical analysis of the retrieved sources."
- **Report:** "Generate a critical appraisal report using the template."

## Core Workflows

### 1. Source Identification & Extraction

When a paper is provided or retrieved:
- **Abstract Analysis:** Start with the abstract to identify the research question and main findings.
- **Methodology Scanning:** Look for keywords like "methods," "procedures," "experimental design," and "statistical analysis."
- **Sample Extraction:** Locate the total sample size (N) and demographic details.

### 2. Critical Appraisal

- **Methodology Evaluation:** Use the [review_framework.md](references/review_framework.md) to assess the study's design and execution.
- **Bias Identification:** Refer to [bias_types.md](references/bias_types.md) to check for common pitfalls like selection bias, publication bias, or conflicts of interest.
- **Strength/Weakness Analysis:** Summarize what the study did well and where it fell short.

### 3. Reporting & Synthesis

- **Systematic Summary:** Organize findings into a professional report.
- **Reporting:** Use the [review_report_template.md](assets/review_report_template.md) asset to present a structured analysis to the user.

## Resource Reference

- **`references/review_framework.md`**: Guide for structured critical appraisal of research elements (Methodology, Sample, Ethics).
- **`references/bias_types.md`**: Definitions and indicators for common academic biases (Selection, Reporting, Funding, etc.).
- **`assets/review_report_template.md`**: Markdown template for generating a formal Critical Appraisal Report.
