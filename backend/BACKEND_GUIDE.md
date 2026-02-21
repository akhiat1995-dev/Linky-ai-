# Linky AI - Backend Documentation

This document explains the technical architecture and workflow of the Linky AI backend.

## 🚀 Architecture Overview
The backend is built with **FastAPI** and uses a multi-agent AI architecture to analyze LinkedIn profiles extracted from PDF files.

### Core Technologies
- **Python 3.13**
- **FastAPI**: Professional high-performance web framework.
- **OpenAI / OpenRouter**: LLM providers for deep analysis.
- **PyMuPDF**: For PDF text extraction.

---

## 🧠 Smart Knowledge Base (RAG & LangChain)

The system uses **RAG (Retrieval-Augmented Generation)** to ensure the AI evaluates your profile against actual LinkedIn industry standards, rather than just general knowledge.

### 🔗 LangChain Integration
We use **LangChain** as the orchestration layer for our AI knowledge base:
- **`langchain_core`**: Manages the standard document structures.
- **`langchain_huggingface`**: Handles the generation of vector embeddings using the `all-mpnet-base-v2` model.
- **`langchain_community`**: Provides the integration for **FAISS** (Facebook AI Similarity Search).

### 🤖 How RAG Works
1.  **Reference Collection**: We store high-quality LinkedIn guides and best practices in `reference/rag_docs/`.
2.  **Vector Indexing**: `build_master_index.py` converts these documents into mathematical "embeddings" and stores them in a local **FAISS** database.
3.  **Context Retrieval**: During analysis, the system identifies the section (e.g., "About") and retrieves the **top 3 most relevant** pieces of advice from the database.
4.  **Augmented Analysis**: This retrieved knowledge is fed into the LLM prompt, forcing it to judge your profile based on real examples and standards.

### 📄 Related Files
- **`backend/core/vector_store.py`**: Handles the loading of the FAISS index with LangChain.
- **`backend/core/comparator.py`**: Performs the keyword/similarity search logic.
- **`backend/ingest_knowledge.py`**: The script that builds the master index from markdown files.
- **`backend/reference/rag_docs/`**: The directory containing the "Expert Knowledge" source files.

---

## 🛠️ Logic Flow (Step-by-Step)

When a user uploads a PDF, the follow pipeline is triggered:

### 1. Extraction & Partitioning
- **PDF Extractor**: Converts binary PDF data into raw text.
- **Section Detector**: Uses keyword matching and patterns to split the profile into logical blocks: `Headline`, `About`, `Experience`, `Education`, `Skills`, etc.

### 2. Multi-Agent Analysis (`agents/`)
We use a two-agent system to ensure precision and prevent "hallucinations":

- **Agent 1 (Analyzer)**: processes each section individually. It evaluates the content against LinkedIn best practices and returns structured JSON (Score, Issues, Suggestions).
- **Agent 2 (Report Generator)**: Takes all the scores and individual analyses to write a cohesive, bilingual (EN/FR) summary report.

### 3. LLM Hub & Fallback Protocol (`utils/llm_manager.py`)
To ensure the app never crashes, we implemented a **Primary/Fallback** logic:
- **Primary**: Attempts to use **GPT-4o** (via OpenRouter or direct OpenAI).
- **Fallback**: If the primary fails (quota limit, network error), it automatically switches to **Llama 3.1 70B** to fulfill the request.

---

## 📈 Scoring Engine (`scoring/scorer.py`)

The score is not random. It is a **Weighted Average** based on the importance of each section:

| Section | Weight | Why? |
| :--- | :--- | :--- |
| **Experience** | 20% | The most critical part of a professional profile. |
| **Headline** | 18% | Your first impression and SEO hook. |
| **About** | 18% | Your storytelling and value proposition. |
| **Education** | 12% | Standard professional validation. |
| **Skills** | 12% | Keyword relevance for recruiters. |

### Grading Scale (User Defined)
- **80 - 100**: **Perfect** (A+)
- **60 - 79**: **Very Good** (A)
- **40 - 59**: **Good** (B)
- **< 40**: **Weak** (F)

---

## 📁 Directory Structure

- `/api`: Contains the fast API routes.
- `/agents`: The "brains" of the system (LLM prompts and logic).
- `/core`: Low-level PDF processing and grouping logic.
- `/scoring`: The math behind the ranking system.
- `/utils`: Shared helpers (LLM Manager, Logger).

---

## ⚙️ Configuration
Settings are managed in `config.py` and sensitive keys are stored in `.env`.

- `PRIMARY_LLM`: `openai/gpt-4o`
- `FALLBACK_LLM`: `meta-llama/llama-3.1-70b-instruct`
