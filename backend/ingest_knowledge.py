import os
import glob
from langchain_community.document_loaders import TextLoader
from langchain_text_splitters import CharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS

def ingest():
    docs = []
    # Load all markdown files from reference/rag_docs
    files = glob.glob("reference/rag_docs/*.md")
    print(f"Found {len(files)} documents to ingest.")

    for file in files:
        loader = TextLoader(file, encoding="utf-8")
        docs.extend(loader.load())

    # Split text (simple splitter for now)
    text_splitter = CharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    split_docs = text_splitter.split_documents(docs)

    # Create Embeddings
    print("Loading embedding model...")
    embeddings = HuggingFaceEmbeddings(model_name="all-mpnet-base-v2")

    # Create Vector Store
    print("Creating FAISS index...")
    vectorstore = FAISS.from_documents(split_docs, embeddings)

    # Save to disk
    output_path = "reference/faiss_index"
    vectorstore.save_local(output_path)
    print(f"Index saved to {output_path}")

if __name__ == "__main__":
    ingest()
