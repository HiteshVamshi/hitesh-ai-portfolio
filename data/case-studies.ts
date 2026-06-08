export const caseStudies = [
  {
    title: "Search & Discovery for EdTech Content",
    slug: "search-discovery",
    summary:
      "A production search system combining lexical retrieval, semantic ranking, query understanding, and learning-context signals.",
    problem:
      "Students need to find the right practice, video, explanation, or test item even when their query is vague, misspelled, or domain-specific.",
    role: "Owned ML/NLP workflows across query understanding, retrieval quality, ranking features, and relevance evaluation.",
    techniques: ["Elasticsearch", "Solr", "Semantic Search", "Bi-Encoder", "Cross-Encoder"],
    stack: ["Python", "PySpark", "Elasticsearch", "Solr", "FastAPI"]
  },
  {
    title: "Concept Mastery and Knowledge Tracing",
    slug: "concept-mastery",
    summary:
      "Student mastery modeling for concept-level diagnostics, weak-area detection, and personalized progression.",
    problem:
      "Learning platforms need reliable mastery estimates from sparse, noisy attempts across concepts, exams, and journeys.",
    role: "Designed mastery signals, feature pipelines, evaluation slices, and explainable diagnostic outputs.",
    techniques: ["BKT", "DKT", "GKT", "Mastery Modeling", "Learning Graphs"],
    stack: ["Python", "PySpark", "Pandas", "Scikit-learn", "PyTorch"]
  },
  {
    title: "RAG + LLM Systems for Learning Content",
    slug: "rag-llm-education",
    summary:
      "Domain-grounded retrieval and LLM workflows for doubt solving, smart tagging, and educational content generation.",
    problem:
      "LLM answers in education must be grounded, age-appropriate, syllabus-aware, and connected to trusted content.",
    role: "Built retrieval, prompt, tagging, and evaluation workflows for learning-content use cases.",
    techniques: ["RAG", "Vector Search", "Prompting", "Fine-tuning", "Evaluation"],
    stack: ["Python", "Vector DB", "FastAPI", "LLMs", "PostgreSQL"]
  }
];
