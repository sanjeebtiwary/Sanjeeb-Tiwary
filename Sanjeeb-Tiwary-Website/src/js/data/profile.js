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
      "summary": "Machine Learning Engineer with 2+ years of experience architecting and deploying production solutions across Machine Learning, Computer Vision, Generative AI, and Retrieval-Augmented Generation (RAG). Proven track record building end-to-end Python pipelines, low-latency microservices, and scalable vector-retrieval systems using PyTorch, scikit-learn, FastAPI, Qdrant, PostgreSQL, Docker, and AWS.",
      "focus": "Document intelligence, semantic retrieval (RAG), object detection and segmentation, geospatial imagery analytics, model evaluation, and production AI application engineering."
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
          "Architected and delivered end-to-end machine learning workflows spanning data preprocessing, feature engineering, model training, validation, and production inference.",
          "Built LLM-powered document intelligence and Retrieval-Augmented Generation (RAG) workflows—including legal document retrieval—using Llama 3, BGE embeddings, and Qdrant vector search for context-grounded question answering.",
          "Engineered unstructured document ingestion and parsing pipelines with PyPDF2 and PyMuPDF to extract, clean, chunk, and index dense text for semantic retrieval.",
          "Designed hybrid data storage and retrieval layers combining PostgreSQL for relational/application state with Qdrant for high-dimensional similarity search.",
          "Developed low-latency RESTful inference and application services with FastAPI to connect ML and Generative AI models to downstream clients and internal tools.",
          "Built computer vision pipelines using PyTorch, OpenCV, and YOLOv8 for object detection, image segmentation, and roadside/infrastructure asset identification.",
          "Processed and transformed geospatial datasets and imagery to support location-aware analytics, asset mapping, and spatial intelligence workflows.",
          "Contributed to smart-city geospatial and anomaly detection analytics, supporting measurable gains including a 25% reduction in latency and a 20% improvement in anomaly detection accuracy.",
          "Implemented automated data validation, cleaning, and quality-assurance checks to maintain reliable inputs across training and inference pipelines.",
          "Orchestrated recurring data and ML pipelines using workflow scheduling and experiment-tracking tooling (Airflow, MLflow) across cloud and local environments.",
          "Containerized ML microservices and backend APIs with Docker for reproducible builds, consistent deployments, and on-premises or cloud execution on AWS.",
          "Translated ambiguous domain and operational requirements into practical ML/AI system designs through cross-functional collaboration and technical prototyping.",
          "Evaluated emerging model architectures, retrieval techniques, and tooling through structured experimentation to balance accuracy, latency, and maintainability."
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
        "summary": "A domain-focused legal AI platform that ingests unstructured legal documents, retrieves relevant passages via semantic search, and generates context-grounded answers.",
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
        "problem": "Legal documents are lengthy, dense, and unstructured, making manual lookup slow and prone to missing relevant statutory or case context.",
        "contribution": [
          "Built document ingestion, parsing, and chunking pipelines to prepare legal text for semantic indexing.",
          "Implemented embedding generation and Qdrant vector similarity search for accurate passage retrieval.",
          "Developed PostgreSQL and FastAPI backend services to orchestrate retrieval, storage, and query workflows."
        ]
      },
      {
        "tags": [
          "Project"
        ],
        "slug": "geospatial-segmentation",
        "title": "Geospatial Asset Detection and Segmentation",
        "summary": "Computer vision workflows for detecting, segmenting, and evaluating physical and infrastructure assets across geospatial imagery.",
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
        "problem": "Manually identifying and delineating assets across large-scale geospatial image collections is slow, costly, and hard to standardize.",
        "contribution": [
          "Developed asset detection and image segmentation workflows tailored to geospatial imagery.",
          "Applied image-processing and model-evaluation techniques to benchmark segmentation quality and refine outputs."
        ]
      },
      {
        "tags": [
          "Project"
        ],
        "slug": "nhai-asset-detection",
        "title": "NHAI — Computer Vision for Asset Detection",
        "summary": "Object detection and image-processing workflows for identifying roadside and highway infrastructure assets from visual imagery.",
        "categories": [
          "cv"
        ],
        "tech": [
          "Object detection",
          "Image processing",
          "OpenCV"
        ],
        "problem": "Highway and roadside asset monitoring requires consistent, repeatable detection across large volumes of visual data.",
        "contribution": [
          "Built computer vision pipelines using OpenCV and object-detection techniques to locate and classify infrastructure assets.",
          "Supported structured architecture planning and visual inspection workflows for roadside asset analysis."
        ]
      },
      {
        "tags": [
          "Project"
        ],
        "slug": "varanasi-smart-city",
        "title": "Varanasi Smart City — AI and Geospatial Analytics",
        "summary": "Real-time AI and geospatial analytics workflows for urban monitoring, spatial data processing, and anomaly detection.",
        "categories": [
          "geo",
          "predictive"
        ],
        "tech": [
          "Geospatial analytics",
          "Anomaly detection",
          "Python"
        ],
        "problem": "High-volume urban data streams require low-latency processing and reliable anomaly detection to support timely city operations.",
        "contribution": [
          "Developed AI and geospatial data-processing workflows to analyze urban feeds and surface anomalies.",
          "Improved pipeline efficiency and model reliability, contributing to a 25% reduction in latency and a 20% gain in anomaly detection accuracy."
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
        "summary": "Comparative study and evaluation of machine learning and statistical models for brain-stroke risk prediction across peer-reviewed publications.",
        "categories": [
          "predictive",
          "research"
        ],
        "tech": [
          "scikit-learn",
          "Classification",
          "Model evaluation"
        ],
        "problem": "Early, data-driven identification of stroke risk factors is vital to support timely clinical screening and preventive care.",
        "contribution": [
          "Conducted comparative modeling and evaluation across classification and machine learning algorithms on clinical indicators.",
          "Analyzed model trade-offs and performance metrics to identify effective predictive approaches."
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
        "summary": "Machine learning modeling and regression analysis for predicting algae growth from environmental observations, published in 2023.",
        "categories": [
          "predictive",
          "research"
        ],
        "tech": [
          "Machine learning",
          "Regression"
        ],
        "problem": "Unmonitored algae blooms degrade water quality and aquatic ecosystems, creating a need for predictive environmental modeling.",
        "contribution": [
          "Formulated and trained machine learning regression models on environmental water-body observations to forecast algae growth.",
          "Evaluated predictive performance across modeling approaches for environmental monitoring."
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
        "summary": "Publicly released benchmark datasets on IEEE DataPort for abnormal high-density crowd behavior and queue waiting-time research.",
        "categories": [
          "cv",
          "research"
        ],
        "tech": [
          "Dataset curation",
          "Computer Vision"
        ],
        "problem": "Research in dense-crowd safety and queue dynamics lacks standardized, openly accessible labelled datasets for reproducible benchmarking.",
        "contribution": [
          "Curated, structured, and published two open research datasets on IEEE DataPort covering abnormal high-density crowds and queue waiting times.",
          "Established documented data resources to support computer vision and operational queueing research."
        ],
        "link": {
          "label": "View on IEEE DataPort",
          "href": "https://ieee-dataport.org/documents/abnormal-high-density-crowds"
        }
      },
      {
        "slug": "agentops-intelligence",
        "title": "AgentOps Intelligence",
        "summary": "Deterministic governance architecture for tool-using AI agents with separated authorization, execution, and outcome verification.",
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
        "problem": "Autonomous tool-using agents can take unintended or unverified actions without strict permission boundaries and independent checks.",
        "contribution": [
          "Separated agent planning from tool execution authority behind a deterministic policy and registry layer.",
          "Defined post-execution verification, failure attribution, and synthetic benchmark scenarios to test reliability."
        ],
        "tags": [
          "Project"
        ]
      },
      {
        "slug": "law-enforcement-documents",
        "title": "AI for Law Enforcement — Document Generation",
        "summary": "Proposed multi-modal architecture for transforming FIRs, audio/text inputs, and scanned forms into officer-reviewed legal drafts.",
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
        "problem": "Manual transcription and form population in legal workflows cause repetitive effort, formatting inconsistencies, and transcription errors.",
        "contribution": [
          "Designed an end-to-end pipeline combining OCR/speech ingestion, entity extraction, and structured legal document generation.",
          "Built human-in-the-loop officer review checkpoints prior to final sign-off and dispatch."
        ],
        "tags": [
          "Project"
        ]
      },
      {
        "slug": "camera-crowd-management",
        "title": "Real-Time Camera Crowd Management",
        "summary": "Reference architecture for privacy-aware multi-camera tracking, zone density metrics, and operator-reviewed crowd alerts.",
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
        "problem": "Continuous camera streams require persistent tracking and calibrated zone metrics without double-counting individuals or issuing unverified alerts.",
        "contribution": [
          "Architected decoupled stages for stream ingestion, detection/tracking, real-time state caching, and persistent telemetry.",
          "Specified zone-level analytics and operator-reviewed alert workflows for responsive crowd management."
        ],
        "tags": [
          "Project"
        ]
      },
      {
        "slug": "household-asset-management",
        "title": "Household Object Detection & Asset Management",
        "summary": "Mobile-camera inventory workflow featuring duplicate-candidate matching, confirmation prompts, and optional spatial metadata.",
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
        "problem": "Repeated scans of similar household items can create duplicate entries or misclassified records without explicit confirmation.",
        "contribution": [
          "Designed a confirmation-gated inventory workflow pairing object detection with duplicate-candidate similarity checks.",
          "Structured unique asset records with optional location context and local/GIS-ready storage."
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
        "topic": "Comparative evaluation of machine learning classifiers and statistical indicators for stroke risk prediction."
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
        "topic": "Evaluated ANN, Neural Collaborative Filtering, and XGBoost models on heart-disease and stroke risk data."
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
        "topic": "Modeled environmental observations across two US water bodies using ANN, GBDT, and SVM regressors."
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
        "topic": "Published benchmark dataset supporting detection and analysis of anomalous behavior in dense crowds."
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
        "topic": "Published dataset for modeling queue dynamics, service patterns, and waiting-time estimation."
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
        "topic": "Co-authored spatiotemporal analysis and benchmark review grounded in IEEE DataPort crowd data."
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
        "topic": "Comparative study contrasting theoretical queueing models against empirical and predictive estimators."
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