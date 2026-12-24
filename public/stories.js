/* Editable portfolio profile, 6-stage CV pipeline, executive brief, 8-frame gallery, and spreads. */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Sumit Yadav',
    firstName: 'SUMIT',
    lastName: 'YADAV',
    location: 'Gurugram, IN',
    timeZone: 'Asia/Kolkata',
    jobTitle: 'Computer Vision, AI/ML & Full-Stack Systems Engineer',
    knowsAbout: [
      'Computer Vision',
      'PatchCore Anomaly Detection',
      'PyTorch',
      'FastAPI',
      'React',
      'TypeScript',
      'Industrial Automation'
    ],
    githubUsername: 'sumityadav329',
    contactEmail: 'sumityadav329@gmail.com',
    linkedinUrl: 'https://linkedin.com/in/sumityadav329',
    resumeUrl: 'sumit-yadav-resume.pdf',
    phone: '+91 9807036956'
  },

  pipelineStages: [
    {
      num: '01',
      short: 'Optics',
      title: 'Camera & Lighting',
      tagline: 'Stable image first',
      latency: '2.0 ms',
      stack: 'GenICam · Cognex · Strobe LED',
      detail: 'Controlled collimated backlighting and fixed exposure lock part contrast before a single pixel hits Python. Good optics cut false rejects far more reliably than a bigger neural network.'
    },
    {
      num: '02',
      short: 'Dataset',
      title: 'Dataset Preparation',
      tagline: 'Good samples only',
      latency: 'Offline',
      stack: 'OpenCV · ROI Crop · Augmentation',
      detail: 'Normal-only golden samples captured across shift lighting drift and tool wear. Automated ROI alignment strips turntable jitter so PatchCore learns true surface texture, not background noise.'
    },
    {
      num: '03',
      short: 'Model',
      title: 'Anomaly Model',
      tagline: 'The model is 1 step of 6',
      latency: '8.5 ms',
      stack: 'PatchCore · PyTorch · Anomalib',
      detail: 'Memory-bank patch embeddings flag unseen micro-scratches, pits, and rim chips without needing thousands of labeled failure parts—producing both a part score and a pixel-level defect heatmap.'
    },
    {
      num: '04',
      short: 'ONNX',
      title: 'Export & Serve',
      tagline: 'Deterministic edge latency',
      latency: '1.8 ms',
      stack: 'ONNX Runtime · FastAPI · Docker',
      detail: 'Models export cleanly to ONNX Runtime with warm GPU/CPU sessions isolated from HTTP traffic, streaming telemetry frames and decisions over WebSockets without blocking frame capture.'
    },
    {
      num: '05',
      short: 'UI',
      title: 'Operator Review UI',
      tagline: 'Decide in seconds',
      latency: '60 fps',
      stack: 'React · TypeScript · PySide6',
      detail: 'High-contrast multi-camera Pass/Fail screens let line operators inspect defect heatmaps, batch yields, and part history instantly—linked directly into Nordic E-QMS audit records.'
    },
    {
      num: '06',
      short: 'PLC',
      title: 'Thresholds & PLC Feedback',
      tagline: 'Tuned with quality team',
      latency: '< 1.0 ms',
      stack: 'PLC I/O · Modbus/TCP · E-QMS',
      detail: 'Live threshold tuning with QA engineers fires deterministic PLC air-jet reject pulses and logs borderline parts back into Model Trainer for continuous shift-to-shift calibration.'
    }
  ],

  brief: {
    summary: 'Computer Vision, AI/ML & Full-Stack Systems Engineer building production industrial inspection platforms (PatchCore, ONNX, GenICam/PLC) and enterprise operations software (ERP, MES, E-QMS, accounting sync) at Nordic Design House.',
    availability: 'Open to AI/ML, Computer Vision & Full-Stack Systems roles',
    projects: [
      {
        name: 'Nordic Vision Suite (NOVM, Monolithic & Model Trainer)',
        role: 'Lead Developer',
        topic: 'vision',
        tags: ['PatchCore', 'PyTorch', 'Anomalib', 'ONNX Runtime', 'GenICam', 'PLC'],
        summary: 'End-to-end industrial visual inspection and model-training platform for surface-defect detection, dimensional checks, and deterministic camera/PLC line triggers.'
      },
      {
        name: 'Nordic ERP, MES & E-QMS',
        role: 'Full-Stack Engineer',
        topic: 'work',
        tags: ['React', 'Vue.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis'],
        summary: 'Production operations, manufacturing execution, and electronic quality management suite handling IATF audits, approvals, documents, and live floor tracking.'
      },
      {
        name: 'BUSY-Nordic ONE',
        role: 'Systems Integration',
        topic: 'work',
        tags: ['FastAPI', 'NestJS', 'SQLAlchemy', 'WebSockets', 'Accounting Sync'],
        summary: 'Bidirectional operations-to-accounting synchronization connecting dispatch, invoicing, purchases, payments, and automated ledger reconciliation.'
      },
      {
        name: 'Nordic OS',
        role: 'Architect (In Progress)',
        topic: 'work',
        tags: ['TypeScript', 'FastAPI', 'MinIO', 'Docker', 'GitHub Actions'],
        summary: 'Unified internal company operating platform linking industrial automation, engineering, quality, and finance workflows under one auditable data layer.'
      },
      {
        name: 'AI Chatbot & Recommender Engine',
        role: 'ML Engineer',
        topic: 'github',
        tags: ['Python', 'NLP / LLMs', 'Collaborative Filtering', 'Docker', 'Streamlit'],
        summary: 'GPT/NLP conversational assistant and containerized collaborative-filtering recommendation web app shipped with Python, Docker, and Streamlit.'
      }
    ],
    timeline: [
      { period: 'Apr 2025 – Present', phase: 'Industrial AI & Full-Stack', org: 'Nordic Design House · Gurugram', detail: 'Web Developer & AI/ML Developer — Led Nordic Vision, Model Trainer, ERP/MES/E-QMS, BUSY-Nordic ONE, and Nordic OS.' },
      { period: 'May – Jul 2024', phase: 'Data Science', org: 'iNeuron.ai · Remote', detail: 'Data Science Intern — Built & deployed collaborative-filtering recommender app with Python, Docker, Streamlit, and Render.' },
      { period: '2023', phase: 'Specialization', org: 'Physics Wallah', detail: 'Data Science Masters certification across ML, Deep Learning, Computer Vision, NLP, and MLOps.' },
      { period: '2017 – 2023', phase: 'Operations & GIS Foundation', org: 'Servo Home · Cyient Ltd. · Annakut Biscuit', detail: 'GeM E-commerce Head & Business Analyst, Jr. GIS Engineer (Autonomous Driving analytics), and Warehouse Supervisor (+15% org efficiency).' },
      { period: '2016', phase: 'Degree', org: 'Dr. A.P.J. Abdul Kalam Technical University', detail: 'B.Tech Engineering degree.' }
    ]
  },

  gallery: [
    {
      src: 'assets/erp-whiteboard.jpg',
      title: 'Nordic ERP & E-QMS Engineering',
      caption: 'Shipping React/TypeScript operations modules (OperationsForm.tsx) in front of the live E-QMS IATF Audit, ERP reporting, and JWT token whiteboard.',
      alt: 'Sumit coding Nordic ERP and E-QMS on dual monitors in front of the engineering whiteboard',
      pos: '62% 45%'
    },
    {
      src: 'assets/vision-lab.jpg',
      title: 'Late-Night Vision Lab',
      caption: 'Debugging Nordic Vision inspection pipelines late at night at Nordic Design House while teammates calibrate optical inspection rigs beside the desk.',
      alt: 'Sumit coding vision software late at night at Nordic Design House with teammates tuning optical rigs',
      pos: '46% 32%'
    },
    {
      src: 'assets/defect-monitor.jpg',
      title: 'Live Defect Detection Monitor',
      caption: 'Testing multi-camera Pass/Fail defect classification live on the Nordic Vision interface during an evening inspection run.',
      alt: 'Sumit reviewing multi-camera Pass/Fail defect results on the Nordic Vision monitor',
      pos: '44% 45%'
    },
    {
      src: 'assets/rotary-rig.jpg',
      title: 'Rotary Optical Inspection Rig',
      caption: 'Aligning the industrial Cognex camera, backlit glass rotary index table, and lighting optics for high-speed surface-defect and dimensional checks.',
      alt: 'Close-up of industrial optical vision rig with rotary glass table, LED backlight and camera',
      pos: '44% 55%'
    },
    {
      src: 'assets/bowl-feeder.jpg',
      title: 'Feeder & Line Integration',
      caption: 'Validating part orientation from the stainless hopper and vibratory bowl feeder into the automated camera/PLC inspection zone.',
      alt: 'Sumit standing beside a stainless hopper and vibratory bowl feeder on the shop floor',
      pos: '48% 36%'
    },
    {
      src: 'assets/architecture-review.jpg',
      title: 'Architecture & Product Strategy',
      caption: 'Scoping system workflows, inspection milestones, and enterprise operations requirements over coffee and notebook sketches.',
      alt: 'Architecture and product review meeting over coffee with laptop and notebook',
      pos: '42% 38%'
    },
    {
      src: 'assets/sumit-headshot.jpg',
      title: 'Sumit Yadav',
      caption: 'Computer Vision, AI/ML & Full-Stack Systems Engineer based in Sector 48, Gurugram, India.',
      alt: 'Portrait of Sumit Yadav smiling in glasses',
      pos: '50% 22%'
    },
    {
      src: 'assets/cv-pipeline.png',
      title: 'From Demo to Production (6-Step CV Pipeline)',
      caption: 'Industrial factory inspection architecture: Camera & lighting, good-sample dataset prep, PatchCore anomaly model, ONNX/FastAPI serving, operator UI, and QA threshold feedback.',
      alt: 'Architecture diagram showing six stages of computer vision for factory inspection',
      pos: '50% 50%'
    }
  ],

  stories: {
    intro: {
      article: [
        'I engineer industrial Computer Vision, AI/ML pipelines, and full-stack enterprise systems that run cleanly from the factory floor to the finance desk.',
        'Based in Sector 48, Gurugram, I build end-to-end software at Nordic Design House—spanning visual defect detection, model-training tools, ERP, MES, E-QMS, and live accounting synchronization.',
        'Try pressing X on your keyboard to turn on the Live Machine-Vision HUD across this poster, press B for a scannable 30-Second Recruiter Brief, or open Nordic Vision to run real-time edge & anomaly detection on your own photo or camera.',
        'You can also press T anytime to switch between this Swiss Poster palette and Industrial Lab Dark mode.'
      ],
      blocks: [
        { type: 'title', text: 'Hi, I’m Sumit.' },
        { type: 'photo', src: 'assets/sumit-headshot.jpg', alt: 'Sumit Yadav', pos: '50% 22%' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: '6-step pipeline', to: 'pipeline' },
        { type: 'topic', label: 'Selected work', to: 'work' },
        { type: 'external', label: 'Resume PDF', href: 'sumit-yadav-resume.pdf' },
        { type: 'topic', label: 'Say hello', to: 'hello' },
        { type: 'fact', text: 'Gurugram, IN' },
        { type: 'photo', src: 'assets/erp-whiteboard.jpg', alt: 'Sumit coding Nordic ERP and E-QMS', pos: '62% 45%' }
      ]
    },

    about: {
      article: [
        'Before writing anomaly-detection models and ERP backends, I spent years inside real operations—on warehouse floors, autonomous-driving GIS maps, and e-commerce supply chains.',
        'Starting as a Warehouse Supervisor at Annakut Biscuit taught me how physical inventory actually moves, where I improved organization efficiency by 15%. Moving to Cyient Ltd. as a Jr. GIS Engineer introduced me to geospatial analytics for Autonomous Driving Solutions.',
        'Later, leading e-commerce and Government e-Marketplace (GeM) operations at Servo Home Electricals showed me the everyday friction between sales, dispatch, quality checks, and accounting.',
        'After completing my Data Science Masters and an internship at iNeuron.ai, I combined operational intuition with Computer Vision and full-stack engineering—leading industrial AI and enterprise platforms at Nordic Design House.'
      ],
      blocks: [
        { type: 'title', text: 'Floor to stack' },
        { type: 'photo', src: 'assets/sumit-headshot.jpg', alt: 'Sumit Yadav portrait', pos: '50% 22%' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'topic', label: 'Ops → AI/CV', to: 'years' },
        { type: 'external', label: 'Resume PDF', href: 'sumit-yadav-resume.pdf' },
        { type: 'photo', src: 'assets/architecture-review.jpg', alt: 'Architecture review over coffee', pos: '42% 38%' },
        { type: 'fact', text: 'B.Tech 2016' },
        { type: 'topic', label: 'Credentials', to: 'off' },
        { type: 'fact', text: 'Gurugram, IN' }
      ]
    },

    craft: {
      article: [
        'Industrial software cannot afford flaky state—when a camera misses a frame or an ERP report drifts out of sync, the whole floor feels it.',
        'For visual inspection systems like Nordic Vision, I design the complete 6-step loop: optics & lighting stability, good-sample dataset preparation, PatchCore and Anomalib training, ONNX Runtime serving, operator review UIs, and deterministic GenICam/PLC triggers.',
        'On the enterprise side—Nordic ERP, MES, E-QMS, and BUSY-Nordic ONE—I pair typed TypeScript frontends in React and Vue.js with FastAPI and NestJS services backed by PostgreSQL, Redis, and MinIO.',
        'Every module is built to be auditable, containerized with Docker, and automated through GitHub Actions CI/CD so engineering, quality, and finance teams operate from one source of truth.'
      ],
      blocks: [
        { type: 'title', text: 'Systems craft' },
        { type: 'photo', src: 'assets/erp-whiteboard.jpg', alt: 'Coding ERP and E-QMS in front of the whiteboard', pos: '62% 45%' },
        { type: 'topic', label: '6-step pipeline', to: 'pipeline' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: 'Eng notes', to: 'notes' },
        { type: 'topic', label: 'My stack', to: 'stack' },
        { type: 'fact', text: 'GenICam + PLC' },
        { type: 'photo', src: 'assets/cv-pipeline.png', alt: 'From demo to production 6-step CV architecture diagram', pos: '50% 50%', galleryIndex: 7 },
        { type: 'fact', text: 'ONNX Runtime' }
      ]
    },

    vision: {
      article: [
        'Welcome to the real-time Nordic Vision workbench—an interactive client-side Computer Vision engine running directly in your browser with zero external uploads.',
        'In Part mode, tap anywhere on the machined metal ring to inject a surface scratch or rim defect, or press Next Part. Switch to Photo to drop any image from your device, or tap Cam to run live Sobel edge contours and patch-variance anomaly heatmaps on your own webcam feed.',
        'Toggle between RGB, PatchCore Heatmap, and Sobel Edges, then dial the Anomaly Threshold stepper to watch detected bounding boxes flip between PASS and REJECT in real time.',
        'In production at Nordic Design House, this pipeline runs on PyTorch, Anomalib, and ONNX Runtime wired straight to GenICam cameras and PLCs. Open 6-Step Pipeline to inspect the full factory architecture.'
      ],
      blocks: [
        { type: 'title', text: 'Nordic Vision' },
        { type: 'control', kind: 'cvCanvas' },
        { type: 'control', kind: 'cvTelemetry' },
        { type: 'control', kind: 'cvSources' },
        { type: 'control', kind: 'cvModes' },
        { type: 'stepper', kind: 'cvThresh' },
        { type: 'topic', label: '6-step pipeline', to: 'pipeline' },
        { type: 'photo', src: 'assets/rotary-rig.jpg', alt: 'Rotary optical inspection rig', pos: '44% 55%' },
        { type: 'topic', label: 'PLC Trigger', to: 'tape' }
      ]
    },

    pipeline: {
      article: [
        'Computer vision for factory inspection: the neural network model is only one step of six.',
        'Most ML demos stop at step 3 (a notebook ROC curve). On a real production floor, 80% of inspection reliability comes from optics & backlit contrast (step 1), clean normal-only dataset capture (step 2), deterministic ONNX/FastAPI serving (step 4), sub-second operator review UIs (step 5), and closed-loop QA threshold calibration with the PLC (step 6).',
        'Tap any stage 01 through 06 beside this sheet to inspect its latency budget, failure mode, and exact production stack—or tap the architecture diagram to zoom in full-screen.'
      ],
      blocks: [
        { type: 'title', text: 'CV Pipeline' },
        { type: 'control', kind: 'pipelineViz' },
        { type: 'control', kind: 'pipelineSteps' },
        { type: 'control', kind: 'pipelineMeta' },
        { type: 'photo', src: 'assets/cv-pipeline.png', alt: 'From demo to production: 6-step factory inspection pipeline diagram', pos: '50% 50%', galleryIndex: 7 },
        { type: 'photo', src: 'assets/rotary-rig.jpg', alt: 'Cognex camera and backlit glass rotary optical inspection rig', pos: '44% 55%', galleryIndex: 3 },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: 'PLC Trigger', to: 'tape' },
        { type: 'code', text: 'model = 1 / 6' }
      ]
    },

    tape: {
      article: [
        'High-speed visual inspection lines depend on deterministic timing between rotary glass tables, strobe lighting, industrial cameras, and PLC reject signals.',
        'This interactive eight-step pulse sequencer models an inspection cycle directly in your browser. Pure Web Audio sine triggers fire with hardware-clock precision and zero external audio fetches.',
        'Toggle individual steps to simulate part presence on the rotary index table, press Play to hear the trigger pulse, and step the cycle rate up or down to watch the active inspection slot advance in real time.',
        'Separating the audio hardware clock from UI repaints mirrors how production inspection services decouple real-time PLC I/O and frame capture from browser dashboards.'
      ],
      blocks: [
        { type: 'title', text: 'PLC Trigger' },
        { type: 'control', kind: 'buttons' },
        { type: 'control', kind: 'play' },
        { type: 'stepper', kind: 'tempo' },
        { type: 'photo', src: 'assets/rotary-rig.jpg', alt: 'Rotary optical inspection machine', pos: '44% 55%' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: '6-step pipeline', to: 'pipeline' },
        { type: 'topic', label: 'Timing note', to: 'notes' },
        { type: 'wave', f: 5 }
      ]
    },

    wave: {
      article: [
        'Surface-defect and dimensional inspection pipelines turn raw industrial camera frames into compact anomaly score profiles that operators can read at a glance.',
        'This 52-bar interactive signal study visualizes how high-frequency surface texture interacts with a slower geometric envelope across a scanned part.',
        'Adjust the cycle count to compress or widen the ripple density—demonstrating why peak-preserving aggregation matters when inspecting narrow scratches or micro-defects along a fast production strip.',
        'In Nordic Vision, PatchCore embeddings and OpenCV measurement passes feed live dashboards over WebSockets so quality engineers can inspect thresholds without halting the line.'
      ],
      blocks: [
        { type: 'title', text: 'Defect Signal' },
        { type: 'control', kind: 'signal' },
        { type: 'stepper', kind: 'cycles' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: '6-step pipeline', to: 'pipeline' },
        { type: 'topic', label: 'PLC Trigger', to: 'tape' },
        { type: 'code', text: 'sin(x × cycles)' },
        { type: 'fact', text: '52 channels' },
        { type: 'fact', text: 'PatchCore' }
      ]
    },

    work: {
      article: [
        'Five production platforms and AI systems architected across industrial vision, manufacturing operations, accounting sync, and machine learning.',
        'Nordic Vision Suite · NOVM, Monolithic & Model Trainer|Led development of industrial visual inspection platforms and model-training tools covering dataset preparation, PatchCore anomaly detection, surface-defect and dimensional inspection, and GenICam camera/PLC workflows.',
        'Nordic ERP, MES & E-QMS|Built end-to-end enterprise operations, manufacturing execution, and electronic quality management systems handling production tracking, quality tasks, IATF approvals, documents, and audit status.',
        'BUSY-Nordic ONE|Engineered bidirectional accounting and operations integration synchronizing dispatch, invoicing, purchases, payments, and automated reconciliation.',
        'Nordic OS|Architecting a unified internal company operations platform connecting industrial automation, engineering, finance, and quality workflows in one cohesive system.',
        'AI Chatbot & Recommender Engine|Built an NLP/GPT conversational assistant and a collaborative-filtering recommendation engine deployed with Python, Docker, Streamlit, and Render.'
      ],
      blocks: [
        { type: 'title', text: 'Selected work' },
        { type: 'photo', src: 'assets/erp-whiteboard.jpg', alt: 'Building Nordic ERP and E-QMS', pos: '62% 45%' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: '6-step pipeline', to: 'pipeline' },
        { type: 'photo', src: 'assets/rotary-rig.jpg', alt: 'Rotary optical vision rig with Cognex camera', pos: '44% 55%' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'external', label: 'Resume PDF', href: 'sumit-yadav-resume.pdf' },
        { type: 'fact', text: '05 platforms' },
        { type: 'topic', label: 'Contact', to: 'hello' }
      ]
    },

    stack: {
      article: [
        'Full-stack depth across Computer Vision, ML inference, web backends, cloud DevOps, and industrial hardware protocols.',
        'Languages & CV / AI/ML|Python, TypeScript, JavaScript, SQL, and C/C++. Core vision and AI stack includes PatchCore Anomaly Detection, PyTorch, Anomalib, ONNX Runtime, OpenCV, Deep Learning, NLP, GenAI, LLMs, and MLOps.',
        'Backend & Web|FastAPI, React, Vue.js, NestJS, Node.js, Streamlit, PySide6, SQLAlchemy, and Alembic—building both browser-based enterprise suites and desktop inspection interfaces.',
        'Databases, DevOps & Hardware|PostgreSQL, Redis, SQLite, MinIO, Docker, Azure, AWS, Git, and GitHub Actions CI/CD, integrated with GenICam Industrial Cameras, PLCs, WebSockets, REST APIs, and JWT authentication.'
      ],
      blocks: [
        { type: 'title', text: 'Tech stack' },
        { type: 'meter', value: 40, label: 'Python & AI' },
        { type: 'meter', value: 25, label: 'TS / React / Vue' },
        { type: 'meter', value: 20, label: 'CV / PyTorch' },
        { type: 'meter', value: 15, label: 'SQL & DevOps' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: '6-step pipeline', to: 'pipeline' },
        { type: 'fact', text: 'GenICam · PLC' },
        { type: 'photo', src: 'assets/erp-whiteboard.jpg', alt: 'Full-stack TypeScript and E-QMS build', pos: '62% 45%' }
      ]
    },

    notes: {
      article: [
        'Camera & PLC trigger timing',
        'On an automated inspection line, camera capture cannot wait for a sluggish UI thread or an unpredictable network hop.',
        'When a PLC signals part arrival, the vision worker queues frame acquisition via GenICam and runs ONNX Runtime inference on an isolated pipeline while pushing lightweight telemetry to operators over WebSockets.',
        'The PLC Trigger demo in this portfolio mirrors that architecture in miniature: a 25-millisecond scheduler looks 110 milliseconds ahead on the hardware clock so pulses stay rock-steady even when the visual layer repaints.',
        'Separating real-time control clocks from presentation state keeps both factory hardware and operator dashboards responsive.'
      ],
      blocks: [
        { type: 'title', text: 'Trigger timing' },
        { type: 'photo', src: 'assets/rotary-rig.jpg', alt: 'Rotary vision inspection hardware', pos: '44% 55%' },
        { type: 'fact', text: 'WebSockets' },
        { type: 'topic', label: 'Try PLC trigger', to: 'tape' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: 'Next note', to: 'spring' },
        { type: 'fact', text: 'GenICam' },
        { type: 'fact', text: '01 / 02' },
        { type: 'topic', label: '6-step pipeline', to: 'pipeline' }
      ]
    },

    spring: {
      article: [
        'PatchCore & ONNX on the line',
        'Training an accurate anomaly detector in PyTorch is only half the job—deploying it on factory hardware requires predictable latency and crisp mechanical settling.',
        'With PatchCore and Anomalib, normal-only training sets let Nordic Vision catch subtle surface defects without waiting for thousands of labeled failure samples. Exporting to ONNX Runtime shrinks inference overhead for real-time edge stations.',
        'Every stage around the model matters equally: collimated lighting prevents false shadows, ROI alignment locks part coordinates, and live threshold feedback lets quality engineers tune reject margins without halting production.',
        'Explore both the live Nordic Vision Workbench (with real-time photo & webcam processing) and the 6-Step CV Pipeline spread to inspect every layer.'
      ],
      blocks: [
        { type: 'title', text: 'Edge inference' },
        { type: 'photo', src: 'assets/cv-pipeline.png', alt: 'From demo to production 6-step CV pipeline', pos: '50% 50%', galleryIndex: 7 },
        { type: 'fact', text: 'ONNX Runtime' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: '6-step pipeline', to: 'pipeline' },
        { type: 'topic', label: 'First note', to: 'notes' },
        { type: 'fact', text: '02 / 02' },
        { type: 'code', text: 'model = 1 / 6' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' }
      ]
    },

    github: {
      article: [
        'Open-source code, industrial AI tooling, and full-stack engineering repositories by Sumit Yadav.',
        'github.com/sumityadav329|Explore public repositories spanning Python, Computer Vision, ML pipelines, and web applications.',
        'linkedin.com/in/sumityadav329|Connect on LinkedIn for engineering leadership, industrial AI systems, and enterprise platform discussions.',
        'Core Open Source|Daily production work relies heavily on PyTorch, Anomalib, OpenCV, ONNX Runtime, FastAPI, React, Vue.js, NestJS, and Docker.'
      ],
      blocks: [
        { type: 'title', text: 'GitHub' },
        { type: 'external', label: 'github/sumityadav329', href: 'https://github.com/sumityadav329' },
        { type: 'wave', f: 5 },
        { type: 'external', label: 'LinkedIn', href: 'https://linkedin.com/in/sumityadav329' },
        { type: 'external', label: 'Resume PDF', href: 'sumit-yadav-resume.pdf' },
        { type: 'topic', label: 'My stack', to: 'stack' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'fact', text: 'Python · TS' },
        { type: 'photo', src: 'assets/sumit-headshot.jpg', alt: 'Sumit Yadav', pos: '50% 22%' }
      ],
      configured: {
        article: [
          'Recent public repositories from github.com/sumityadav329.',
          'Each link opens the repository directly on GitHub. Much of my recent industrial vision and ERP/MES work at Nordic Design House lives in private enterprise repositories—see Selected Work, Vision Demo, 6-Step Pipeline, and Lab Gallery for live highlights.',
          'You can also connect on LinkedIn or download my complete resume PDF directly from the tiles beside this sheet.'
        ],
        blocks: [
          { type: 'title', text: 'GitHub' },
          { type: 'repos' },
          { type: 'external', label: 'LinkedIn', href: 'https://linkedin.com/in/sumityadav329' },
          { type: 'topic', label: '6-step pipeline', to: 'pipeline' },
          { type: 'topic', label: 'Vision demo', to: 'vision' },
          { type: 'external', label: 'Resume PDF', href: 'sumit-yadav-resume.pdf' },
          { type: 'topic', label: 'Contact', to: 'hello' },
          { type: 'fact', text: '@sumityadav329' },
          { type: 'photo', src: 'assets/sumit-headshot.jpg', alt: 'Sumit Yadav', pos: '50% 22%' }
        ]
      }
    },

    years: {
      article: [
        'From physical warehouse operations and autonomous-driving GIS to leading industrial Computer Vision, AI/ML, and full-stack enterprise systems.',
        'Apr 2025–Present · Nordic Design House (Gurugram)|Web Developer & AI/ML Developer. Led development of Nordic Vision inspection & model-training platforms (PatchCore anomaly detection, surface-defect & dimensional inspection, camera/PLC workflows), Nordic ERP, MES, E-QMS, BUSY-Nordic ONE accounting sync, and Nordic OS.',
        'May–Jul 2024 · iNeuron.ai (Remote)|Open Internship Data Science. Built a collaborative-filtering recommendation web application from scratch with Python, Docker, Streamlit, and Render.',
        'Sep 2021–Nov 2023 · Servo Home Electricals (Kanpur)|Business Analyst & E-commerce Head. Expanded and managed electrical appliance sales on the Government e-Marketplace (GeM).',
        'Jul 2019–Dec 2020 · Cyient Ltd. (Noida)|Jr. GIS Engineer. Processed and annotated geospatial data for speed-related analytics supporting Autonomous Driving Solutions.',
        'Apr 2017–Jun 2019 · Annakut Biscuit (Kanpur)|Supervisor Warehouse. Supervised carton arrangement and inventory classification, improving organization efficiency by 15%.'
      ],
      blocks: [
        { type: 'title', text: 'Ops → AI/CV' },
        { type: 'photo', src: 'assets/vision-lab.jpg', alt: 'Late-night lab session at Nordic Design House', pos: '46% 32%' },
        { type: 'fact', text: 'Nordic Design House' },
        { type: 'topic', label: 'Projects', to: 'work' },
        { type: 'external', label: 'Resume PDF', href: 'sumit-yadav-resume.pdf' },
        { type: 'topic', label: '6-step pipeline', to: 'pipeline' },
        { type: 'photo', src: 'assets/architecture-review.jpg', alt: 'Architecture strategy session', pos: '42% 38%' },
        { type: 'topic', label: 'Credentials', to: 'off' },
        { type: 'fact', text: 'Gurugram, IN' }
      ]
    },

    off: {
      article: [
        'Education, certifications, and direct access to my two-page Resume PDF and engineering profiles.',
        'B.Tech · 2016|Dr. A.P.J. Abdul Kalam Technical University. Built a strong engineering foundation spanning systems thinking, algorithms, and applied mathematics.',
        'Data Science Masters · 2023|Physics Wallah. Deepened expertise across machine learning, deep learning, NLP, computer vision, and production MLOps deployment.',
        'Open Lab Gallery to inspect all eight behind-the-scenes frames from our vision builds, E-QMS whiteboards, 6-step architecture diagram, and shop-floor hardware rigs.'
      ],
      blocks: [
        { type: 'title', text: 'Credentials' },
        { type: 'external', label: 'Resume PDF', href: 'sumit-yadav-resume.pdf' },
        { type: 'fact', text: 'B.Tech · AKTU' },
        { type: 'fact', text: 'DS Masters · 2023' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'external', label: 'LinkedIn', href: 'https://linkedin.com/in/sumityadav329' },
        { type: 'external', label: 'GitHub', href: 'https://github.com/sumityadav329' },
        { type: 'topic', label: 'Ops → AI/CV', to: 'years' },
        { type: 'photo', src: 'assets/erp-whiteboard.jpg', alt: 'E-QMS whiteboard and coding station', pos: '62% 45%' }
      ]
    },

    gallery: {
      article: [
        'Eight frames from the lab and shop floor: E-QMS whiteboards, late-night vision debugging, live defect monitoring, rotary optics, bowl feeders, architecture diagrams, and coffee strategy sessions.',
        'Tap any photo or View All 8|Opens the full-screen lightbox with a clickable thumbnail filmstrip, touch swipe support, and keyboard arrows (← / →, Esc to close) so you can inspect every rig, screen, and diagram detail.',
        '01 · ERP & E-QMS Bench|Shipping React/TypeScript production modules in front of the live IATF Audit, ERP reporting, and JWT token whiteboard.',
        '02 · Late-Night Vision Lab & Live Monitor|Debugging Nordic Vision pipelines late at night while teammates calibrate optical gantries and validate multi-camera Pass/Fail screens.',
        '03 · Rotary Rig, Feeder & 6-Step Pipeline|Cognex camera optics over a backlit glass turntable, stainless vibratory bowl feeders, and our 6-stage factory CV architecture.'
      ],
      blocks: [
        { type: 'title', text: 'Lab gallery' },
        { type: 'photo', src: 'assets/erp-whiteboard.jpg', alt: 'Nordic ERP and E-QMS whiteboard coding bench', pos: '62% 45%', galleryIndex: 0 },
        { type: 'photo', src: 'assets/vision-lab.jpg', alt: 'Late-night vision lab coding session', pos: '46% 32%', galleryIndex: 1 },
        { type: 'photo', src: 'assets/rotary-rig.jpg', alt: 'Rotary optical vision rig with Cognex camera', pos: '44% 55%', galleryIndex: 3 },
        { type: 'photo', src: 'assets/cv-pipeline.png', alt: 'From demo to production 6-step CV pipeline diagram', pos: '50% 50%', galleryIndex: 7 },
        { type: 'control', kind: 'openGallery' },
        { type: 'photo', src: 'assets/architecture-review.jpg', alt: 'Architecture and product review over coffee', pos: '42% 38%', galleryIndex: 5 },
        { type: 'photo', src: 'assets/bowl-feeder.jpg', alt: 'Vibratory bowl feeder and stainless hopper', pos: '48% 36%', galleryIndex: 4 },
        { type: 'external', label: 'Resume PDF', href: 'sumit-yadav-resume.pdf' }
      ]
    },

    hello: {
      article: [
        'Let’s build reliable Computer Vision, AI/ML, or full-stack enterprise systems together.',
        'Whether you are scoping an industrial visual inspection line with GenICam cameras and PLCs, an internal ERP/MES/E-QMS platform, or an AI-powered web product, share your goals and constraints.',
        'You can compose an email straight to sumityadav329@gmail.com using the fields here, copy my email in one click, reach me at +91 9807036956, or connect directly on LinkedIn and GitHub.',
        'Based in Sector 48, Gurugram, India and open to impactful engineering roles and technical collaborations.'
      ],
      blocks: [
        { type: 'title', text: 'Say hello' },
        { type: 'field', kind: 'email' },
        { type: 'field', kind: 'message' },
        { type: 'submit' },
        { type: 'status' },
        { type: 'photo', src: 'assets/architecture-review.jpg', alt: 'Architecture and product strategy session over coffee', pos: '42% 38%' },
        { type: 'external', label: 'LinkedIn', href: 'https://linkedin.com/in/sumityadav329' },
        { type: 'fact', text: '+91 9807036956' },
        { type: 'external', label: 'Resume PDF', href: 'sumit-yadav-resume.pdf' }
      ]
    }
  }
};
