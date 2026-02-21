import os
from langchain_core.documents import Document
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS

REFERENCE_DIR = "reference/rag_docs"


def load_reference_docs():
    documents = []

    for filename in os.listdir(REFERENCE_DIR):
        if filename.endswith(".md"):
            section = filename.replace(".md", "")

            with open(
                os.path.join(REFERENCE_DIR, filename),
                "r",
                encoding="utf-8"
            ) as f:
                content = f.read()

            documents.append(
                Document(
                    page_content=content,
                    metadata={
                        "section": section,
                        "type": "master_reference"
                    }
                )
            )

    return documents


def build_and_save_index():
    embeddings = HuggingFaceEmbeddings(
        model_name="all-mpnet-base-v2"
    )

    docs = load_reference_docs()
    vectorstore = FAISS.from_documents(docs, embeddings)

    os.makedirs("reference/faiss_index", exist_ok=True)
    vectorstore.save_local("reference/faiss_index")

    print("✅ Master reference index created successfully")


if __name__ == "__main__":
    build_and_save_index()
