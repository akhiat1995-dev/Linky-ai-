from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings


def load_master_index():
    embeddings = HuggingFaceEmbeddings(
        model_name="all-mpnet-base-v2"
    )

    vectorstore = FAISS.load_local(
        "reference/faiss_index",
        embeddings,
        allow_dangerous_deserialization=True
    )

    return vectorstore
