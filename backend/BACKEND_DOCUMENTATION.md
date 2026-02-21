# Linky AI Backend Documentation

This document provides a comprehensive technical overview of the Linky AI backend architecture, covering the lifecycle of a profile analysis from PDF extraction to RAG-augmented agentic reporting.

---

## 🏗️ Architecture Overview

The Linky AI backend is built with **FastAPI** and follows a modular pipeline approach:
1. **Extraction**: RAW PDF -> Clean Text.
2. **Analysis**: Text -> Structured Sections -> Agent 1 Scoring.
3. **RAG**: Section Data + Best Practices (Vector DB) -> Contextual Insights.
4. **Synthesis**: Agent 1 Results -> Agent 2 Final Bilingual Report.

---

## 1. 📄 Extraction & Parsing

### PDF Extraction (`core/pdf_extractor.py`)
- **Technology**: `PyMuPDF` (imported as `fitz`).
- **Function**: `extract_text_from_pdf(raw_binary)`.
- **Logic**: Converts binary PDF data (from LinkedIn "Save as PDF") into a raw string, handling stream-based reading to avoid local disk writes during the process.

### Section Detection (`core/section_detector.py`)
- **Function**: `detect_sections(full_text)`.
- **Logic**: Uses regex patterns to identify key LinkedIn sections:
    - **Headline**: Extracted from the top 10 lines of the profile.
    - **About/Summary**: Heuristic detection based on keyword matches and text block length.
    - **Experience**: Regex-based keyword matching.
    - **Contact**: Dedicated patterns for Email, Phone, LinkedIn URL, and Websites.

---

## 2. ✂️ Chunking & Embedding

### Text Chunking (`core/chunker.py`)
- **Function**: `chunk_text(text, max_chars=1000)`.
- **Purpose**: Prevents token overflow and maintains fine-grained analysis. Sections are split into manageable chunks while preserving text integrity.

### Embeddings (`core/embeddings.py`)
- **Model**: `all-mpnet-base-v2` via `sentence-transformers`.
- **Usage**: Used to convert profile sections and reference documents into vector representations for semantic search.

---

## 3. 🧠 RAG (Retrieval Augmented Generation)

The RAG system ensures that the AI's feedback is grounded in verified LinkedIn best practices rather than generic hallucinations.

### Vector Store (`core/vector_store.py`)
- **Provider**: **LangChain** + **FAISS**.
- **Index**: Stored locally in `reference/faiss_index`.
- **Workflow**:
    1. `load_master_index()` loads the pre-built FAISS vector store.
    2. During analysis, the system retrieves relevant best-practice documents based on the semantic content of the user's profile sections.

### Knowledge Base (`core/build_master_index.py`)
- Reference documents (Markdown files) in `reference/rag_docs` are ingested and indexed.
- Metadata (e.g., section type) is preserved to ensure context-aware retrieval.

---

## 4. 🤖 Agentic Analysis (Agent 1 & 2)

### Agent 1: The Analyzer (`agents/analyzer_agent.py`)
- **Role**: Detailed section-by-section evaluator.
- **Workflow**:
    1. Receives a section (e.g., "About").
    2. Calls the **LLM Hub**.
    3. **Scoring Logic**: Strict 0-100 scale.
    4. **Output**: Structured JSON containing `score`, `issues`, `missing`, and `suggest`.
- **Fallback**: If the LLM fails, a heuristic scorer (`scoring/scorer.py`) provides a baseline evaluation.

### Agent 2: The Reporter (`agents/report_agent.py`)
- **Role**: Synthesis and Multilingual delivery.
- **Workflow**:
    1. Consolidates scores and suggestions from Agent 1.
    2. Synthesizes a global motivation and summary.
    3. **Output**: Bilingual JSON (`english` and `french`).

---

## 5. 🔌 LLM Management (`utils/llm_manager.py`)

Linky AI uses a robust failover architecture to ensure 100% availability.

- **Primary LLM**: OpenAI **GPT-5.2** (High precision).
- **Fallback LLM**: **Llama-3.1-70B** via **OpenRouter** (Reliability & Performance).
- **Key Features**:
    - **Automatic Failover**: If GPT-5.2 hits a quota limit or error, the request is immediately routed to Llama.
    - **JSON Enforcement**: Uses `response_format={"type": "json_object"}` to guarantee parsable data.
    - **Shim Pattern**: Standardizes different API responses into a consistent internal object.

---

## 🚀 Complete Request Flow

```mermaid
sequenceDiagram
    participant U as User (Frontend)
    participant API as FastAPI (main.py)
    participant E as Extractor
    participant RAG as Vector Store (FAISS)
    participant A1 as Agent 1 (Analyzer)
    participant A2 as Agent 2 (Reporter)
    participant LLM as LLM Hub

    U->>API: Upload PDF
    API->>E: extract_text()
    E->>API: Raw Sections
    loop For each Section
        API->>RAG: search_best_practices()
        RAG->>API: Knowledge Context
        API->>A1: analyze_section(Context)
        A1->>LLM: generate_score(JSON)
        LLM->>A1: Score + Suggestions
    end
    API->>A2: synthesize_results(All scores)
    A2->>LLM: generate_bilingual_report()
    LLM->>A2: EN/FR Report
    A2->>API: Final Analysis Object
    API->>U: Display Results
```
