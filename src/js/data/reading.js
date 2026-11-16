/* reading.js — content data. Single source of truth for every fact shown on the site. */
(function (global) {
  "use strict";
  var Site = (global.Site = global.Site || {});
  Site.data = Site.data || {};
  Object.assign(Site.data, {
  "documentSources": {
    "crowd": {
      "label": "Abnormal High-Density Crowds — supplied analysis",
      "href": "assets/docs/crowd-analysis.pdf"
    },
    "agent": {
      "label": "AgentOps Intelligence — prototype specification",
      "href": "assets/docs/agentops-specification.pdf"
    },
    "law": {
      "label": "Law Enforcement — proposed design v5.2",
      "href": "assets/docs/law-enforcement-design.pdf"
    },
    "lawSupplement": {
      "label": "Law Enforcement — alternate design (filename does not match content)",
      "href": "assets/docs/law-enforcement-supplement.pdf"
    },
    "highway": {
      "label": "Highway Asset Detection & Change Monitoring — architecture draft",
      "href": "assets/docs/highway-design.pdf"
    },
    "queue": {
      "label": "Queue Waiting Time — supplied analysis",
      "href": "assets/docs/queue-analysis.pdf"
    },
    "camera": {
      "label": "Camera Crowd Management — baseline specification",
      "href": "assets/docs/camera-crowd-design.pdf"
    },
    "household": {
      "label": "Household Asset Management — proposed design",
      "href": "assets/docs/household-design.pdf"
    }
  },
  "readingDetails": {
    "agentops-intelligence": {
      "status": "Prototype specification",
      "dateLabel": "October 2026 · v1.0.0-PROTOTYPE",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "AgentOps Intelligence places a deterministic control boundary between an untrusted planner and tools capable of changing state. The supplied reference manual describes a prototype, not a completed autonomous-agent deployment. Its central principle is separation of powers: the planner proposes, the policy engine authorizes, the tool executes, and an independent verifier checks the outcome."
        },
        {
          "id": "2",
          "title": "Architecture & trust boundaries",
          "body": "The execution engine coordinates request validation, registry lookup, policy checks, invocation, exception handling, and audit records. A tool registry maps names to strictly validated implementations. The planner, external webhooks, and model APIs remain in an untrusted zone; they cannot bypass the orchestrator. Tool implementations form a separate execution zone.\n\n**Execution sequence:** Request → resolve tool → validate arguments → evaluate policy → execute → verify postconditions → emit structured outcome."
        },
        {
          "id": "3",
          "title": "Failure taxonomy & formal model",
          "body": "The manual distinguishes INVALID_REQUEST, UNKNOWN_TOOL, POLICY_DENIAL, EXECUTION_FAILURE, VERIFICATION_FAILURE, and workflow-level TASK_FAILURE. A tool returning without an exception is not enough to declare success.\n\n$$P(t,a)=\\bigwedge_{i=1}^{k}p_i(t,a)$$\n\nExecution proceeds only when every policy predicate passes. The independent verifier evaluates the output against configured postconditions; a mismatch becomes VERIFICATION_FAILURE rather than SUCCESS."
        },
        {
          "id": "4",
          "title": "Benchmark protocol",
          "body": "The six illustrated synthetic cases include valid addition, division by zero, a numeric policy-bound violation, an empty-text verification failure, an unknown operation, and valid normalization. Expected-outcome accuracy and task success both use all benchmark cases as their denominator. Verification recall counts invalid outputs correctly flagged divided by all invalid outputs; precision measures correctly flagged invalid outputs among all flagged outputs. The specification does not provide measured performance scores."
        },
        {
          "id": "5",
          "title": "Integration & roadmap",
          "body": "New tools use explicit registration and validated parameters. The example maximum-value policy denies numeric arguments above its configured limit before any side effect. The roadmap marks the deterministic core and benchmark reliability phases completed, multi-step execution in progress, and gated planning, optional model integration, and REST operations planned. These are the statuses reported in the supplied prototype manual."
        },
        {
          "id": "6",
          "title": "Limitations & next steps",
          "body": "The illustrated tests exercise simple utility tools, not a demonstrated large production workload. Planned work includes dependency graphs, step recovery, persistent state, chain verification, and interchangeable planner interfaces. Any broader reliability or safety claim requires evaluation against realistic tools and adversarial scenarios."
        }
      ],
      "sourceKeys": [
        "agent"
      ],
      "relatedResearch": []
    },
    "law-enforcement-documents": {
      "status": "Proposed system design",
      "dateLabel": "November 2026 · v5.2",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "The supplied design proposes transforming raw FIRs and victim complaints into standardized Arrest Memos, Case Diaries, Charge Sheets, Witness Statements, and Summons. It combines text recognition, legal entity extraction, statute retrieval, templating, and an officer-controlled review process. The document is explicitly a proposed architecture; its performance figures are acceptance goals, not delivered results."
        },
        {
          "id": "2",
          "title": "Ingestion & legal NLP",
          "body": "The ingestion layer accepts typed text, PDF and image scans, handwriting, and voice input. PaddleOCR and handwriting recognition preserve document layout; Whisper transcribes speech. Transformer-based named-entity recognition extracts complainants, accused people, victims, witnesses, property, incident locations, and timestamps. Vector similarity retrieves candidate statutory provisions. Statutory references in the design need legal review and current jurisdiction-specific validation."
        },
        {
          "id": "3",
          "title": "System architecture",
          "body": "An asynchronous FastAPI gateway coordinates Python AI services, an R analytics service for precedent statistics and regional heatmaps, and a Java Spring Boot resource manager for duty scheduling and task queues. PostgreSQL stores cases and entities, Redis supports queues and cache, and ChromaDB or FAISS supports semantic retrieval. The proposal packages services for Docker and Kubernetes deployment."
        },
        {
          "id": "4",
          "title": "Review, document lifecycle & security",
          "body": "OCR/ASR → entity extraction → statutory suggestions → template draft → officer correction → approval → digital signature → dispatch. The conceptual schema separates users, police stations, cases, extracted entities, generated documents, and audit actions. Case states are DRAFT, UNDER_REVIEW, APPROVED, DISPATCHED, and ARCHIVED. Officers must approve before filing; autonomous unvalidated charge-sheet filing is out of scope.\n\nThe specification calls for PII masking, encryption, role-separated access, X.509 signing, and tamper-evident auditing. These are proposed controls rather than a security certification."
        },
        {
          "id": "5",
          "title": "Evaluation targets & development plan",
          "body": "| Proposed target | Validation approach |\n| --- | --- |\n| Entity extraction ≥95% match | Ground-truth annotated FIRs |\n| Draft generation ≤3.5 seconds | Concurrent-load benchmark |\n| Case-file time reduction ≥60% | Manual versus assisted time-motion study |\n| Availability ≥99.9% | Operational monitoring |\n\nThe phased plan covers legal requirements, an ingestion/OCR/NLP MVP, pilot testing, production hardening, and regional language integration. None of these targets is presented as an achieved benchmark."
        },
        {
          "id": "6",
          "title": "Risks & source clarification",
          "body": "Handwritten extraction errors, sensitive investigation data, incorrect statutory suggestions, officer adoption, and intermittent connectivity require human review, local-language evaluation, secure storage, and offline-safe synchronization. The second uploaded file whose name refers to energy billing actually contains another law-enforcement design. It is included as an alternate source here, not invented into an unrelated energy project."
        }
      ],
      "sourceKeys": [
        "law",
        "lawSupplement"
      ],
      "relatedResearch": []
    },
    "nhai-asset-detection": {
      "status": "Project with architecture draft",
      "dateLabel": "Draft metadata: 2 November 2025 · NHAI-HAIP-TLD-2026-V1",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "The existing portfolio describes infrastructure computer-vision work. The additional supplied HAIP specification expands that subject into a proposed highway asset intelligence platform: dashcam video and synchronized GNSS/IMU telemetry become a versioned geospatial inventory and a record of changes between surveys. Its status is Draft for Architecture Review Board. The identifier references 2026 while the front matter states 2 November 2025; those source fields are retained without claiming a deployment date."
        },
        {
          "id": "2",
          "title": "Eight-stage survey pipeline",
          "body": "1. Validate MP4 and synchronized GPS/IMU sidecars, including hashes and timestamp overlap.\n2. Decode and sample frames; reject blurred images through sharpness checks.\n3. Detect road signs, barriers, poles, and other approved classes with YOLOv8.\n4. Use ByteTrack to associate observations across frames and reduce duplicate counts.\n5. Extract visual embeddings from representative crops.\n6. Project image observations using calibrated camera geometry and vehicle pose.\n7. Match candidates to historical PostGIS assets.\n8. Generate change events and publish reviewable GIS layers."
        },
        {
          "id": "3",
          "title": "Geolocation is not a bounding box",
          "body": "A two-dimensional image detection is an observation, not a geographic coordinate. The document uses camera intrinsics, camera-to-world rotation, synchronized GNSS/IMU pose, and a local ground-plane intersection. Terrain, pitch errors, tunnels, and inaccurate sensor synchronization can all degrade the estimate. A calibrated projection and explicit uncertainty are required before an observation can become a spatial asset record."
        },
        {
          "id": "4",
          "title": "Temporal reconciliation",
          "body": "Matching combines spatial proximity, cosine similarity of visual features, class compatibility, and route alignment.\n\n$$S(A,O)=w_sS_{spatial}+w_vS_{visual}+w_cS_{class}+w_rS_{route}$$\n\nCandidate changes include NEW_ASSET, NOT_OBSERVED, REPLACED, and DAMAGED. A failure to observe an asset is not proof of theft or removal. Ambiguous matches and critical change events enter human review."
        },
        {
          "id": "5",
          "title": "Data, model roles & governance",
          "body": "PostgreSQL/PostGIS holds surveys, canonical assets, observations, change events, and review decisions. Separate object storage preserves media and crops; inference/event payloads are separated from authoritative asset identity. The draft names YOLOv8, ByteTrack, DINOv3, and optional ResNet classification. It also proposes optional open-vocabulary grounding; the package identity, model configuration, licensing, and deployment rights require verification before use. Face and plate redaction, scoped access, and evidence provenance are design requirements."
        },
        {
          "id": "6",
          "title": "Acceptance targets & open decisions",
          "body": "| Draft target | Value |\n| --- | --- |\n| Detection recall | ≥90% |\n| Detection precision | ≥92% |\n| Geolocation 90th-percentile error | ≤2.5 m under valid GNSS |\n| Repeat-survey correct linking | ≥95% |\n| Corridor processing | 100 km in <2 hours |\n\nThese are pilot exit goals, not achieved results. Open items include asset taxonomy, camera/telemetry standardization, adjudication thresholds, surveyed ground truth, and field validation. The existing résumé establishes the general CV contribution, not completion of every element in this new design."
        }
      ],
      "sourceKeys": [
        "highway"
      ],
      "relatedResearch": []
    },
    "camera-crowd-management": {
      "status": "Reference architecture",
      "dateLabel": "4 November 2026 · v1.0.0",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "The baseline specification describes a real-time camera system that turns RTSP streams into anonymous trajectories, zone occupancy, density, entry/exit flows, dwell time, and queue indicators. Continuous stream processing, GPU inference, analytics, storage, and API delivery are separated so they can scale independently. Deployment sizing must still be validated against the target workload."
        },
        {
          "id": "2",
          "title": "From video to spatial metrics",
          "body": "Frame decoding and sampling feed YOLOv8 person detection. ByteTrack or BoT-SORT associates detections across frames. Rather than projecting the bounding-box center, the system uses the bottom-center footpoint and a calibrated homography to map it to the ground plane. Polygon containment determines zone occupancy.\n\n$$D_z(t)=\\frac{O_z(t)}{A_z}$$\n\nDensity is occupancy divided by known physical zone area. Without reliable area and homography calibration, a camera cannot provide defensible people-per-square-metre estimates."
        },
        {
          "id": "3",
          "title": "Alerting & telemetry",
          "body": "A rule engine applies thresholds, hysteresis, and cooldowns to avoid repeated alerts. PostgreSQL stores time-indexed aggregate metrics, MongoDB holds flexible events and audits, and Redis supports live state. REST endpoints expose resources; SSE/WebSocket streams and webhooks deliver telemetry. Alerts remain advisory for operators, rather than autonomous emergency dispatch or physical gate control."
        },
        {
          "id": "4",
          "title": "Privacy & operating boundaries",
          "body": "The initial release excludes facial recognition, demographic inference, and automatic cross-camera identity resolution. Track IDs are anonymous and reset on disconnection. Raw video archiving remains with the external NVR; snapshots are minimized. Camera credentials are vault-managed, excluded from logs, and separated from public API responses. Network zones isolate camera feeds from application services."
        },
        {
          "id": "5",
          "title": "Sizing & acceptance criteria",
          "body": "The document proposes a 1–3-second capture-to-publication window and 99.9% uptime. A peak-load acceptance scenario uses 50 cameras at 5 FPS with telemetry below two seconds; recovery testing simulates disconnected streams. The sizing reference includes 10, 50, and 200 feeds, but hardware recommendations are planning estimates, not measured throughput. Optional secondary models run on demand or asynchronously to protect the primary detection path."
        },
        {
          "id": "6",
          "title": "Risks & phased delivery",
          "body": "Occlusion, poor calibration, GPU memory pressure, and growing metrics tables require elevated camera placement, frame backpressure, workload testing, and time-based partitioning. The roadmap moves from a detector/tracker MVP to alert delivery, optional model enrichment, then security and load-test hardening. Model distribution names, license terms, deployment topology, and calibration availability remain open."
        }
      ],
      "sourceKeys": [
        "camera"
      ],
      "relatedResearch": []
    },
    "household-asset-management": {
      "status": "Proposed system design",
      "dateLabel": "November 2024 · v5.2",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "The proposed mobile application recognizes household objects from camera frames, presents potential existing matches, and registers new inventory records only after the user confirms them. The design supports start, pause, resume, and stop while keeping the accepted inventory consistent. No completed deployment or measured accuracy is asserted in the source."
        },
        {
          "id": "2",
          "title": "Detection & record workflow",
          "body": "A mobile camera adapter extracts timestamped frames and normalizes them for YOLOv8 or another detector. Detections carry bounding boxes, class labels, and confidence scores. A separate ResNet or MobileNet classifier is optional if the detector alone does not resolve the required categories. Visual crops or feature vectors can support candidate matching.\n\nCapture → preprocess → detect/classify → compare existing inventory → review candidate → accept or discard → save approved record → refresh inventory and map."
        },
        {
          "id": "3",
          "title": "Duplicate candidates versus unique IDs",
          "body": "A UUID identifies a database record; it does not prove two images represent different physical objects. Two chairs can share a category without being the same chair. Instance-level comparison therefore needs same-object/different-object test pairs and a validated similarity threshold. Potential duplicates are shown to the user rather than silently saved as new records. Rejected candidates do not create permanent assets."
        },
        {
          "id": "4",
          "title": "Storage, location & privacy",
          "body": "Accepted records contain a UUID, image reference, class label, timestamp, and optional location/accuracy metadata. SQLite and Firebase are alternative storage choices, not simultaneous confirmed implementations. Location requires permission and may be unavailable indoors; a device GPS coordinate is capture context, not proof of an object’s precise location. Sensitive images and location histories need controlled retention, deletion, and access."
        },
        {
          "id": "5",
          "title": "Dataset strategy & evaluation",
          "body": "The initial 50–100-household collection figure is a planning estimate, not proof of sufficient data. Coverage must include device variation, lighting, clutter, occlusion, class diversity, and appearance differences. Household-level train/validation/test separation reduces scene leakage. Evaluation should measure mAP, per-class precision and recall, confusion matrices, mobile latency, model footprint, battery cost, and duplicate false-match rates separately."
        },
        {
          "id": "6",
          "title": "Roadmap & decisions still open",
          "body": "The indicative plan totals 15 weeks but depends on data and integration complexity. Native versus cross-platform development, model runtime, primary storage, feature representation, similarity threshold, location sampling, and acceptance thresholds remain to be selected. Room-level inventories, barcode support, synchronization, and asset history are future extensions rather than current implemented features."
        }
      ],
      "sourceKeys": [
        "household"
      ],
      "relatedResearch": []
    },
    "stroke-comparative-analysis": {
      "status": "Published journal article",
      "dateLabel": "First online: 20 August 2024 · June 2025 issue",
      "sections": [
        {
          "id": "1",
          "title": "Abstract summary",
          "body": "This journal study examines the relationships between health indicators, blood pressure, and stroke risk through statistical analysis and comparative machine learning. It combines a literature-oriented perspective with algorithm comparison across stroke-related datasets to help researchers understand predictive behavior. This is a paraphrase of the accessible publisher abstract, not the full paper."
        },
        {
          "id": "2",
          "title": "Methodology & data",
          "body": "The accessible abstract describes statistical analysis and comparison of machine-learning algorithms on stroke-patient data and multiple datasets. It does not disclose the complete model roster, dataset identities or sizes, preprocessing, train/test splits, cross-validation, or hyperparameters. The publisher states that data are available on reasonable request and lists an accompanying code repository."
        },
        {
          "id": "3",
          "title": "Findings & interpretation",
          "body": "The authors frame the comparison as useful for understanding stroke-prediction algorithms and informing future prevention and diagnostic research. The accessible abstract provides no numerical performance results, so no model ranking, accuracy percentage, or patient-outcome claim is added here."
        },
        {
          "id": "4",
          "title": "Publication record",
          "body": "First published online on 20 August 2024; assigned to Multimedia Tools and Applications, volume 84, pages 24025–24057, in the June 2025 issue. These are different publication milestones. DOI: 10.1007/s11042-024-20057-6."
        },
        {
          "id": "5",
          "title": "Access & limitations",
          "body": "The publisher provides a subscription preview. Full experimental methods, evaluation tables, and author-stated limitations were not accessible. Class imbalance, leakage controls, external validation, and generalizability cannot be assessed from the abstract alone. Nothing in the available material demonstrates a deployed clinical decision system."
        }
      ],
      "sourceKeys": [],
      "relatedResearch": [],
      "venue": "Multimedia Tools and Applications · 84, 24025–24057",
      "authors": [
        "Rahul Bhowmick",
        "Soumya Ranjan Mishra",
        "Sanjeeb Tiwary",
        "Hitesh Mohapatra"
      ]
    },
    "heart-disease-stroke": {
      "status": "Published book chapter",
      "dateLabel": "27 February 2025",
      "sections": [
        {
          "id": "1",
          "title": "Abstract summary",
          "body": "This chapter explores machine learning at the intersection of heart disease and stroke, including lipid-related cardiovascular factors and patient information from an open-source medical dataset. The accessible publisher abstract describes ANN, Neural Collaborative Filtering, and XG Boost approaches. The text here is a summary rather than a reproduction of the restricted chapter."
        },
        {
          "id": "2",
          "title": "Modeling approaches",
          "body": "Artificial Neural Networks model nonlinear feature relationships; Neural Collaborative Filtering is named as another approach in the abstract; eXtreme Gradient Boosting provides a boosted-tree method. The available text does not explain how NCF was adapted to the task or provide enough detail to reconstruct the comparison. No unspecified preprocessing or model parameters are inferred."
        },
        {
          "id": "3",
          "title": "Dataset & findings",
          "body": "The publisher describes an open-source medical dataset but does not identify its sample count, population, targets, splits, or collection dates. The abstract reports interesting findings without numerical results or a defensible winning-model ranking. Background epidemiological figures are not model achievements and are not presented as benchmark results."
        },
        {
          "id": "4",
          "title": "Publication record",
          "body": "Chapter 2, pages 27–58, in Enabling Person-Centric Healthcare Using Ambient Assistive Technology, Volume 2. Studies in Computational Intelligence, volume 1191, Springer, Cham. The publisher date is 27 February 2025, correcting the earlier portfolio year. DOI: 10.1007/978-3-031-82516-3_2."
        },
        {
          "id": "5",
          "title": "Access & interpretation limits",
          "body": "Only the publisher abstract and bibliographic record were accessible; the chapter’s full text was restricted. Its precise connection between heart-disease indicators and validated stroke outcomes cannot be determined from the abstract. This page does not claim clinically validated forecasting, external validation, or deployed patient benefit."
        }
      ],
      "sourceKeys": [],
      "relatedResearch": [],
      "venue": "Springer · Studies in Computational Intelligence 1191 · pp. 27–58",
      "authors": [
        "Sanjeeb Tiwary",
        "Soumya Ranjan Mishra",
        "Rahul Bhowmick",
        "Hitesh Mohapatra",
        "Mahendra Kumar Gourisaria"
      ]
    },
    "algae-growth-paper": {
      "status": "Published conference paper",
      "dateLabel": "28 September 2023 · IC3 conference: 3–5 August 2023",
      "sections": [
        {
          "id": "1",
          "title": "Abstract summary",
          "body": "This study examines machine learning for predicting harmful algal blooms using environmental observations. It compares three model families and identifies environmental features to improve prediction. The accessible abstract describes observations from the Sassafras River in Chesapeake Bay and Lake Okeechobee in Florida."
        },
        {
          "id": "2",
          "title": "Methods & study locations",
          "body": "The named models are Artificial Neural Networks (ANN), Gradient Boosting Decision Trees (GBDT), and Support Vector Machines (SVM). The abstract discusses feature identification/selection and calls the observations real-time data. It does not state record counts, collection periods, sampling frequency, exact feature names, the prediction target, or evaluation splits."
        },
        {
          "id": "3",
          "title": "Findings & environmental relevance",
          "body": "The abstract describes promising accuracy but gives no numerical scores. The authors suggest environmental-feature-based prediction can improve understanding of blooms and support future mitigation research. No unsupported accuracy percentage or model ranking is supplied, and the available evidence does not establish operational forecasting outside the two study locations."
        },
        {
          "id": "4",
          "title": "Conference & publication record",
          "body": "Proceedings of the 2023 Fifteenth International Conference on Contemporary Computing (IC3-2023), ACM, pages 109–114. The conference took place 3–5 August 2023 in Noida, India; the ACM publication-history panel states 28 September 2023. DOI: 10.1145/3607947.3607967."
        },
        {
          "id": "5",
          "title": "Access & limitations",
          "body": "The ACM landing-page abstract was accessible, but the supplied ePDF address returned a reader-loading shell rather than the full paper. Full evaluation tables, experimental details, and author-stated limitations were unavailable. This reading page summarizes only the accessible publication evidence."
        }
      ],
      "sourceKeys": [],
      "relatedResearch": [],
      "venue": "ACM · IC3-2023 · pp. 109–114",
      "authors": [
        "Sanjeeb Tiwary",
        "Subhashree Darshana",
        "Debabrata Mohanty",
        "Adyasha Dash",
        "Potnuru Rupsa",
        "Rabindra K. Barik"
      ]
    },
    "crowd-analysis": {
      "status": "Supplied research report",
      "dateLabel": "Report: 4 June 2024 · dataset reference: 2023",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "The supplied Abnormal High-Density Crowds report explores a surveillance architecture for early crowd-instability indicators. Its cover credits the Advanced Urban Safety Research Group. It references the portfolio’s IEEE DataPort dataset, but the report itself is not established as a peer-reviewed publication or a personally authored benchmark by Sanjeeb Tiwary."
        },
        {
          "id": "2",
          "title": "Data & abnormal phenomena",
          "body": "The report describes multi-angle video, point and bounding-box annotations, and density conditions from 2.5 to 8.2 people/m². It categorizes sudden directional surges, turbulent force waves, and panic-induced dispersion. These are specifications reported in the uploaded analysis, not independently verified repository metadata."
        },
        {
          "id": "3",
          "title": "Spatiotemporal modeling",
          "body": "A scale-aware CNN estimates density; optical flow captures motion; a time-varying graph connects local centroids or keypoints through proximity and motion dependencies. Node features combine coordinates, flow velocities, density, and density change. Graph aggregation propagates neighborhood information over time.\n\nVideo → normalization/flow → density estimation → spatiotemporal graph → anomaly index → alert and telemetry."
        },
        {
          "id": "4",
          "title": "Reported benchmark table",
          "body": "| Model in supplied report | Count MAE | Count MSE | Anomaly AUC | Latency (ms) |\n| --- | --- | --- | --- | --- |\n| Standard frame CNN | 28.4 | 42.1 | 0.74 | 18.2 |\n| Conv-LSTM | 19.1 | 29.5 | 0.83 | 34.5 |\n| Dense-Net optical flow | 15.6 | 24.2 | 0.88 | 41.0 |\n| Proposed ST-GNN | 9.2 | 14.8 | 0.96 | 22.4 |\n\nThese values are transcribed from the supplied report. Training code, dataset splits, hardware, and reproducibility evidence were not independently verified; they are not presented as the portfolio owner’s measured production results."
        },
        {
          "id": "5",
          "title": "Mitigation concepts & future research",
          "body": "The report discusses gate throttling, audio routing cues, and density overlays for responders, and proposes thermal and acoustic sensor fusion as future work. These are concepts in this analysis, not evidence of deployed safety controls. They differ from the separate camera-system baseline, which keeps alerts advisory and excludes autonomous dispatch."
        },
        {
          "id": "6",
          "title": "Source provenance",
          "body": "The report is an uploaded technical analysis referencing IEEE DataPort. Publication venue, personal authorship, and independent benchmark validation are not established. The original text is available below for inspection, separately from the public dataset record."
        }
      ],
      "sourceKeys": [
        "crowd"
      ],
      "relatedResearch": [
        "abnormal-high-density-crowds"
      ],
      "authors": [
        "Advanced Urban Safety Research Group"
      ]
    },
    "queue-analysis": {
      "status": "Supplied research report",
      "dateLabel": "28 August 2023 · date on report",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "The supplied report compares classical queueing theory and data-driven waiting-time estimation. Its cover credits the Advanced Data Analytics and Systems Modeling Group and references the IEEE DataPort Queue Waiting Time Dataset. It is presented as an uploaded analysis, not a verified peer-reviewed publication or a new personally claimed experiment."
        },
        {
          "id": "2",
          "title": "Queueing-theory foundation",
          "body": "For an M/M/1 queue, Poisson arrivals and exponential service give utilization ρ=λ/μ, with stability requiring ρ<1. The expected queue delay is:\n\n$$W_q=\\frac{\\lambda}{\\mu(\\mu-\\lambda)}$$\n\nThe report also discusses multi-server M/M/c queues through Erlang C. It labels a section G/G/c but shows the single-server form of Kingman’s approximation; that equation alone should not be interpreted as a validated multi-server estimator."
        },
        {
          "id": "3",
          "title": "Telemetry & predictive features",
          "body": "The described schema contains entity IDs, arrival/service-start/departure timestamps, queue length at arrival, active servers, priority/service category, and derived waiting seconds. Predictive features include queue length, server count, rolling arrival and service rates, priority, and time of day. The candidate models are Random Forest, XGBoost, and LSTM, compared to analytical baselines."
        },
        {
          "id": "4",
          "title": "Reported heavy-load comparison",
          "body": "| Method | MAE (s) | RMSE (s) | R² | Latency (ms) |\n| --- | --- | --- | --- | --- |\n| Analytical M/M/c | 14.8 | 22.4 | 0.68 | 0.01 |\n| Kingman approximation (report label) | 11.2 | 17.6 | 0.77 | 0.02 |\n| Random Forest | 6.4 | 9.8 | 0.89 | 2.40 |\n| XGBoost | 4.2 | 6.5 | 0.94 | 0.85 |\n| LSTM | 4.8 | 7.1 | 0.93 | 4.10 |\n\nThese are the report’s Trace C values, not independently reproduced measurements. The source does not provide enough implementation and split information here to verify performance."
        },
        {
          "id": "5",
          "title": "Operational recommendations",
          "body": "The report recommends dynamic load balancing, priority scheduling, and capacity scaling before nonlinear delay increases under heavy utilization. It notes bursty arrivals and heterogeneous service rates as reasons real queues differ from steady-state assumptions. Reinforcement-learning-based scaling and cross-environment transfer are future directions, not reported deployed capabilities."
        },
        {
          "id": "6",
          "title": "Provenance & limitations",
          "body": "The upload describes low-, medium-, heavy-load, and variable-server trace summaries, but the repository traces and training code were not independently inspected. Its figures should be treated as source-reported analysis. The IEEE dataset record remains separately linked; report authorship is not attributed to the portfolio owner merely because the file was uploaded."
        }
      ],
      "sourceKeys": [
        "queue"
      ],
      "relatedResearch": [
        "queue-waiting-time"
      ],
      "authors": [
        "Advanced Data Analytics and Systems Modeling Group"
      ]
    },
    "abnormal-high-density-crowds": {
      "status": "Published research dataset",
      "dateLabel": "2023 · IEEE DataPort",
      "sections": [
        {
          "id": "1",
          "title": "Dataset purpose",
          "body": "Abnormal High Density Crowds is an IEEE DataPort dataset in the existing portfolio, supporting research into abnormal behavior in dense crowds. It is a dataset contribution rather than a journal or conference paper. The résumé-backed portfolio credits dataset creation and publication; the separate uploaded analysis is supplementary documentation."
        },
        {
          "id": "2",
          "title": "Research questions",
          "body": "The linked analysis explores density estimation, motion changes, occlusion, and localized crowd instability. It proposes optical flow and spatiotemporal graph modeling as candidate approaches. Those proposed methods and benchmark figures belong to the supplied report, not verified attributes of the dataset publication itself."
        },
        {
          "id": "3",
          "title": "Using and citing the data",
          "body": "Use the linked IEEE DataPort repository for actual files, access conditions, citation metadata, and any license requirements. Dataset version, exact file count, participant provenance, and annotation completeness were not independently verified in this update. No new download size or license is inferred."
        },
        {
          "id": "4",
          "title": "Companion analysis",
          "body": "The supplied technical analysis is summarized on its own reading page, including its reported schema, model comparison, mitigation concepts, and provenance caveats. Its complete extracted text and PDF are also included as supporting sources here."
        }
      ],
      "sourceKeys": [
        "crowd"
      ],
      "relatedResearch": [
        "crowd-analysis"
      ]
    },
    "queue-waiting-time": {
      "status": "Published research dataset",
      "dateLabel": "2023 · IEEE DataPort",
      "sections": [
        {
          "id": "1",
          "title": "Dataset purpose",
          "body": "Queue Waiting Time Dataset is the second IEEE DataPort dataset in the portfolio. It supports research into queue behavior and wait-time estimation. It is distinct from the uploaded empirical/theoretical analysis, which references the dataset but is not established as its official peer-reviewed publication."
        },
        {
          "id": "2",
          "title": "Analysis context",
          "body": "The supplied report describes timestamped telemetry, queue lengths, server counts, priorities, and waiting-time regression using Random Forest, XGBoost, and LSTM. It compares these with stochastic queueing models. These detailed features and numerical benchmarks are attributed to that report rather than independently verified repository documentation."
        },
        {
          "id": "3",
          "title": "Access & citation",
          "body": "The IEEE DataPort repository is the source for data files, access requirements, citation information, and applicable use conditions. Sample counts, collection provenance, versions, and licensing were not independently verified here. Researchers should validate these before using any trace as a benchmark."
        },
        {
          "id": "4",
          "title": "Companion report",
          "body": "A separate reading page covers the report’s theoretical formulations, described trace structure, heavy-load table, operational recommendations, and limitations. The supporting report and its extracted text remain available alongside the repository link."
        }
      ],
      "sourceKeys": [
        "queue"
      ],
      "relatedResearch": [
        "queue-analysis"
      ]
    },
    "brain-stroke-prediction": {
      "status": "Published research",
      "dateLabel": "Journal: 2024 online · chapter: 2025",
      "sections": [
        {
          "id": "1",
          "title": "Research overview",
          "body": "The stroke-prediction work includes two separate publications: a comparative journal analysis and a chapter connecting cardiovascular indicators with ANN, NCF, and XG Boost. Both have individual reading pages with verified authors, publication records, accessible abstract summaries, and explicit access limitations."
        },
        {
          "id": "2",
          "title": "Contribution & evidence",
          "body": "The existing résumé-backed portfolio describes comparative analysis and evaluation of machine-learning techniques for stroke prediction. The publisher pages verify Sanjeeb Tiwary as a coauthor. Full experimental tables were not accessible, so performance percentages and clinical deployment claims are not invented."
        },
        {
          "id": "3",
          "title": "Related publications",
          "body": "The journal appeared online in August 2024 and in a June 2025 issue. The Springer chapter was published in February 2025. These are distinct works, with distinct author lists and methods; use the publication links below to explore each one."
        }
      ],
      "sourceKeys": [],
      "relatedResearch": [
        "stroke-comparative-analysis",
        "heart-disease-stroke"
      ]
    },
    "algae-growth": {
      "status": "Published conference research",
      "dateLabel": "2023",
      "sections": [
        {
          "id": "1",
          "title": "Abstract summary",
          "body": "This study examines machine learning for predicting harmful algal blooms using environmental observations. It compares three model families and identifies environmental features to improve prediction. The accessible abstract describes observations from the Sassafras River in Chesapeake Bay and Lake Okeechobee in Florida."
        },
        {
          "id": "2",
          "title": "Methods & study locations",
          "body": "The named models are Artificial Neural Networks (ANN), Gradient Boosting Decision Trees (GBDT), and Support Vector Machines (SVM). The abstract discusses feature identification/selection and calls the observations real-time data. It does not state record counts, collection periods, sampling frequency, exact feature names, the prediction target, or evaluation splits."
        },
        {
          "id": "3",
          "title": "Findings & environmental relevance",
          "body": "The abstract describes promising accuracy but gives no numerical scores. The authors suggest environmental-feature-based prediction can improve understanding of blooms and support future mitigation research. No unsupported accuracy percentage or model ranking is supplied, and the available evidence does not establish operational forecasting outside the two study locations."
        },
        {
          "id": "4",
          "title": "Conference & publication record",
          "body": "Proceedings of the 2023 Fifteenth International Conference on Contemporary Computing (IC3-2023), ACM, pages 109–114. The conference took place 3–5 August 2023 in Noida, India; the ACM publication-history panel states 28 September 2023. DOI: 10.1145/3607947.3607967."
        },
        {
          "id": "5",
          "title": "Access & limitations",
          "body": "The ACM landing-page abstract was accessible, but the supplied ePDF address returned a reader-loading shell rather than the full paper. Full evaluation tables, experimental details, and author-stated limitations were unavailable. This reading page summarizes only the accessible publication evidence."
        }
      ],
      "sourceKeys": [],
      "relatedResearch": [
        "algae-growth-paper"
      ]
    },
    "crowd-datasets": {
      "status": "Published research datasets",
      "dateLabel": "2023 · IEEE DataPort",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "Two public datasets support crowd-safety and queue-analytics research: Abnormal High Density Crowds and Queue Waiting Time Dataset. Each now has an individual reading page and repository link."
        },
        {
          "id": "2",
          "title": "Dataset contribution versus analysis",
          "body": "The existing profile credits creation and publication of the two datasets. The newly supplied reports explore models, telemetry, and architectures referencing them. Those reports carry group-author labels, and their benchmarks are not treated as independently verified personal achievements."
        },
        {
          "id": "3",
          "title": "Explore the records",
          "body": "Follow the individual dataset pages for purpose, evidence boundaries, source access, and the separate companion-analysis pages. Original report transcripts are provided for inspection."
        }
      ],
      "sourceKeys": [
        "crowd",
        "queue"
      ],
      "relatedResearch": [
        "abnormal-high-density-crowds",
        "queue-waiting-time"
      ]
    },
    "law-llm": {
      "status": "Portfolio project",
      "dateLabel": "From the 2026 résumé",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "LAW LLM is a legal-document retrieval and question-answering application described in the résumé-backed profile. It addresses long, unstructured documents by retrieving relevant passages before generating context-grounded answers."
        },
        {
          "id": "2",
          "title": "Ingestion & retrieval",
          "body": "The documented contribution covers ingestion and text processing, embedding generation, and Qdrant vector search. PostgreSQL and FastAPI support data and application workflows. The retrieval step supplies relevant source context to language-model answering rather than relying on the model’s memory alone."
        },
        {
          "id": "3",
          "title": "Contribution & scope",
          "body": "The profile establishes work on ingestion, semantic retrieval, and supporting services. It does not provide benchmark datasets, quantitative accuracy, model versions, or detailed deployment records. These are therefore not invented."
        },
        {
          "id": "4",
          "title": "Related but distinct design",
          "body": "The supplied law-enforcement document-generation design is a separate entry. It describes FIR extraction, officer review, templating, and signing; it should not be conflated with this résumé-described retrieval application."
        }
      ],
      "sourceKeys": [],
      "relatedResearch": []
    },
    "geospatial-segmentation": {
      "status": "Portfolio project",
      "dateLabel": "From the 2026 résumé",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "Geospatial asset detection and segmentation applies computer vision to infrastructure imagery. Detection locates candidate assets, while segmentation delineates image regions associated with assets. The résumé-backed profile records contribution to these workflows."
        },
        {
          "id": "2",
          "title": "Approach & contribution",
          "body": "The documented work includes asset detection, segmentation, image processing, and model evaluation on geospatial imagery. The goal is to reduce dependence on manual inspection across large image sets. No undocumented dataset size, model architecture, or quantitative accuracy is asserted."
        },
        {
          "id": "3",
          "title": "Evaluation boundaries",
          "body": "The available profile describes model evaluation but does not supply a reproducible experimental protocol, pixel-level metrics, or production throughput figures. The separate highway draft expands infrastructure analytics through calibrated location and repeat-survey reconciliation; it is not evidence of those results for this entry."
        }
      ],
      "sourceKeys": [],
      "relatedResearch": []
    },
    "varanasi-smart-city": {
      "status": "Portfolio project",
      "dateLabel": "From the 2026 résumé",
      "sections": [
        {
          "id": "1",
          "title": "Overview",
          "body": "This résumé-described contribution applies AI and geospatial analytics to urban data analysis and anomaly detection for the Varanasi Smart City project. The focus is timely analysis that surfaces operational anomalies."
        },
        {
          "id": "2",
          "title": "Contribution",
          "body": "The profile describes participation in the AI/geospatial application, with Python, geospatial analytics, and anomaly detection. It does not establish ownership of all city systems or provide detailed sensor topology or deployment coverage."
        },
        {
          "id": "3",
          "title": "Reported outcomes & limits",
          "body": "The résumé reports a 25% latency reduction and a 20% improvement in anomaly-detection accuracy. These are résumé-reported project results. Baselines, measurement windows, and evaluation datasets were not included in the supplied materials, so no additional performance or causal claim is added."
        }
      ],
      "sourceKeys": [],
      "relatedResearch": []
    }
  }
});
})(window);
