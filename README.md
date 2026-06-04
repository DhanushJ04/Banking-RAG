# 🏦 Banking RAG Assistant

An advanced Retrieval-Augmented Generation (RAG) system built for banking and financial knowledge retrieval using FastAPI, React, ChromaDB, Ollama, LangChain, Hybrid Retrieval, and Cross-Encoder Reranking.

The system enables users to upload banking-related PDF documents, ask natural language questions, retrieve relevant information using advanced retrieval techniques, and generate source-grounded answers through a local Large Language Model (LLM).

---

# 🚀 Project Overview

Traditional chatbots rely heavily on model knowledge and often hallucinate information.

This project solves that problem by implementing a Retrieval-Augmented Generation (RAG) pipeline that:

- Retrieves relevant information from uploaded banking documents
- Grounds responses using retrieved context
- Provides source references
- Supports conversational follow-up questions
- Uses Hybrid Retrieval for improved accuracy
- Runs completely locally using Ollama

---

## Application Screenshots

### Home Screen

![Home Screen](screenshots/home.png)

---

### Banking Chat

![Chat Interface](screenshots/query.png)

---

### Source Viewer

![Source Viewer](screenshots/source_chunk.png)

---

### API's

![API's](screenshots/api.png)

# 🎯 Problem Statement

Banking institutions manage large volumes of:

- RBI Guidelines
- KYC Policies
- AML Frameworks
- Digital Banking Documents
- Loan Processing Manuals
- Internal Compliance Documents

Finding accurate information manually is time-consuming.

This system allows users to ask questions in natural language and instantly retrieve answers from uploaded documents.

---

# ✨ Key Features

## Document Management

- PDF Upload Interface
- Automatic PDF Parsing
- Recursive Document Chunking
- Metadata Extraction
- Chroma Vector Database Storage
- Document Deletion Support

---

## Advanced Retrieval Pipeline

### Vector Retrieval

- ChromaDB Vector Search
- Semantic Similarity Matching
- Local Embedding Models

### BM25 Retrieval

- Keyword-Based Search
- Lexical Matching
- Improved Exact-Term Retrieval

### Hybrid Retrieval

Combines:

- Vector Search
- BM25 Search

to improve retrieval quality.

---

## Query Intelligence

### Query Rewriting

Converts user questions into retrieval-optimized search queries.

Example:

User:
What is mobile banking?

Optimized Query:
mobile banking

---

### Query Expansion

Expands user queries into multiple retrieval candidates.

Example:

User:
What is mobile banking?

Expanded Queries:

- mobile banking
- mobile banking apps
- mobile banking services
- mobile financial services

---

### Conversational Query Rewriting

Supports follow-up questions by incorporating conversation context.

Example:

User:
What is mobile banking?

User:
How does it work?

System understands that "it" refers to mobile banking.

---

## Cross-Encoder Reranking

After retrieval:

- Candidate chunks are collected
- Cross-Encoder scores relevance
- Most relevant chunks are promoted

This significantly improves answer quality.

---

## Metadata Filtering

Supports filtering retrieval by:

- Uploaded Document
- Document Type

Examples:

- Search only in a specific PDF
- Search only in Guidelines
- Search only in Policies

---

## Source Grounding

Every answer includes source references:

- File Name
- Page Number

Users can inspect retrieved document content.

---

## Conversation Memory

Supports multi-turn conversations.

Each chat maintains its own memory context for improved retrieval and follow-up understanding.

---

# 🏗 System Architecture

User Query

↓

Conversation Rewriter

↓

Query Rewriter

↓

Query Expansion

↓

Hybrid Retrieval

├── Chroma Vector Search

└── BM25 Search

↓

Cross-Encoder Reranker

↓

Context Builder

↓

Llama 3.2 (Ollama)

↓

Answer Generation

↓

Source Attribution

---

# 🛠 Technology Stack

## Backend

- FastAPI
- Python
- LangChain
- ChromaDB
- Ollama
- Sentence Transformers
- Rank-BM25

## Frontend

- React
- Vite
- Tailwind CSS
- Framer Motion
- Axios

## AI Components

### LLM

- Llama 3.2 (Ollama)

### Embeddings

- Sentence Transformers

### Retrieval

- ChromaDB
- BM25

### Reranking

- Cross Encoder Models

## Infrastructure

- Docker
- Docker Compose

---

# 🐳 Docker Support

The Banking RAG Assistant is fully containerized using Docker, enabling consistent deployment across environments.

### Docker Architecture

Frontend (React + Vite)
        ↓
Backend (FastAPI + LangChain)
        ↓
ChromaDB Vector Store
        ↓
Ollama (Llama 3.2)

### Docker Components

- Dockerized FastAPI Backend
- Dockerized React Frontend
- Docker Compose Orchestration
- Persistent ChromaDB Storage
- Persistent Uploaded Document Storage
- Host-Based Ollama Integration

### Benefits

- One-command startup using Docker Compose
- Consistent development and deployment environments
- Simplified dependency management
- Easy portability across systems
- Production-ready containerized architecture

### Run with Docker

```bash
docker compose build
docker compose up
```

Frontend:
http://localhost:5173

Backend:
http://localhost:8000

API Docs:
http://localhost:8000/docs

---

# 📂 Project Structure

backend/

├── app/

│ ├── api/

│ ├── chains/

│ ├── embeddings/

│ ├── retrievers/

│ ├── services/

│ ├── utils/

│ └── config.py

├── chroma_db/

├── uploaded_docs/

└── main.py

frontend/

├── src/

│ ├── components/

│ ├── pages/

│ ├── services/

│ └── assets/

└── package.json

---

# 🔄 Complete Development Journey

## Phase 1–5

Foundation Setup

- FastAPI Backend
- React Frontend
- ChromaDB Integration
- Ollama Integration

---

## Phase 6–10

Document Processing

- PDF Upload
- Chunking Pipeline
- Embeddings Generation
- Vector Storage

---

## Phase 11–17

Chat Experience

- Chat Interface
- Source References
- Source Viewer
- Conversation UI

---

## Phase 18–22

Retrieval Improvements

- Query Rewriting
- Query Expansion
- BM25 Search
- Hybrid Retrieval

---

## Phase 23

Cross Encoder Reranking

- Candidate Ranking
- Relevance Scoring

---

## Phase 24–26

Metadata Intelligence

- Document Filtering
- Document Type Filtering
- Metadata-Aware Retrieval

---

## Phase 27

BM25 Startup Loading

- Persistent Retrieval Index
- Automatic Index Restoration

---

## Phase 28

Conversational Retrieval

- Conversation Rewriting
- Follow-Up Question Handling

---

## Phase 31

Conversation Memory

- Conversation-Based Memory
- Multi-Chat Support

---

## Phase 34

Production Hardening & Deployment

- PDF Validation
- Upload Restrictions
- File Size Limits
- Configuration Management
- Docker Containerization
- Docker Compose Deployment
- Ollama Container Integration

---

# 🔒 Security & Validation

Implemented:

- PDF-Only Uploads
- File Size Validation
- Error Handling
- Safe Retrieval Rules
- Source-Grounded Responses

---

# 📊 Example Query

Question:

What is mobile banking?

Answer:

Mobile banking refers to a digital banking channel offered by banks that allows customers to manage accounts and access banking services through mobile applications, USSD, and SMS.

Sources:

- Digital Banking Guidelines.pdf (Page 2)

---

# 🎓 Key Learnings

This project provided hands-on experience with:

- Retrieval-Augmented Generation (RAG)
- Semantic Search
- Hybrid Retrieval Systems
- Query Optimization
- Cross-Encoder Reranking
- Local LLM Deployment
- FastAPI Development
- React Application Development
- Vector Databases
- Production-Oriented AI Systems

---

# 🚀 Future Enhancements

Potential Version 2 Improvements:

- OCR for Scanned PDFs
- User Authentication
- PostgreSQL Chat Storage
- Redis Memory Layer
- Streaming Responses
- Cloud Deployment
- Multi-User Support
- Enterprise Access Control

---

# 👨‍💻 Author

Developed as an end-to-end advanced RAG project to gain practical expertise in modern AI-powered retrieval systems, document intelligence, and production-grade LLM applications.

⭐ If you found this project useful, consider giving it a star.
