/* profile.js — content data. Single source of truth for every fact shown on the site. */
(function (global) {
  "use strict";
  var Site = (global.Site = global.Site || {});
  Site.data = Site.data || {};
  Object.assign(Site.data, {
  "profile": {
    "name": "Sanjeeb Tiwary",
    "headline": "Machine Learning Engineer | Computer Vision | Generative AI",
    "location": "Hyderabad, India",
    "email": "sanjeebtiwary9006@gmail.com",
    "photoUrl": "assets/images/sanjeeb-tiwary.png",
    "resumeUrl": "assets/docs/Sanjeeb_Tiwary_Resume_2026.pdf",
    "summary": "Machine Learning Engineer with 2+ years of experience across Machine Learning, Computer Vision, Generative AI, and Retrieval-Augmented Generation (RAG). Experienced in developing Python-based AI pipelines and services using PyTorch, scikit-learn, FastAPI, vector databases, and AWS.",
    "focus": "Document intelligence, semantic retrieval, object detection, image analysis, geospatial applications, model evaluation, and AI application development."
  },
  "links": [
    {
      "label": "LinkedIn",
      "href": "https://www.linkedin.com/in/sanjeeb-tiwary/"
    },
    {
      "label": "GitHub",
      "href": "https://github.com/sanjeebtiwary"
    },
    {
      "label": "Kaggle",
      "href": "https://www.kaggle.com/sanjeebtiwary"
    },
    {
      "label": "Medium",
      "href": "https://sanjeebtiwary.medium.com/about"
    },
    {
      "label": "Blogspot",
      "href": "https://sanjeebtiwary.blogspot.com/"
    },
    {
      "label": "SciProfiles",
      "href": "https://sciprofiles.com/profile/3340696"
    },
    {
      "label": "Google Scholar",
      "href": "https://scholar.google.com/citations?user=Qos8aDMAAAAJ&hl=en"
    }
  ],
  "skills": [
    {
      "group": "Programming",
      "items": [
        "Python",
        "SQL",
        "Go"
      ]
    },
    {
      "group": "Machine Learning",
      "items": [
        "PyTorch",
        "TensorFlow",
        "scikit-learn",
        "Keras",
        "CNNs",
        "RNNs",
        "Feature engineering",
        "Model evaluation"
      ]
    },
    {
      "group": "Computer Vision",
      "items": [
        "YOLOv8",
        "OpenCV",
        "OCR",
        "Image segmentation"
      ]
    },
    {
      "group": "Generative AI & NLP",
      "items": [
        "Large Language Models",
        "Embeddings",
        "RAG"
      ]
    },
    {
      "group": "Data & Retrieval",
      "items": [
        "Qdrant",
        "PostgreSQL",
        "Vector search",
        "Document ingestion",
        "Data preprocessing",
        "ETL pipelines"
      ]
    },
    {
      "group": "Backend & MLOps",
      "items": [
        "FastAPI",
        "Microservices",
        "Docker",
        "Podman",
        "MLflow",
        "Airflow",
        "CI/CD"
      ]
    },
    {
      "group": "Cloud",
      "items": [
        "AWS SageMaker",
        "Amazon S3",
        "Amazon EC2"
      ]
    }
  ],
  "experience": [
    {
      "org": "Technowell Enterprise Services Pvt. Ltd.",
      "location": "Hyderabad",
      "dates": "January 2024 – September 2026",
      "title": "ML & AI Specialist / Data Science Specialist",
      "roles": [
        {
          "title": "Data Science Specialist",
          "dates": "Jan 2025 – Sep 2026"
        },
        {
          "title": "Geospatial Data Engineer",
          "dates": "Mar 2024 – Jan 2025"
        },
        {
          "title": "Scientific Researcher (Intern)",
          "dates": "Jan 2024 – Mar 2024"
        }
      ],
      "points": [
        "Developed Generative AI and RAG workflows for legal document analysis, combining language models, document processing, and context retrieval.",
        "Built document ingestion and semantic retrieval pipelines to process unstructured content, generate embeddings, and retrieve relevant context for LLM-based applications.",
        "Developed Python-based backend services and AI inference APIs using FastAPI and REST interfaces.",
        "Implemented computer vision and OCR workflows using OpenCV and YOLOv8 for image analysis, object detection, and asset-related data extraction.",
        "Worked with PostgreSQL, Qdrant, and AWS services to support data storage, retrieval, and AI application workflows.",
        "Supported model evaluation and data pipeline development, using MLflow and Airflow for experiment tracking and orchestration where applicable."
      ],
      "tech": [
        "Python",
        "FastAPI",
        "OpenCV",
        "YOLOv8",
        "Qdrant",
        "PostgreSQL",
        "AWS",
        "MLflow",
        "Airflow"
      ],
      "projects": [
        "law-llm",
        "geospatial-segmentation",
        "nhai-asset-detection",
        "varanasi-smart-city"
      ]
    }
  ],
  "categories": [
    {
      "id": "cv",
      "label": "Computer Vision"
    },
    {
      "id": "genai",
      "label": "Generative AI & LLMs"
    },
    {
      "id": "geo",
      "label": "Geospatial ML"
    },
    {
      "id": "nlp",
      "label": "NLP"
    },
    {
      "id": "predictive",
      "label": "Predictive Analytics"
    },
    {
      "id": "research",
      "label": "Research"
    }
  ],
  "workTags": [
    "Project",
    "Research paper",
    "Conferences",
    "Journal paper",
    "Research datasets"
  ],
  "projects": [
    {
      "tags": [
        "Project"
      ],
      "slug": "law-llm",
      "title": "LAW LLM — Legal Document Intelligence and RAG",
      "summary": "A legal AI application that retrieves relevant passages from legal documents and produces context-grounded answers.",
      "categories": [
        "genai",
        "nlp"
      ],
      "tech": [
        "LLMs",
        "RAG",
        "Embeddings",
        "Qdrant",
        "PostgreSQL",
        "FastAPI"
      ],
      "problem": "Legal documents are long and unstructured, making it slow to locate the passages that answer a specific question.",
      "contribution": [
        "Document ingestion and text processing.",
        "Embedding generation and Qdrant vector search for context retrieval.",
        "PostgreSQL and FastAPI services supporting retrieval and application workflows."
      ]
    },
    {
      "tags": [
        "Project"
      ],
      "slug": "geospatial-segmentation",
      "title": "Geospatial Asset Detection and Segmentation",
      "summary": "Computer vision workflows for detecting and segmenting assets in geospatial imagery.",
      "categories": [
        "cv",
        "geo"
      ],
      "tech": [
        "Computer Vision",
        "Image segmentation",
        "Geospatial data",
        "Model evaluation"
      ],
      "problem": "Identifying infrastructure assets across large geospatial image sets is impractical to do manually.",
      "contribution": [
        "Asset detection and image segmentation workflows on geospatial data.",
        "Model evaluation and image-processing techniques to assess detection and segmentation results."
      ]
    },
    {
      "tags": [
        "Project"
      ],
      "slug": "nhai-asset-detection",
      "title": "NHAI — Computer Vision for Asset Detection",
      "summary": "Object detection and image processing for infrastructure-related asset analysis.",
      "categories": [
        "cv"
      ],
      "tech": [
        "Object detection",
        "Image processing",
        "OpenCV"
      ],
      "problem": "Infrastructure analysis requires consistent detection of roadside and highway assets from imagery.",
      "contribution": [
        "Computer vision–based asset detection using image-processing and object-detection techniques."
      ]
    },
    {
      "tags": [
        "Project"
      ],
      "slug": "varanasi-smart-city",
      "title": "Varanasi Smart City — AI and Geospatial Analytics",
      "summary": "AI and geospatial analytics application for urban data analysis and anomaly detection.",
      "categories": [
        "geo",
        "predictive"
      ],
      "tech": [
        "Geospatial analytics",
        "Anomaly detection",
        "Python"
      ],
      "problem": "Urban data streams need timely analysis to surface anomalies for city operations.",
      "contribution": [
        "Contributed to the AI and geospatial analytics application for urban data analysis and anomaly detection."
      ],
      "results": "Project results reported a 25% reduction in latency and a 20% improvement in anomaly detection accuracy."
    },
    {
      "tags": [
        "Research paper",
        "Journal paper"
      ],
      "slug": "brain-stroke-prediction",
      "title": "Brain-Stroke Prediction with Machine Learning",
      "summary": "Comparative evaluation of machine learning models for predicting brain stroke, published in two peer-reviewed venues.",
      "categories": [
        "predictive",
        "research"
      ],
      "tech": [
        "scikit-learn",
        "Classification",
        "Model evaluation"
      ],
      "problem": "Early identification of stroke risk can support timely clinical intervention.",
      "contribution": [
        "Comparative analysis and evaluation of machine learning techniques for stroke prediction."
      ],
      "link": {
        "label": "Read paper (DOI)",
        "href": "https://doi.org/10.1007/s11042-024-20057-6"
      }
    },
    {
      "tags": [
        "Research paper",
        "Conferences"
      ],
      "slug": "algae-growth",
      "title": "Prediction of Algae Growth",
      "summary": "A machine learning perspective on predicting algae growth, published in 2023.",
      "categories": [
        "predictive",
        "research"
      ],
      "tech": [
        "Machine learning",
        "Regression"
      ],
      "problem": "Algae growth affects water quality and ecosystems; predicting it supports environmental monitoring.",
      "contribution": [
        "Applied machine learning methods to model and predict algae growth."
      ],
      "link": {
        "label": "Read paper (DOI)",
        "href": "https://doi.org/10.1145/3607947.3607967"
      }
    },
    {
      "tags": [
        "Research datasets"
      ],
      "slug": "crowd-datasets",
      "title": "Crowd and Queue Datasets",
      "summary": "Public datasets for abnormal high-density crowd analysis and queue waiting-time estimation on IEEE DataPort.",
      "categories": [
        "cv",
        "research"
      ],
      "tech": [
        "Dataset curation",
        "Computer Vision"
      ],
      "problem": "Crowd-safety and queue-analytics research needs openly available, labelled data.",
      "contribution": [
        "Created and published two datasets on IEEE DataPort."
      ],
      "link": {
        "label": "View on IEEE DataPort",
        "href": "https://ieee-dataport.org/documents/abnormal-high-density-crowds"
      }
    },
    {
      "slug": "agentops-intelligence",
      "title": "AgentOps Intelligence",
      "summary": "A deterministic prototype for governing tool-using AI agents through independent authorization, execution, and verification.",
      "categories": [
        "genai",
        "research"
      ],
      "tech": [
        "Python",
        "Tool registry",
        "Policy engine",
        "Verification",
        "Benchmarking"
      ],
      "problem": "Tool-using agents need enforceable authorization boundaries and independently checked outcomes.",
      "contribution": [
        "The supplied specification separates planning from tool execution authority.",
        "Formalizes failure attribution and synthetic benchmark scenarios."
      ],
      "tags": [
        "Project"
      ]
    },
    {
      "slug": "law-enforcement-documents",
      "title": "AI for Law Enforcement — Document Generation",
      "summary": "A proposed architecture for turning FIRs and complaints into officer-reviewed legal documents.",
      "categories": [
        "genai",
        "nlp",
        "cv"
      ],
      "tech": [
        "FastAPI",
        "PaddleOCR",
        "Whisper",
        "Transformers",
        "PostgreSQL",
        "Legal-BERT"
      ],
      "problem": "Manual transcription across legal forms creates repetitive work, inconsistent records, and opportunities for errors.",
      "contribution": [
        "The proposed design combines multi-modal ingestion, entity extraction, and legal template population.",
        "Requires officer review before signing and dispatch."
      ],
      "tags": [
        "Project"
      ]
    },
    {
      "slug": "camera-crowd-management",
      "title": "Real-Time Camera Crowd Management",
      "summary": "A reference architecture for anonymous multi-camera tracking, zone metrics, and advisory crowd alerts.",
      "categories": [
        "cv",
        "predictive"
      ],
      "tech": [
        "YOLOv8",
        "ByteTrack",
        "RTSP",
        "FastAPI",
        "PostgreSQL",
        "Redis"
      ],
      "problem": "Live camera feeds need reliable detection, anonymous tracking, and timely spatial metrics without treating every frame as a new person.",
      "contribution": [
        "The baseline separates stream ingestion, GPU inference, tracking, metrics, and telemetry.",
        "Defines calibrated zone analytics and operator-reviewed alerts."
      ],
      "tags": [
        "Project"
      ]
    },
    {
      "slug": "household-asset-management",
      "title": "Household Object Detection & Asset Management",
      "summary": "A proposed mobile-camera inventory workflow with duplicate-candidate review and optional location context.",
      "categories": [
        "cv",
        "geo"
      ],
      "tech": [
        "YOLOv8",
        "MobileNet",
        "Mobile camera APIs",
        "SQLite",
        "GIS"
      ],
      "problem": "Repeated camera observations can create duplicate inventory records; visually similar objects need explicit review.",
      "contribution": [
        "The proposed workflow creates records only after user confirmation.",
        "Combines detection, candidate matching, unique record IDs, and optional location metadata."
      ],
      "tags": [
        "Project"
      ]
    }
  ],
  "publications": [
    {
      "slug": "stroke-comparative-analysis",
      "title": "Machine learning for brain-stroke prediction: comparative analysis and evaluation",
      "year": 2024,
      "type": "Peer-reviewed article",
      "tags": [
        "Research paper",
        "Journal paper"
      ],
      "href": "https://link.springer.com/article/10.1007/s11042-024-20057-6",
      "topic": "Comparative machine-learning and statistical analysis of stroke-related health indicators."
    },
    {
      "slug": "heart-disease-stroke",
      "title": "Exploring Machine Learning Techniques for Predicting Brain Stroke from Heart Disease: Insights from ANN, NCF, and XG Boost",
      "year": 2025,
      "type": "Peer-reviewed chapter",
      "tags": [
        "Research paper"
      ],
      "href": "https://link.springer.com/chapter/10.1007/978-3-031-82516-3_2",
      "topic": "ANN, Neural Collaborative Filtering, and XG Boost approaches using an open-source medical dataset."
    },
    {
      "slug": "algae-growth-paper",
      "title": "Prediction of Algae Growth: A Machine Learning Perspective",
      "year": 2023,
      "type": "Conference paper",
      "tags": [
        "Research paper",
        "Conferences"
      ],
      "href": "https://dl.acm.org/doi/10.1145/3607947.3607967",
      "topic": "ANN, GBDT, and SVM models for environmental observations from two US water bodies."
    },
    {
      "slug": "abnormal-high-density-crowds",
      "title": "Abnormal High Density Crowds",
      "year": 2023,
      "type": "Dataset",
      "tags": [
        "Research datasets"
      ],
      "href": "https://ieee-dataport.org/documents/abnormal-high-density-crowds",
      "topic": "Public dataset for research into abnormal behavior in dense crowds."
    },
    {
      "slug": "queue-waiting-time",
      "title": "Queue Waiting Time Dataset",
      "year": 2023,
      "type": "Dataset",
      "tags": [
        "Research datasets"
      ],
      "href": "https://ieee-dataport.org/documents/queue-waiting-time-dataset",
      "topic": "Public dataset for research into waiting time and queue behavior."
    },
    {
      "slug": "crowd-analysis",
      "title": "Abnormal High-Density Crowds — Spatiotemporal Modeling & Surveillance",
      "year": 2024,
      "type": "Research report",
      "tags": [
        "Research paper"
      ],
      "href": "assets/docs/crowd-analysis.pdf",
      "topic": "Supplied analysis referencing IEEE DataPort; group-authored report with source-reported benchmarks."
    },
    {
      "slug": "queue-analysis",
      "title": "Empirical and Theoretical Analysis of Queue Waiting Time Data",
      "year": 2023,
      "type": "Research report",
      "tags": [
        "Research paper"
      ],
      "href": "assets/docs/queue-analysis.pdf",
      "topic": "Supplied analysis comparing stochastic queueing formulations and predictive models."
    }
  ],
  "education": [
    {
      "degree": "B.Tech in Computer Science and Engineering",
      "school": "Kalinga Institute of Industrial Technology – University",
      "dates": "2021 – 2024",
      "score": "CGPA 7.90"
    },
    {
      "degree": "Diploma in Electronics and Telecommunication",
      "school": "Kalinga Institute of Industrial Technology – Polytechnic",
      "dates": "2018 – 2021",
      "score": "82.30%"
    }
  ],
  "certifications": [
    "Generative AI with Large Language Models",
    "British Airways Data Science Virtual Experience Program",
    "Microsoft Excel – Data Analytics",
    "Power Query and PivotTables",
    "Namma Yatri Open Mobility Challenge",
    "Data Tales 2023"
  ],
  "articleCategories": [
    {
      "id": "ai",
      "label": "AI & Machine Learning"
    },
    {
      "id": "data",
      "label": "Data & Business"
    },
    {
      "id": "engineering",
      "label": "Engineering"
    },
    {
      "id": "career",
      "label": "Career"
    }
  ],
  "articles": [
    {
      "category": "ai",
      "outlet": "Medium",
      "date": "2024-06-22",
      "title": "AI’s Superiority Unveiled: Transforming Critical Domains",
      "href": "https://sanjeebtiwary.medium.com/ais-superiority-unveiled-transforming-critical-domains-033eff121026"
    },
    {
      "category": "ai",
      "outlet": "Medium",
      "date": "2024-06-22",
      "title": "Unlocking the Black Box: The Importance of Explainable AI in Today’s Technology",
      "href": "https://sanjeebtiwary.medium.com/unlocking-the-black-box-the-importance-of-explainable-ai-in-todays-technology-96fca1926115"
    },
    {
      "category": "ai",
      "outlet": "Medium",
      "date": "2024-02-27",
      "title": "Unraveling Mysteries with Physics-Informed Neural Networks",
      "href": "https://sanjeebtiwary.medium.com/unraveling-mysteries-with-physics-informed-neural-networks-a-journey-into-cutting-edge-scientific-b0187b5da74c"
    },
    {
      "category": "data",
      "outlet": "Medium",
      "date": "2024-02-27",
      "title": "Unveiling the Power Play: How Amazon Utilizes Business Intelligence to Shape Customer Behavior",
      "href": "https://sanjeebtiwary.medium.com/unveiling-the-power-play-how-amazon-utilizes-business-intelligence-to-shape-customer-behavior-336cf3defb2c"
    },
    {
      "category": "data",
      "outlet": "Blogspot",
      "date": "2024-02-27",
      "title": "Decoding Business Intelligence: Navigating Concepts, Unveiling Components, and Empowering Applications",
      "href": "https://sanjeebtiwary.blogspot.com/2024/02/decoding-business-intelligence.html"
    },
    {
      "category": "ai",
      "outlet": "Medium",
      "date": "2024-02-25",
      "title": "Unleashing the Power of AI-as-a-Service (AIaaS) for Professionals and AI Scientists",
      "href": "https://sanjeebtiwary.medium.com/unleashing-the-power-of-ai-as-a-service-aiaas-for-professionals-and-ai-scientists-74675c02a0e0"
    },
    {
      "category": "ai",
      "outlet": "Blogspot",
      "date": "2024-02-25",
      "title": "Unleashing the Power of Conversations with IBM Watsonx Assistant",
      "href": "https://sanjeebtiwary.blogspot.com/2024/02/in-dynamic-landscape-of-technological.html"
    },
    {
      "category": "data",
      "outlet": "Blogspot",
      "date": "2024-02-23",
      "title": "Unraveling the Wonders of Data Science: A Journey into the World of Insights",
      "href": "https://sanjeebtiwary.blogspot.com/2024/02/blog-post.html"
    },
    {
      "category": "career",
      "outlet": "Medium",
      "date": "2024-01-30",
      "title": "Unlocking the Path to Becoming a LinkedIn Top Voice",
      "href": "https://sanjeebtiwary.medium.com/unlocking-the-path-to-becoming-a-linkedin-top-voice-a38dd4665f51"
    },
    {
      "category": "data",
      "outlet": "Medium",
      "date": "2023-12-29",
      "title": "Unleash the Data Dragon: Igniting Your Business’s Journey to Unicorn Status!",
      "href": "https://sanjeebtiwary.medium.com/unleash-the-data-dragon-igniting-your-businesss-journey-to-unicorn-status-ee5f50eaaf8a"
    },
    {
      "category": "engineering",
      "outlet": "Medium",
      "date": "2023-12-19",
      "title": "Discover the Power of FastAPI for High-Performance Web Applications",
      "href": "https://sanjeebtiwary.medium.com/discover-the-power-of-fastapi-the-ultimate-solution-for-building-high-performance-web-applications-a907434c9b6b"
    },
    {
      "category": "ai",
      "outlet": "Medium",
      "date": "2023-08-31",
      "title": "Exploring the Wonders of Neural Network Architectures",
      "href": "https://sanjeebtiwary.medium.com/exploring-the-wonders-of-neural-network-architectures-c0a5be039d38"
    },
    {
      "category": "data",
      "outlet": "Medium",
      "date": "2023-08-25",
      "title": "Geospatial Analysis Unveiled: Navigating the World through Data and Geography",
      "href": "https://sanjeebtiwary.medium.com/geospatial-analysis-unveiled-navigating-the-world-through-data-and-geography-8928187dae8e"
    },
    {
      "category": "ai",
      "outlet": "Blogspot",
      "date": "2023-08-11",
      "title": "Prediction of Algae Growth: A Machine Learning Perspective",
      "href": "https://sanjeebtiwary.blogspot.com/2023/08/prediction-of-algae-growth-machine.html"
    }
  ],
  "readingMeta": {
    "agentops-intelligence": {
      "status": "Prototype specification",
      "dateLabel": "October 2026 · v1.0.0-PROTOTYPE"
    },
    "law-enforcement-documents": {
      "status": "Proposed system design",
      "dateLabel": "November 2026 · v5.2"
    },
    "nhai-asset-detection": {
      "status": "Project with architecture draft",
      "dateLabel": "Draft metadata: 2 November 2025 · NHAI-HAIP-TLD-2026-V1"
    },
    "camera-crowd-management": {
      "status": "Reference architecture",
      "dateLabel": "4 November 2026 · v1.0.0"
    },
    "household-asset-management": {
      "status": "Proposed system design",
      "dateLabel": "November 2024 · v5.2"
    },
    "stroke-comparative-analysis": {
      "status": "Published journal article",
      "dateLabel": "First online: 20 August 2024 · June 2025 issue"
    },
    "heart-disease-stroke": {
      "status": "Published book chapter",
      "dateLabel": "27 February 2025"
    },
    "algae-growth-paper": {
      "status": "Published conference paper",
      "dateLabel": "28 September 2023 · IC3 conference: 3–5 August 2023"
    },
    "crowd-analysis": {
      "status": "Supplied research report",
      "dateLabel": "Report: 4 June 2024 · dataset reference: 2023"
    },
    "queue-analysis": {
      "status": "Supplied research report",
      "dateLabel": "28 August 2023 · date on report"
    },
    "abnormal-high-density-crowds": {
      "status": "Published research dataset",
      "dateLabel": "2023 · IEEE DataPort"
    },
    "queue-waiting-time": {
      "status": "Published research dataset",
      "dateLabel": "2023 · IEEE DataPort"
    },
    "brain-stroke-prediction": {
      "status": "Published research",
      "dateLabel": "Journal: 2024 online · chapter: 2025"
    },
    "algae-growth": {
      "status": "Published conference research",
      "dateLabel": "2023"
    },
    "crowd-datasets": {
      "status": "Published research datasets",
      "dateLabel": "2023 · IEEE DataPort"
    },
    "law-llm": {
      "status": "Portfolio project",
      "dateLabel": "From the 2026 résumé"
    },
    "geospatial-segmentation": {
      "status": "Portfolio project",
      "dateLabel": "From the 2026 résumé"
    },
    "varanasi-smart-city": {
      "status": "Portfolio project",
      "dateLabel": "From the 2026 résumé"
    }
  }
});
})(window);
