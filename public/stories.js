/* Editable portfolio profile, stories, 7-photo gallery and supporting tile blocks. */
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
    resumeUrl: 'assets/aistudio/sumit-yadav-resume_6eaac8c6.pdf',
    phone: '+91 9807036956'
  },

  gallery: [
    {
      src: 'assets/aistudio/vision4_16b369d1.JPG',
      title: 'Nordic ERP & E-QMS Engineering',
      caption: 'Shipping React/TypeScript operations modules (OperationsForm.tsx) in front of the live E-QMS IATF Audit, ERP reporting, and JWT token whiteboard.',
      alt: 'Sumit coding Nordic ERP and E-QMS on dual monitors in front of the engineering whiteboard',
      pos: '54% 48%'
    },
    {
      src: 'assets/aistudio/vision_machine_5a56aa27.JPG',
      title: 'Late-Night Vision Lab',
      caption: 'Debugging Nordic Vision inspection pipelines late at night at Nordic Design House while teammates calibrate optical inspection rigs beside the desk.',
      alt: 'Sumit coding vision software late at night at Nordic Design House with teammates tuning optical rigs',
      pos: '46% 38%'
    },
    {
      src: 'assets/aistudio/Screenshot_2026-12-23_at_11.08.35_PM_8339635f.png',
      title: 'Live Defect Detection Monitor',
      caption: 'Testing multi-camera Pass/Fail defect classification live on the Nordic Vision interface during an evening inspection run.',
      alt: 'Sumit reviewing multi-camera Pass/Fail defect results on the Nordic Vision monitor',
      pos: '64% 48%'
    },
    {
      src: 'assets/aistudio/vision2_1176313f.JPG',
      title: 'Rotary Optical Inspection Rig',
      caption: 'Aligning the industrial Cognex camera, backlit glass rotary index table, and lighting optics for high-speed surface-defect and dimensional checks.',
      alt: 'Close-up of industrial optical vision rig with rotary glass table, LED backlight and camera',
      pos: '44% 55%'
    },
    {
      src: 'assets/aistudio/vision3_1634dcbb.JPG',
      title: 'Feeder & Line Integration',
      caption: 'Validating part orientation from the stainless hopper and vibratory bowl feeder into the automated camera/PLC inspection zone.',
      alt: 'Sumit standing beside a stainless hopper and vibratory bowl feeder on the shop floor',
      pos: '48% 36%'
    },
    {
      src: 'assets/aistudio/vision_4840ffa9.jpg',
      title: 'Architecture & Product Strategy',
      caption: 'Scoping system workflows, inspection milestones, and enterprise operations requirements over coffee and notebook sketches.',
      alt: 'Architecture and product review meeting over coffee with laptop and notebook',
      pos: '42% 38%'
    },
    {
      src: 'assets/aistudio/sumit_headshot_1080_dark_e110bbb1.jpg',
      title: 'Sumit Yadav',
      caption: 'Computer Vision, AI/ML & Full-Stack Systems Engineer based in Sector 48, Gurugram, India.',
      alt: 'Portrait of Sumit Yadav smiling in glasses',
      pos: '50% 22%'
    }
  ],

  stories: {
    intro: {
      article: [
        'I engineer industrial Computer Vision, AI/ML pipelines, and full-stack enterprise systems that run cleanly from the factory floor to the finance desk.',
        'Based in Sector 48, Gurugram, I build end-to-end software at Nordic Design House—spanning visual defect detection, model-training tools, ERP, MES, E-QMS, and live accounting synchronization.',
        'Most late nights find me right beside optical inspection rigs or in front of the E-QMS whiteboard, tuning GenICam cameras, PatchCore models, and TypeScript/FastAPI workflows that operators trust.',
        'Try the live Nordic Vision Defect Inspector right here in your browser, flip into the 7-photo Lab Gallery, or download my full resume PDF.'
      ],
      blocks: [
        { type: 'title', text: 'Hi, I’m Sumit.' },
        { type: 'photo', src: 'assets/aistudio/sumit_headshot_1080_dark_e110bbb1.jpg', alt: 'Sumit Yadav', pos: '50% 22%' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'topic', label: 'Selected work', to: 'work' },
        { type: 'external', label: 'Resume PDF', href: 'assets/aistudio/sumit-yadav-resume_6eaac8c6.pdf' },
        { type: 'topic', label: 'Say hello', to: 'hello' },
        { type: 'fact', text: 'Gurugram, IN' },
        { type: 'photo', src: 'assets/aistudio/vision4_16b369d1.JPG', alt: 'Sumit coding Nordic ERP and E-QMS', pos: '54% 48%' }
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
        { type: 'photo', src: 'assets/aistudio/sumit_headshot_1080_dark_e110bbb1.jpg', alt: 'Sumit Yadav portrait', pos: '50% 22%' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'topic', label: 'Experience', to: 'years' },
        { type: 'external', label: 'Resume PDF', href: 'assets/aistudio/sumit-yadav-resume_6eaac8c6.pdf' },
        { type: 'photo', src: 'assets/aistudio/vision_4840ffa9.jpg', alt: 'Architecture review over coffee', pos: '42% 38%' },
        { type: 'fact', text: 'B.Tech 2016' },
        { type: 'topic', label: 'Credentials', to: 'off' },
        { type: 'fact', text: 'Gurugram, IN' }
      ]
    },

    craft: {
      article: [
        'Industrial software cannot afford flaky state—when a camera misses a frame or an ERP report drifts out of sync, the whole floor feels it.',
        'For visual inspection systems like Nordic Vision, I design the complete loop: dataset preparation, PatchCore and Anomalib model training, ONNX Runtime optimization, and deterministic GenICam camera and PLC triggers.',
        'On the enterprise side—Nordic ERP, MES, E-QMS, and BUSY-Nordic ONE—I pair typed TypeScript frontends in React and Vue.js with FastAPI and NestJS services backed by PostgreSQL, Redis, and MinIO.',
        'Every module is built to be auditable, containerized with Docker, and automated through GitHub Actions CI/CD so engineering, quality, and finance teams operate from one source of truth.'
      ],
      blocks: [
        { type: 'title', text: 'Systems craft' },
        { type: 'photo', src: 'assets/aistudio/vision4_16b369d1.JPG', alt: 'Coding ERP and E-QMS in front of the whiteboard', pos: '54% 48%' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'topic', label: 'Eng notes', to: 'notes' },
        { type: 'topic', label: 'My stack', to: 'stack' },
        { type: 'fact', text: 'GenICam + PLC' },
        { type: 'photo', src: 'assets/aistudio/Screenshot_2026-12-23_at_11.08.35_PM_8339635f.png', alt: 'Nordic Vision multi-camera live monitor', pos: '64% 48%' },
        { type: 'fact', text: 'ONNX Runtime' }
      ]
    },

    vision: {
      article: [
        'Welcome to the live Nordic Vision bench—an interactive browser simulation of our industrial surface-defect and dimensional inspection pipeline.',
        'Tap anywhere on the machined metal ring in the viewport to inject a real surface scratch or rim defect, or press Next Part to index a new component onto the rotary glass table.',
        'Switch between RGB Optics, PatchCore Heatmap, and Edge Contours to see how our models isolate subtle anomalies in under 15 milliseconds—then tune the Anomaly Threshold stepper to watch borderline parts flip between PASS and REJECT live.',
        'In production at Nordic Design House, this pipeline runs on PyTorch, Anomalib, and ONNX Runtime wired straight to GenICam cameras and PLCs. Open PLC Trigger to try the 8-step strobe clock too.'
      ],
      blocks: [
        { type: 'title', text: 'Nordic Vision' },
        { type: 'control', kind: 'cvCanvas' },
        { type: 'control', kind: 'cvTelemetry' },
        { type: 'control', kind: 'cvAction' },
        { type: 'control', kind: 'cvModes' },
        { type: 'stepper', kind: 'cvThresh' },
        { type: 'topic', label: 'PLC Trigger', to: 'tape' },
        { type: 'photo', src: 'assets/aistudio/vision2_1176313f.JPG', alt: 'Rotary optical inspection rig', pos: '44% 55%' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' }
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
        { type: 'photo', src: 'assets/aistudio/vision2_1176313f.JPG', alt: 'Rotary optical inspection machine', pos: '44% 55%' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: 'Timing note', to: 'notes' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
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
        { type: 'topic', label: 'PLC Trigger', to: 'tape' },
        { type: 'topic', label: 'Actuator demo', to: 'skate' },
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
        { type: 'photo', src: 'assets/aistudio/vision4_16b369d1.JPG', alt: 'Building Nordic ERP and E-QMS', pos: '54% 48%' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'photo', src: 'assets/aistudio/Screenshot_2026-12-23_at_11.08.35_PM_8339635f.png', alt: 'Nordic Vision live inspection interface', pos: '64% 48%' },
        { type: 'topic', label: 'PLC Trigger', to: 'tape' },
        { type: 'external', label: 'Resume PDF', href: 'assets/aistudio/sumit-yadav-resume_6eaac8c6.pdf' },
        { type: 'fact', text: '05 platforms' },
        { type: 'topic', label: 'Contact', to: 'hello' }
      ]
    },

    skate: {
      article: [
        'When parts drop from a vibratory bowl feeder onto an inspection track—or a reject actuator fires—residual vibration ruins sharp camera focus.',
        'This motion study lets you test how damping controls settling after a 480-millisecond travel impulse. Every cycle travels the same peak arc; only the decay rate on touchdown changes.',
        'Compare Soft, Medium, and Firm damping while watching the carrier settle on the baseline. Higher damping strips away trailing oscillation so the GenICam sensor captures a blur-free frame immediately.',
        'Matching mechanical settle windows with PLC trigger delays is one of the fastest ways to boost throughput without sacrificing inspection accuracy.'
      ],
      blocks: [
        { type: 'title', text: 'Actuator Decay' },
        { type: 'control', kind: 'board' },
        { type: 'control', kind: 'jump' },
        { type: 'control', kind: 'landings' },
        { type: 'photo', src: 'assets/aistudio/vision3_1634dcbb.JPG', alt: 'Vibratory bowl feeder and hopper inspection station', pos: '48% 36%' },
        { type: 'topic', label: 'Read the note', to: 'spring' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'code', text: 'exp(−d × t)' }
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
        { type: 'topic', label: 'GitHub', to: 'github' },
        { type: 'fact', text: 'GenICam · PLC' },
        { type: 'photo', src: 'assets/aistudio/vision4_16b369d1.JPG', alt: 'Full-stack TypeScript and E-QMS build', pos: '54% 48%' }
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
        { type: 'photo', src: 'assets/aistudio/vision2_1176313f.JPG', alt: 'Rotary vision inspection hardware', pos: '44% 55%' },
        { type: 'fact', text: 'WebSockets' },
        { type: 'topic', label: 'Try PLC trigger', to: 'tape' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: 'Next note', to: 'spring' },
        { type: 'fact', text: 'GenICam' },
        { type: 'fact', text: '01 / 02' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' }
      ]
    },

    spring: {
      article: [
        'PatchCore & ONNX on the line',
        'Training an accurate anomaly detector in PyTorch is only half the job—deploying it on factory hardware requires predictable latency and crisp mechanical settling.',
        'With PatchCore and Anomalib, normal-only training sets let Nordic Vision catch subtle surface defects without waiting for thousands of labeled failure samples. Exporting to ONNX Runtime shrinks inference overhead for real-time edge stations.',
        'On the mechanical side, damping controls how quickly a feeder track or reject mechanism settles after motion: an exponential decay envelope strips away trailing bounce before the shutter fires.',
        'Try both the live Nordic Vision Inspector and the Actuator Decay demo to explore detection thresholds and settling envelopes hands-on.'
      ],
      blocks: [
        { type: 'title', text: 'Edge inference' },
        { type: 'photo', src: 'assets/aistudio/vision3_1634dcbb.JPG', alt: 'Vibratory feeder and vision rig', pos: '48% 36%' },
        { type: 'fact', text: 'ONNX Runtime' },
        { type: 'topic', label: 'Vision demo', to: 'vision' },
        { type: 'topic', label: 'Try actuator', to: 'skate' },
        { type: 'topic', label: 'First note', to: 'notes' },
        { type: 'fact', text: '02 / 02' },
        { type: 'code', text: 'exp(−d × t)' },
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
        { type: 'external', label: 'Resume PDF', href: 'assets/aistudio/sumit-yadav-resume_6eaac8c6.pdf' },
        { type: 'topic', label: 'My stack', to: 'stack' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'fact', text: 'Python · TS' },
        { type: 'photo', src: 'assets/aistudio/sumit_headshot_1080_dark_e110bbb1.jpg', alt: 'Sumit Yadav', pos: '50% 22%' }
      ],
      configured: {
        article: [
          'Recent public repositories from github.com/sumityadav329.',
          'Each link opens the repository directly on GitHub. Much of my recent industrial vision and ERP/MES work at Nordic Design House lives in private enterprise repositories—see Selected Work, Vision Demo, and Lab Gallery for live highlights.',
          'You can also connect on LinkedIn or download my complete resume PDF directly from the tiles beside this sheet.'
        ],
        blocks: [
          { type: 'title', text: 'GitHub' },
          { type: 'repos' },
          { type: 'external', label: 'LinkedIn', href: 'https://linkedin.com/in/sumityadav329' },
          { type: 'topic', label: 'Lab gallery', to: 'gallery' },
          { type: 'topic', label: 'Vision demo', to: 'vision' },
          { type: 'external', label: 'Resume PDF', href: 'assets/aistudio/sumit-yadav-resume_6eaac8c6.pdf' },
          { type: 'topic', label: 'Contact', to: 'hello' },
          { type: 'fact', text: '@sumityadav329' },
          { type: 'photo', src: 'assets/aistudio/sumit_headshot_1080_dark_e110bbb1.jpg', alt: 'Sumit Yadav', pos: '50% 22%' }
        ]
      }
    },

    years: {
      article: [
        'From warehouse operations and autonomous-driving GIS to leading industrial AI, Computer Vision, and full-stack enterprise systems.',
        'Apr 2025–Present · Nordic Design House (Gurugram)|Web Developer & AI/ML Developer. Led development of Nordic Vision inspection & model-training platforms (anomaly detection, surface-defect & dimensional inspection, camera/PLC workflows), Nordic ERP, MES, E-QMS, BUSY-Nordic ONE accounting sync, and Nordic OS.',
        'May–Jul 2024 · iNeuron.ai (Remote)|Open Internship Data Science. Built a collaborative-filtering recommendation web application from scratch with Python, Docker, Streamlit, and Render.',
        'Sep 2021–Nov 2023 · Servo Home Electricals (Kanpur)|Business Analyst & E-commerce Head. Expanded and managed electrical appliance sales on the Government e-Marketplace (GeM).',
        'Jul 2019–Dec 2020 · Cyient Ltd. (Noida)|Jr. GIS Engineer. Processed and annotated geospatial data for speed-related analytics supporting Autonomous Driving Solutions.',
        'Apr 2017–Jun 2019 · Annakut Biscuit (Kanpur)|Supervisor Warehouse. Supervised carton arrangement and inventory classification, improving organization efficiency by 15%.'
      ],
      blocks: [
        { type: 'title', text: '17—26' },
        { type: 'photo', src: 'assets/aistudio/vision_machine_5a56aa27.JPG', alt: 'Late-night lab session at Nordic Design House', pos: '46% 38%' },
        { type: 'fact', text: 'Nordic Design House' },
        { type: 'topic', label: 'Projects', to: 'work' },
        { type: 'external', label: 'Resume PDF', href: 'assets/aistudio/sumit-yadav-resume_6eaac8c6.pdf' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'photo', src: 'assets/aistudio/vision_4840ffa9.jpg', alt: 'Architecture strategy session', pos: '42% 38%' },
        { type: 'topic', label: 'Credentials', to: 'off' },
        { type: 'fact', text: 'Gurugram, IN' }
      ]
    },

    off: {
      article: [
        'Education, certifications, and direct access to my two-page Resume PDF and engineering profiles.',
        'B.Tech · 2016|Dr. A.P.J. Abdul Kalam Technical University. Built a strong engineering foundation spanning systems thinking, algorithms, and applied mathematics.',
        'Data Science Masters · 2023|Physics Wallah. Deepened expertise across machine learning, deep learning, NLP, computer vision, and production MLOps deployment.',
        'Open Lab Gallery to inspect all seven behind-the-scenes photos from our late-night vision builds, E-QMS whiteboards, and shop-floor hardware rigs.'
      ],
      blocks: [
        { type: 'title', text: 'Credentials' },
        { type: 'external', label: 'Resume PDF', href: 'assets/aistudio/sumit-yadav-resume_6eaac8c6.pdf' },
        { type: 'fact', text: 'B.Tech · AKTU' },
        { type: 'fact', text: 'DS Masters · 2023' },
        { type: 'topic', label: 'Lab gallery', to: 'gallery' },
        { type: 'external', label: 'LinkedIn', href: 'https://linkedin.com/in/sumityadav329' },
        { type: 'external', label: 'GitHub', href: 'https://github.com/sumityadav329' },
        { type: 'topic', label: 'Experience', to: 'years' },
        { type: 'photo', src: 'assets/aistudio/vision4_16b369d1.JPG', alt: 'E-QMS whiteboard and coding station', pos: '54% 48%' }
      ]
    },

    gallery: {
      article: [
        'Seven frames from the lab and shop floor: E-QMS whiteboards, late-night vision debugging, live defect monitoring, rotary optics, bowl feeders, and coffee architecture sessions.',
        'Tap any photo or View All 7|Opens the full-screen lightbox with a clickable thumbnail filmstrip and keyboard arrows (← / →, Esc to close) so you can inspect every rig, screen, and whiteboard detail.',
        '01 · ERP & E-QMS Bench|Shipping React/TypeScript production modules in front of the live IATF Audit, ERP reporting, and JWT token whiteboard.',
        '02 · Late-Night Vision Lab & Live Monitor|Debugging Nordic Vision pipelines late at night while teammates calibrate optical gantries and validate multi-camera Pass/Fail screens.',
        '03 · Rotary Rig, Feeder & Strategy|Cognex camera optics over a backlit glass turntable, stainless vibratory bowl feeders, and product architecture reviews over coffee.'
      ],
      blocks: [
        { type: 'title', text: 'Lab gallery' },
        { type: 'photo', src: 'assets/aistudio/vision4_16b369d1.JPG', alt: 'Nordic ERP and E-QMS whiteboard coding bench', pos: '54% 48%', galleryIndex: 0 },
        { type: 'photo', src: 'assets/aistudio/vision_machine_5a56aa27.JPG', alt: 'Late-night vision lab coding session', pos: '46% 38%', galleryIndex: 1 },
        { type: 'photo', src: 'assets/aistudio/Screenshot_2026-12-23_at_11.08.35_PM_8339635f.png', alt: 'Nordic Vision live multi-camera defect monitor', pos: '64% 48%', galleryIndex: 2 },
        { type: 'photo', src: 'assets/aistudio/vision2_1176313f.JPG', alt: 'Rotary optical vision rig with Cognex camera', pos: '44% 55%', galleryIndex: 3 },
        { type: 'control', kind: 'openGallery' },
        { type: 'photo', src: 'assets/aistudio/vision_4840ffa9.jpg', alt: 'Architecture and product review over coffee', pos: '42% 38%', galleryIndex: 5 },
        { type: 'photo', src: 'assets/aistudio/vision3_1634dcbb.JPG', alt: 'Vibratory bowl feeder and stainless hopper', pos: '48% 36%', galleryIndex: 4 },
        { type: 'external', label: 'Resume PDF', href: 'assets/aistudio/sumit-yadav-resume_6eaac8c6.pdf' }
      ]
    },

    hello: {
      article: [
        'Let’s build reliable Computer Vision, AI/ML, or full-stack enterprise systems together.',
        'Whether you are scoping an industrial visual inspection line with GenICam cameras and PLCs, an internal ERP/MES/E-QMS platform, or an AI-powered web product, share your goals and constraints.',
        'You can compose an email straight to sumityadav329@gmail.com using the fields here, reach me at +91 9807036956, or connect directly on LinkedIn and GitHub.',
        'Based in Sector 48, Gurugram, India and open to impactful engineering roles and technical collaborations.'
      ],
      blocks: [
        { type: 'title', text: 'Say hello' },
        { type: 'field', kind: 'email' },
        { type: 'field', kind: 'message' },
        { type: 'submit' },
        { type: 'status' },
        { type: 'photo', src: 'assets/aistudio/vision_4840ffa9.jpg', alt: 'Architecture and product strategy session over coffee', pos: '42% 38%' },
        { type: 'external', label: 'LinkedIn', href: 'https://linkedin.com/in/sumityadav329' },
        { type: 'fact', text: '+91 9807036956' },
        { type: 'external', label: 'Resume PDF', href: 'assets/aistudio/sumit-yadav-resume_6eaac8c6.pdf' }
      ]
    }
  }
};
