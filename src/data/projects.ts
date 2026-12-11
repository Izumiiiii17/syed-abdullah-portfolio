export type ProjectFilterCategory =
  | 'All'
  | 'Full Stack'
  | 'AI/ML'
  | 'Backend'
  | 'IoT'
  | 'Data Science';

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ArchitectureNode {
  id: string;
  name: string;
  layer: 'Client' | 'Gateway' | 'Service' | 'Data' | 'Async' | 'Hardware' | 'AI';
  portOrRuntime: string;
  responsibility: string;
  tech: string[];
  communication: string;
  databaseOrStore: string;
}

export interface ProjectUseCase {
  title: string;
  actors: string;
  description: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectFilterCategory, 'All'>[];
  featuredRank: number;
  provenance: 'Original Repository' | 'Capstone Project' | 'NASA Hackathon Team Fork' | 'Hardware / Embedded System';
  accent: 'violet' | 'cyan';
  teamMembers?: string[];
  shortDescription: string;
  problemStatement: string;
  solutionSummary: string;
  stack: string[];
  features: string[];
  implementationHighlights: {
    title: string;
    points: string[];
  }[];
  systemWorkflow?: string[];
  useCases?: ProjectUseCase[];
  metrics: ProjectMetric[];
  metricsDisclaimer?: string;
  challengesAndLearnings: string[];
  architectureNodes: ArchitectureNode[];
  githubUrl?: string;
  repoName?: string;
  liveUrl?: string;
  visualType:
    | 'quantum-climate'
    | 'nutrition-dashboard'
    | 'greenhouse-earth'
    | 'microservices-mesh'
    | 'iot-safety'
    | 'food-ordering'
    | 'web3-rl'
    | 'neuro-fuzzy'
    | 'editorial-blog';
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'quantaweather',
    title: 'QuantaWeather',
    subtitle: 'The Future of Climate Forecasting',
    categoryLabel: 'Quantum Computing · AI/ML · Climate Tech',
    filterCategories: ['AI/ML', 'Full Stack', 'Data Science'],
    featuredRank: 1,
    provenance: 'Original Repository',
    accent: 'violet',
    teamMembers: [
      'Syed Abdullah Hussaini',
      'Dhruv Aruna Kumar',
      'Akarsh Gururaju',
      'H H Hemanth Kumar',
    ],
    shortDescription:
      'Quantum-enhanced climate forecasting platform fusing IBM Quantum Experience, Qiskit, PennyLane, and PyTorch with Apache Spark, MongoDB, FastAPI/gRPC microservices, and React/D3.js/Three.js visualizations.',
    problemStatement:
      'As climate change accelerates, traditional forecasting models constrained by classical computing struggle to simulate non-linear Earth climate dynamics and extreme weather events with sufficient speed and precision.',
    solutionSummary:
      'QuantaWeather bridges quantum computing (IBM Quantum Experience, Qiskit, Amazon Braket, PennyLane) and classical ML (PyTorch, C++, NumPy/SciPy/Pandas) over distributed storage (Apache Spark, Google Cloud Storage, MongoDB), exposing predictions via FastAPI & gRPC to a React.js, D3.js, and Three.js visualization frontend (with a 4-qubit Cirq & Flask prototype in the GitHub repo).',
    stack: [
      'Python',
      'C++',
      'Qiskit',
      'PennyLane',
      'PyTorch',
      'IBM Quantum',
      'Amazon Braket',
      'Apache Spark',
      'NumPy / SciPy / Pandas',
      'MongoDB',
      'Google Cloud Storage',
      'AWS',
      'FastAPI',
      'gRPC',
      'React.js',
      'D3.js',
      'Three.js',
    ],
    features: [
      'Quantum computing layer via IBM Quantum Experience, Qiskit, and AWS Amazon Braket',
      'Hybrid quantum-classical ML pipelines combining PyTorch pattern recognition with PennyLane differentiable quantum programming',
      'High-throughput data processing using Apache Spark, C++ compute kernels, NumPy, SciPy, and Pandas',
      'Polyglot climate storage pairing MongoDB for structured queries with Google Cloud Storage data lakes',
      'Microservices exposed via FastAPI REST endpoints and high-performance gRPC inter-service communication',
      'Interactive React.js UI with D3.js analytical charts and Three.js 3D climate model visualizations',
    ],
    implementationHighlights: [
      {
        title: 'Quantum & Classical ML Layer',
        points: [
          'Quantum algorithms developed with Qiskit and executed on IBM Quantum Experience / Amazon Braket to model complex atmospheric interactions.',
          'Classical ML models built with PyTorch and integrated with PennyLane for hybrid quantum-classical pattern recognition, plus a 4-qubit Cirq WeatherQuantumForecaster prototype in the repository.',
        ],
      },
      {
        title: 'Data Pipeline, Microservices & 3D Visualization',
        points: [
          'Weather station and satellite datasets are cleaned in Python, processed across Apache Spark + C++ modules, archived in Google Cloud Storage, and indexed in MongoDB.',
          'FastAPI REST endpoints and gRPC microservices stream predictions to a React.js frontend powered by D3.js charts and Three.js 3D climate models.',
        ],
      },
    ],
    systemWorkflow: [
      'Data Collection — Ingest historical and real-time climate data from weather stations and satellite imagery.',
      'Preprocessing — Clean and normalize datasets using Python (NumPy, SciPy, Pandas) and Apache Spark.',
      'Model Training — Train classical deep learning models in PyTorch alongside Qiskit and PennyLane quantum circuits.',
      'Prediction & Analysis — Run hybrid simulations on AWS / IBM Quantum to forecast temperatures, precipitation, and extreme events.',
      'Storage — Persist processed forecasts in MongoDB and large climate datasets in Google Cloud Storage.',
      'API Exposure — Serve predictions and insights via FastAPI RESTful endpoints and gRPC microservices.',
      'Visualization — Render interactive dashboards, D3.js climate trends, and Three.js 3D models in React.js.',
    ],
    useCases: [
      {
        title: 'Climate Prediction & Forecasting',
        actors: 'Climate Scientists, Meteorologists',
        description: 'Predict temperature, precipitation, and extreme weather from historical data and quantum simulations.',
      },
      {
        title: 'Extreme Weather Event Prediction',
        actors: 'Meteorologists, Emergency Response Teams',
        description: 'Identify hurricanes, heatwaves, and heavy rainfall early for timely alerts.',
      },
      {
        title: 'Climate Pattern Analysis',
        actors: 'Climate Researchers, Policy Makers',
        description: 'Analyze long-term climate trends and shifts to inform environmental strategy.',
      },
      {
        title: 'Environmental Impact Assessment',
        actors: 'Environmental Scientists, Urban Planners',
        description: 'Assess how deforestation and urbanization impact local and global climate behavior.',
      },
      {
        title: 'Policy Support & Recommendation',
        actors: 'Policy Makers, Environmental Agencies',
        description: 'Generate data-backed recommendations for climate mitigation and adaptation policies.',
      },
      {
        title: 'Educational & Public Awareness',
        actors: 'Educators, General Public',
        description: 'Communicate climate change dynamics clearly through interactive 3D and D3.js visualizations.',
      },
      {
        title: 'Research & Development',
        actors: 'Researchers, Academic & Industry Partners',
        description: 'Provide access to hybrid quantum climate models and simulation telemetry for R&D.',
      },
      {
        title: 'Agricultural Planning',
        actors: 'Farmers, Agricultural Planners',
        description: 'Forecast climate variables affecting crop yields to optimize planting schedules.',
      },
      {
        title: 'Disaster Preparedness & Response',
        actors: 'Emergency Services, Disaster Agencies',
        description: 'Support risk assessments and rapid response planning with real-time predictive outputs.',
      },
      {
        title: 'Sustainable Development Planning',
        actors: 'Urban Planners, Sustainability Experts',
        description: 'Forecast long-term impacts on water resources and civic infrastructure.',
      },
    ],
    metrics: [
      { label: 'Accuracy Improvement', value: '+18%', note: 'Resume-reported vs. baseline model' },
      { label: 'API Response Time', value: '< 2s', note: 'Resume-reported inference latency' },
      { label: 'Reported Uptime', value: '99.9%', note: 'AWS live deployment telemetry' },
      { label: 'Use Cases', value: '10 Domains', note: 'Forecasting, Policy, Agri & Disaster' },
    ],
    metricsDisclaimer: 'System architecture, tech stack, team roster, and 10 use cases match the QuantaWeather project specification; accuracy/uptime metrics match resume benchmarks and the GitHub repo contains a 4-qubit Cirq/Flask + React prototype.',
    challengesAndLearnings: [
      'Integrating heterogeneous quantum SDKs (Qiskit, PennyLane, Cirq) with classical PyTorch pipelines and high-throughput Apache Spark preprocessing.',
      'Designing low-latency FastAPI + gRPC contracts so heavy climate simulations remain responsive for 3D Three.js and D3.js frontend visualizations.',
    ],
    architectureNodes: [
      {
        id: 'qw-ingest',
        name: 'Ingestion & Spark Layer',
        layer: 'Data',
        portOrRuntime: 'Python · C++ · Apache Spark',
        responsibility: 'Collects weather station & satellite datasets; cleans and distributes transformations across Spark and C++ kernels.',
        tech: ['Python', 'C++', 'Apache Spark', 'NumPy', 'Pandas'],
        communication: 'Batch & stream ingestion pipelines',
        databaseOrStore: 'Google Cloud Storage Data Lake',
      },
      {
        id: 'qw-quantum',
        name: 'Quantum Computing Layer',
        layer: 'AI',
        portOrRuntime: 'IBM Quantum · Qiskit · Braket',
        responsibility: 'Develops and executes quantum algorithms for complex climate system simulation.',
        tech: ['Qiskit', 'IBM Quantum Experience', 'Amazon Braket'],
        communication: 'Quantum cloud job dispatch',
        databaseOrStore: 'Quantum circuit & result artifacts',
      },
      {
        id: 'qw-ml',
        name: 'Hybrid AI / ML Engine',
        layer: 'AI',
        portOrRuntime: 'PyTorch · PennyLane · SciPy',
        responsibility: 'Trains classical PyTorch climate pattern models and integrates differentiable quantum layers via PennyLane.',
        tech: ['PyTorch', 'PennyLane', 'SciPy'],
        communication: 'gRPC & in-process tensor pipelines',
        databaseOrStore: 'MongoDB structured store',
      },
      {
        id: 'qw-api',
        name: 'FastAPI & gRPC Services',
        layer: 'Gateway',
        portOrRuntime: 'FastAPI · gRPC · AWS',
        responsibility: 'Exposes RESTful prediction endpoints via FastAPI and handles low-latency inter-service calls via gRPC.',
        tech: ['FastAPI', 'gRPC', 'AWS', 'MongoDB'],
        communication: 'HTTPS REST JSON & gRPC protobufs',
        databaseOrStore: 'MongoDB + GCS',
      },
      {
        id: 'qw-ui',
        name: 'React + D3 + Three.js UI',
        layer: 'Client',
        portOrRuntime: 'React.js · D3.js · Three.js',
        responsibility: 'Renders interactive climate dashboards, D3.js analytical charts, and Three.js 3D atmospheric models.',
        tech: ['React.js', 'D3.js', 'Three.js', 'JavaScript', 'HTML5', 'CSS3'],
        communication: 'HTTPS REST queries to FastAPI',
        databaseOrStore: 'Client visualization state',
      },
    ],
    githubUrl: 'https://github.com/Izumiiiii17/QuantaWeather',
    repoName: 'QuantaWeather',
    liveUrl: 'https://quanta-weather.vercel.app',
    visualType: 'quantum-climate',
  },
  {
    slug: 'nutriguide',
    title: 'NutriGuide',
    subtitle: 'AI-Powered Nutrition Planning Platform for Athletes in Developing Regions',
    categoryLabel: 'Applied AI · Healthcare Tech · Capstone',
    filterCategories: ['AI/ML', 'Full Stack'],
    featuredRank: 2,
    provenance: 'Capstone Project',
    accent: 'cyan',
    shortDescription:
      'CIT-28 B.Tech Capstone platform delivering personalized BMR/TDEE calculations (Mifflin-St Jeor), Gemini AI meal plans, macronutrient analytics, and PWA offline access aligned with UN SDGs 2 & 3.',
    problemStatement:
      'Athletes in developing regions often lack affordable access to sports nutritionists, tailored calorie modeling, and culturally adaptable meal planning.',
    solutionSummary:
      'Built an accessible React + TypeScript PWA backed by Supabase authentication/storage, Zod-validated athlete profiling, Mifflin-St Jeor metabolic calculations, Recharts visualizations, and Gemini AI meal generation.',
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Google Gemini', 'Recharts', 'React Hook Form', 'Zod', 'Framer Motion', 'PWA'],
    features: [
      'Multi-step athlete profile intake (age, gender, biometrics, training schedule, allergies)',
      'Scientific BMR & TDEE calculation engine using the Mifflin-St Jeor equation',
      'AI-powered personalized meal recommendations via Google Gemini & nutrition APIs',
      'Interactive macronutrient breakdown charts (Recharts) & downloadable PDF nutrition reports (jsPDF)',
      'Offline-ready Progressive Web App (service worker + manifest.json) with WCAG accessibility',
    ],
    implementationHighlights: [
      {
        title: 'Metabolic & AI Planning Pipeline',
        points: [
          'Validates athlete biometrics and dietary restrictions using React Hook Form + Zod schemas.',
          'Computes daily energy targets and maps macro splits to Gemini-generated meal plans.',
        ],
      },
      {
        title: 'Persistence & Reporting',
        points: [
          'Supabase manages secure user authentication, athlete profiles, and nutrition history.',
          'Exports structured meal & progress summaries to PDF via jsPDF and html2canvas.',
        ],
      },
    ],
    metrics: [
      { label: 'Study Cohort', value: '1,250', note: 'Athletes across 12 countries (capstone report)' },
      { label: 'Reported Accuracy', value: '92.3%', note: 'Capstone evaluation metric' },
      { label: 'Knowledge Gain', value: '+41%', note: 'Documented nutrition literacy gain' },
      { label: 'Performance Uplift', value: '+19.4%', note: 'Documented athlete metric gain' },
    ],
    metricsDisclaimer: 'Figures above are documented in the CIT-28 Capstone research & evaluation report included in the repository.',
    challengesAndLearnings: [
      'Designing low-bandwidth PWA caching and clear visual hierarchy so athletes on mobile devices in developing regions can access meal plans offline.',
      'Enforcing strict dietary allergy and budget constraints within LLM-generated meal prompts.',
    ],
    architectureNodes: [
      {
        id: 'ng-ui',
        name: 'React PWA Client',
        layer: 'Client',
        portOrRuntime: 'React 18 · TS · SW',
        responsibility: 'Multi-step athlete onboarding, macro dashboards, and offline service worker cache.',
        tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Recharts'],
        communication: 'HTTPS client SDK & REST',
        databaseOrStore: 'Service Worker Cache',
      },
      {
        id: 'ng-calc',
        name: 'TDEE & Macro Engine',
        layer: 'Service',
        portOrRuntime: 'TypeScript · Zod',
        responsibility: 'Computes Mifflin-St Jeor BMR, activity multipliers, and macro ratio targets.',
        tech: ['TypeScript', 'Zod', 'React Hook Form'],
        communication: 'Synchronous typed pipeline',
        databaseOrStore: 'React Context state',
      },
      {
        id: 'ng-ai',
        name: 'Gemini Meal Synthesizer',
        layer: 'AI',
        portOrRuntime: 'Google Gemini · Nutrition API',
        responsibility: 'Generates region-aware meal recommendations respecting allergies and caloric targets.',
        tech: ['Google Gemini', 'Edamam / Nutritionix'],
        communication: 'REST API inference',
        databaseOrStore: 'Prompt context',
      },
      {
        id: 'ng-db',
        name: 'Supabase Backend',
        layer: 'Data',
        portOrRuntime: 'Supabase Auth & Postgres',
        responsibility: 'Authenticates users and persists athlete profiles and historical meal logs.',
        tech: ['Supabase', 'PostgreSQL'],
        communication: 'Supabase JS Client',
        databaseOrStore: 'PostgreSQL',
      },
    ],
    githubUrl: 'https://github.com/Izumiiiii17/CIT-28-Capstone-Project',
    repoName: 'CIT-28-Capstone-Project',
    visualType: 'nutrition-dashboard',
  },
  {
    slug: 'greenhouse-gas',
    title: 'Greenhouse Gas Monitoring',
    subtitle: 'Uncover the Role of Greenhouse Gases in Your Neighborhood',
    categoryLabel: 'Environmental Tech · NASA Space Apps 2024',
    filterCategories: ['Data Science', 'Full Stack'],
    featuredRank: 3,
    provenance: 'NASA Hackathon Team Fork',
    accent: 'cyan',
    shortDescription:
      'NASA International Space Apps Challenge 2024 Galactic Problem Solver project integrating NASA FIRMS & atmospheric emission data into interactive multi-page geospatial and chart analytics.',
    problemStatement:
      'Satellite greenhouse gas, methane plume, wildfire, and country-level emission datasets are fragmented and difficult for citizens and policymakers to explore locally.',
    solutionSummary:
      'Built an interactive environmental analytics web platform (Next.js App Router + React + Mapbox/Leaflet/Chart.js/D3.js) surfacing fire detection, plume mapping, carbon footprints, volcanic activity, and country emission trends.',
    stack: ['Next.js 14', 'React.js', 'JavaScript', 'D3.js', 'Chart.js', 'Leaflet', 'Mapbox GL', 'NASA APIs'],
    features: [
      'Dedicated routes for Fire Detection (/firedetection), Plume Mapping (/plumedetection), Country Emissions (/country), Carbon Footprint (/carbonfootprint), and Volcanoes (/volcanoest)',
      'NASA FIRMS & satellite API ingestion processing 500+ daily environmental observations',
      'Interactive geospatial overlays with Leaflet, Mapbox GL, and OlaMaps Web SDK',
      'Optimized API request batching cutting initial page load time in half (3.0s → 1.5s)',
    ],
    implementationHighlights: [
      {
        title: 'NASA Data Ingestion & API Route',
        points: [
          'Next.js server route (/api/getEmissions) and client pipelines parse CSV/JSON telemetry with PapaParse and Axios.',
          'Supports wildfire hotspot correlation and methane plume visualization.',
        ],
      },
      {
        title: 'Geospatial & Chart Optimization',
        points: [
          'Combined D3.js / Chart.js analytical charts with Leaflet and Mapbox GL layers.',
          'Reduced redundant API calls and improved user data search time by 30%.',
        ],
      },
    ],
    metrics: [
      { label: 'Daily Data Points', value: '500+', note: 'Processed NASA environmental observations' },
      { label: 'Search Efficiency', value: '+30%', note: 'Faster user environmental data lookup' },
      { label: 'Page Load Speedup', value: '3s → 1.5s', note: '50% reduction after API optimization' },
      { label: 'Recognition', value: 'Galactic Solver', note: 'NASA Space Apps Challenge 2024' },
    ],
    metricsDisclaimer: 'Team hackathon repository (forked from teammate repo during NASA Space Apps 2024). Performance metrics match documented resume benchmarks.',
    challengesAndLearnings: [
      'Normalizing heterogeneous NASA FIRMS satellite feeds and CSV emission records into unified geospatial map layers.',
      'Eliminating blocking sequential fetches to cut cold-load latency from 3s to 1.5s during live judging.',
    ],
    architectureNodes: [
      {
        id: 'gg-nasa',
        name: 'NASA FIRMS & Satellite Feeds',
        layer: 'Data',
        portOrRuntime: 'External NASA APIs',
        responsibility: 'Provides active fire detections, methane plumes, and global atmospheric emission datasets.',
        tech: ['NASA FIRMS', 'CSV / REST'],
        communication: 'HTTPS data ingestion',
        databaseOrStore: 'Satellite telemetry archives',
      },
      {
        id: 'gg-api',
        name: 'Next.js Emissions API',
        layer: 'Service',
        portOrRuntime: 'Next.js Route Handler',
        responsibility: 'Aggregates, parses (PapaParse), and caches emission payloads for client views.',
        tech: ['Next.js 14', 'TypeScript', 'PapaParse'],
        communication: 'REST /api/getEmissions',
        databaseOrStore: 'In-memory response optimization',
      },
      {
        id: 'gg-viz',
        name: 'Geospatial & Chart Layer',
        layer: 'Client',
        portOrRuntime: 'React 18 · D3 · Mapbox',
        responsibility: 'Renders interactive fire maps, plume heatmaps, and country carbon trend charts.',
        tech: ['D3.js', 'Chart.js', 'Leaflet', 'Mapbox GL'],
        communication: 'Reactive client state',
        databaseOrStore: 'Browser viewport',
      },
    ],
    githubUrl: 'https://github.com/Izumiiiii17/greenhouse-gas',
    repoName: 'greenhouse-gas',
    visualType: 'greenhouse-earth',
  },
  {
    slug: 'stayfinder',
    title: 'StayFinder',
    subtitle: 'Distributed Microservices Hotel Booking & Management Platform',
    categoryLabel: 'Backend Engineering · Microservices · Full Stack',
    filterCategories: ['Backend', 'Full Stack'],
    featuredRank: 4,
    provenance: 'Original Repository',
    accent: 'violet',
    shortDescription:
      'Production-patterned 8-service Spring Boot 3.4 & Spring Cloud 2024 hotel booking architecture paired with an Angular 21 Material frontend, JWT RBAC security, OpenFeign RPC, and RabbitMQ async notifications.',
    problemStatement:
      'Monolithic booking applications tightly couple inventory, reservations, payments, and email dispatch—making independent scaling, fault isolation, and schema evolution difficult.',
    solutionSummary:
      'Architected 8 decoupled Maven microservices registered with Netflix Eureka behind a centralized Spring Cloud API Gateway (port 8087), communicating synchronously via OpenFeign and asynchronously via RabbitMQ, consumed by an Angular 21 frontend.',
    stack: ['Java 21', 'Spring Boot 3.4', 'Spring Cloud', 'Angular 21', 'TypeScript', 'MySQL', 'JWT', 'Spring Security', 'RabbitMQ', 'Eureka', 'API Gateway', 'OpenFeign', 'Swagger', 'JUnit 5', 'Mockito'],
    features: [
      'Service Discovery (Eureka Server) + centralized Spring Cloud API Gateway (:8087)',
      'JWT authentication, BCrypt password hashing, and Role-Based Access Control (Auth Service)',
      'Independent Hotel, Room, Booking, Payment, and Notification microservices with DB isolation',
      'Inter-service synchronous calls via OpenFeign + async booking notifications via RabbitMQ',
      'Angular 21 Material dark-themed admin & booking UI with HTTP bearer auth interceptor',
      'Comprehensive integration guides, SonarQube configs, and Postman test collection',
    ],
    implementationHighlights: [
      {
        title: '8-Service Spring Cloud Topology',
        points: [
          'Each domain service owns its dedicated MySQL persistence boundary and DTO contracts.',
          'API Gateway enforces unified routing while Auth Service issues signed JWT tokens.',
        ],
      },
      {
        title: 'Angular 21 Frontend & Verification',
        points: [
          'Real-time Angular Material dashboard with 3 management tabs (Hotels, Rooms, Bookings) and reactive validation.',
          'Verified with JUnit 5, Mockito unit tests, and StayFinder_Postman_Collection.json.',
        ],
      },
    ],
    metrics: [
      { label: 'Microservices', value: '8', note: 'Eureka, Gateway + 6 domain services' },
      { label: 'Spring Boot', value: '3.4.0', note: 'Java 21/24 & Spring Cloud 2024.0.0' },
      { label: 'Frontend', value: 'Angular 21', note: 'Angular Material + JWT interceptor' },
      { label: 'Messaging', value: 'RabbitMQ', note: 'Async notification decoupling' },
    ],
    challengesAndLearnings: [
      'Coordinating distributed booking-to-payment-to-room-availability state across independent service boundaries without tight DB coupling.',
      'Configuring CORS, JWT bearer propagation, and proxy routing seamlessly across Angular and Spring Cloud Gateway.',
    ],
    architectureNodes: [
      {
        id: 'sf-angular',
        name: 'Angular 21 Frontend',
        layer: 'Client',
        portOrRuntime: 'Angular 21 · Material',
        responsibility: 'Hotel search, room reservation flow, and admin dashboard with JWT auth interceptor.',
        tech: ['Angular 21', 'TypeScript', 'RxJS', 'jwt-decode'],
        communication: 'HTTPS + Bearer JWT to API Gateway',
        databaseOrStore: 'Browser token storage',
      },
      {
        id: 'sf-gateway',
        name: 'API Gateway',
        layer: 'Gateway',
        portOrRuntime: 'Spring Cloud Gateway :8087',
        responsibility: 'Single entry point handling route predicates, CORS, and load-balanced forwarding via Eureka.',
        tech: ['Spring Cloud Gateway', 'Netty'],
        communication: 'Routes HTTP traffic to downstream services',
        databaseOrStore: 'Stateless route registry',
      },
      {
        id: 'sf-eureka',
        name: 'Eureka Server',
        layer: 'Service',
        portOrRuntime: 'Netflix Eureka :8761',
        responsibility: 'Dynamic service registry and health heartbeat tracking across all 6 domain microservices.',
        tech: ['Spring Cloud Netflix Eureka'],
        communication: 'Service registration & discovery heartbeats',
        databaseOrStore: 'In-memory instance registry',
      },
      {
        id: 'sf-auth',
        name: 'Auth Service',
        layer: 'Service',
        portOrRuntime: 'Spring Security · JWT',
        responsibility: 'User registration, login, BCrypt hashing, RBAC roles, and JWT token issuance.',
        tech: ['Spring Security', 'JWT', 'BCrypt', 'MySQL'],
        communication: 'REST /auth endpoints via Gateway',
        databaseOrStore: 'MySQL (auth_db)',
      },
      {
        id: 'sf-hotel',
        name: 'Hotel Service',
        layer: 'Service',
        portOrRuntime: 'Spring Boot 3.4',
        responsibility: 'Manages hotel catalog, location metadata, amenities, and property listings.',
        tech: ['Spring Web', 'Spring Data JPA', 'MySQL'],
        communication: 'REST & OpenFeign queries from Booking',
        databaseOrStore: 'MySQL (hotel_db)',
      },
      {
        id: 'sf-room',
        name: 'Room Service',
        layer: 'Service',
        portOrRuntime: 'Spring Boot 3.4',
        responsibility: 'Tracks room categories, nightly rates, and live availability locks.',
        tech: ['Spring Web', 'OpenFeign', 'MySQL'],
        communication: 'REST & OpenFeign inventory checks',
        databaseOrStore: 'MySQL (room_db)',
      },
      {
        id: 'sf-booking',
        name: 'Booking Service',
        layer: 'Service',
        portOrRuntime: 'Java 24 · Spring Boot 3.4',
        responsibility: 'Orchestrates reservations, validates room availability, invokes Payment, and publishes events.',
        tech: ['Spring Web', 'OpenFeign', 'RabbitMQ Producer'],
        communication: 'OpenFeign → Hotel/Room/Payment; AMQP → RabbitMQ',
        databaseOrStore: 'MySQL (booking_db)',
      },
      {
        id: 'sf-payment',
        name: 'Payment Service',
        layer: 'Service',
        portOrRuntime: 'Spring Boot 3.4',
        responsibility: 'Processes reservation payment transactions and persists payment status records.',
        tech: ['Spring Web', 'Spring Data JPA', 'MySQL'],
        communication: 'Synchronous OpenFeign RPC from Booking',
        databaseOrStore: 'MySQL (payment_db)',
      },
      {
        id: 'sf-mq',
        name: 'RabbitMQ Broker',
        layer: 'Async',
        portOrRuntime: 'AMQP Message Queue',
        responsibility: 'Decouples booking confirmation from email delivery for resilient async processing.',
        tech: ['RabbitMQ', 'AMQP'],
        communication: 'Async publish/subscribe queue',
        databaseOrStore: 'Durable message queues',
      },
      {
        id: 'sf-notify',
        name: 'Notification Service',
        layer: 'Async',
        portOrRuntime: 'Spring AMQP · Mail',
        responsibility: 'Consumes booking confirmation events from RabbitMQ and dispatches user email alerts.',
        tech: ['Spring Boot', 'RabbitMQ Consumer', 'JavaMail'],
        communication: 'AMQP listener from RabbitMQ',
        databaseOrStore: 'Stateless worker',
      },
    ],
    githubUrl: 'https://github.com/Izumiiiii17/StayFinder',
    repoName: 'StayFinder',
    visualType: 'microservices-mesh',
  },
  {
    slug: 'drunk-driving-detection',
    title: 'Drunk Driving Detection',
    subtitle: 'AI-Based Intoxication Detection with Automatic Car Locking System',
    categoryLabel: 'AI · IoT · Embedded Systems',
    filterCategories: ['IoT', 'AI/ML'],
    featuredRank: 5,
    provenance: 'Hardware / Embedded System',
    accent: 'cyan',
    shortDescription:
      'Real-time embedded vehicle safety system on Raspberry Pi Zero combining alcohol/sensor inference with sub-second relay actuation to prevent impaired ignition.',
    problemStatement:
      'Delayed human intervention or passive warning alarms fail to stop impaired drivers from starting a vehicle once alcohol threshold limits are breached.',
    solutionSummary:
      'Engineered an edge safety pipeline on Raspberry Pi Zero that continuously samples intoxication sensor telemetry, evaluates threshold conditions via Python AI decision logic, and triggers an automatic ignition lock actuator in under 1 second.',
    stack: ['Raspberry Pi Zero', 'Python', 'Artificial Intelligence', 'IoT', 'Embedded Systems', 'GPIO / Relay Control'],
    features: [
      'Continuous sensor polling and noise-filtered threshold evaluation on Raspberry Pi Zero',
      'Sub-second automatic vehicle ignition locking relay activation upon positive detection',
      'Edge-first Python inference requiring zero cloud dependency for critical vehicle safety',
      'Validated across 50+ controlled real-time hardware test cycles',
    ],
    implementationHighlights: [
      {
        title: 'Edge Sensor & Decision Pipeline',
        points: [
          'Captures analog/digital intoxication sensor readings through Raspberry Pi GPIO interfaces.',
          'Runs calibrated Python classification/threshold logic to suppress false ambient triggers.',
        ],
      },
      {
        title: 'Actuator Safety Lock',
        points: [
          'Drives hardware relay control circuit to immobilize ignition within <1 second of positive detection.',
        ],
      },
    ],
    metrics: [
      { label: 'Detection Accuracy', value: '95%', note: 'Resume-reported test accuracy' },
      { label: 'Lock Activation', value: '< 1s', note: 'Sensor trigger to relay lock' },
      { label: 'Real-Time Tests', value: '50+', note: 'Hardware test iterations' },
      { label: 'Controlled Reliability', value: '100%', note: 'Zero lock failures in test suite' },
    ],
    metricsDisclaimer: 'Metrics reflect documented hardware bench & real-time testing results reported on resume.',
    challengesAndLearnings: [
      'Filtering transient sensor warm-up spikes on low-power Raspberry Pi Zero hardware while keeping total actuation latency under 1 second.',
      'Designing fail-safe relay state transitions so vehicle locking behaves deterministically.',
    ],
    architectureNodes: [
      {
        id: 'dd-sensor',
        name: 'Alcohol & Cabin Sensors',
        layer: 'Hardware',
        portOrRuntime: 'MQ-Series / ADC Input',
        responsibility: 'Continuously samples breath/cabin alcohol concentration levels near driver zone.',
        tech: ['Gas Sensor Array', 'ADC Interface'],
        communication: 'Digital/Analog GPIO signal',
        databaseOrStore: 'Real-time stream',
      },
      {
        id: 'dd-pi',
        name: 'Raspberry Pi Zero Controller',
        layer: 'Hardware',
        portOrRuntime: 'Linux · Python Edge Runtime',
        responsibility: 'Filters sensor noise, runs AI classification, and evaluates safety threshold.',
        tech: ['Raspberry Pi Zero', 'Python', 'GPIO'],
        communication: 'Local GPIO polling loop',
        databaseOrStore: 'Edge memory buffer',
      },
      {
        id: 'dd-ai',
        name: 'Intoxication Decision Logic',
        layer: 'AI',
        portOrRuntime: 'Python Inference',
        responsibility: 'Distinguishes true intoxication readings from baseline drift with 95% accuracy.',
        tech: ['Python', 'AI Threshold Model'],
        communication: 'In-memory evaluation',
        databaseOrStore: 'Calibrated model parameters',
      },
      {
        id: 'dd-lock',
        name: 'Vehicle Locking Relay',
        layer: 'Hardware',
        portOrRuntime: 'Actuator Circuit (<1s)',
        responsibility: 'Engages ignition immobilization circuit immediately when intoxication is confirmed.',
        tech: ['Relay Module', 'Vehicle Lock Circuit'],
        communication: 'GPIO high/low trigger (<1s)',
        databaseOrStore: 'Hardware state',
      },
    ],
    visualType: 'iot-safety',
  },
  {
    slug: 'antiquachain',
    title: 'AntiquaChain OpenEnv',
    subtitle: 'Web3 Rare Antique Marketplace & RL Agent Negotiation Environment',
    categoryLabel: 'Web3 · Reinforcement Learning · Full Stack',
    filterCategories: ['AI/ML', 'Full Stack', 'Backend'],
    featuredRank: 6,
    provenance: 'Original Repository',
    accent: 'violet',
    shortDescription:
      'Dual-stack platform combining a Next.js 14 Web3 marketplace (Solidity escrow & provenance contracts, Express + Prisma + Socket.io) with a Meta OpenEnv-compliant FastAPI RL simulation server.',
    problemStatement:
      'Autonomous AI agents lack realistic, deterministic multi-step environments to learn provenance verification, market valuation, and multi-round deal negotiation.',
    solutionSummary:
      'Built AntiquaChain: a full-stack marketplace alongside an OpenEnv-compliant Python FastAPI server (/reset, /step, /state, /tasks) deployed via Docker on Hugging Face Spaces.',
    stack: ['Next.js 14', 'TypeScript', 'Express.js', 'Prisma', 'Socket.io', 'Solidity', 'Python', 'FastAPI', 'OpenEnv', 'Docker'],
    features: [
      'OpenEnv-compliant FastAPI environment simulating provenance checks, pricing, and multi-round bargaining',
      'Solidity smart contracts (ArtifactProvenance.sol & ArtifactEscrow.sol) for on-chain trust',
      'Full-stack Next.js 14 UI (/marketplace, /verify, /analytics, /wallet, /admin) + Express/Prisma backend',
      'Containerized Docker deployment on Hugging Face Spaces (SyedABD/antiquachain)',
    ],
    implementationHighlights: [
      {
        title: 'OpenEnv RL Simulation Server',
        points: [
          'Exposes /health, /tasks, /reset, /step, and /state endpoints with deterministic episode graders.',
          'Models 3 progressive agent workflows: Listing Verification, Optimal Pricing, and Deal Negotiation.',
        ],
      },
      {
        title: 'Marketplace & Smart Contracts',
        points: [
          'Express.js + Prisma ORM + Socket.io real-time backend paired with Solidity escrow contracts.',
        ],
      },
    ],
    metrics: [
      { label: 'RL Workflows', value: '3 Tiers', note: 'Verification, Pricing & Negotiation' },
      { label: 'Smart Contracts', value: '2', note: 'ArtifactProvenance & ArtifactEscrow' },
      { label: 'Deployment', value: 'HF Spaces', note: 'Docker SDK port 7860' },
      { label: 'App Routes', value: '8+', note: 'Marketplace, Verify, Analytics, Wallet' },
    ],
    challengesAndLearnings: [
      'Designing dense intermediate reward shaping for multi-round bargaining episodes so RL agents converge cleanly.',
      'Aligning Solidity escrow lifecycle states with off-chain Prisma database records and Socket.io updates.',
    ],
    architectureNodes: [
      {
        id: 'ac-next',
        name: 'Next.js 14 Marketplace',
        layer: 'Client',
        portOrRuntime: 'Next.js 14 · Radix UI',
        responsibility: 'Renders marketplace, provenance verification, auction analytics, and wallet views.',
        tech: ['Next.js 14', 'TypeScript', 'Framer Motion'],
        communication: 'HTTP REST & WebSockets',
        databaseOrStore: 'Client cache',
      },
      {
        id: 'ac-express',
        name: 'Express + Prisma API',
        layer: 'Service',
        portOrRuntime: 'Node.js · Socket.io',
        responsibility: 'Handles JWT auth, listing CRUD, and real-time bidding events via Socket.io.',
        tech: ['Express.js', 'Prisma', 'Socket.io'],
        communication: 'REST & Socket.io',
        databaseOrStore: 'Prisma DB',
      },
      {
        id: 'ac-sol',
        name: 'Solidity Contracts',
        layer: 'Data',
        portOrRuntime: 'EVM · Solidity',
        responsibility: 'Enforces immutable artifact provenance and escrow settlement rules.',
        tech: ['ArtifactProvenance.sol', 'ArtifactEscrow.sol'],
        communication: 'Web3 RPC transactions',
        databaseOrStore: 'On-chain state',
      },
      {
        id: 'ac-rl',
        name: 'OpenEnv FastAPI Server',
        layer: 'AI',
        portOrRuntime: 'Python · FastAPI :7860',
        responsibility: 'Runs episodic RL simulations (/reset, /step, /state) for agent benchmarking.',
        tech: ['FastAPI', 'OpenEnv', 'Pydantic'],
        communication: 'OpenEnv HTTP API',
        databaseOrStore: 'Episode state manager',
      },
    ],
    githubUrl: 'https://github.com/Izumiiiii17/antiquachain',
    repoName: 'antiquachain',
    liveUrl: 'https://huggingface.co/spaces/SyedABD/antiquachain',
    visualType: 'web3-rl',
  },
  {
    slug: 'borgir',
    title: 'Borgir',
    subtitle: 'Modern Food Ordering Web Application',
    categoryLabel: 'Frontend Engineering · UI/UX',
    filterCategories: ['Full Stack'],
    featuredRank: 7,
    provenance: 'Original Repository',
    accent: 'cyan',
    shortDescription:
      'Responsive food discovery and ordering SPA built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion—featuring restaurant browsing, menu filtering, live cart state, and theme switching.',
    problemStatement:
      'Food delivery interfaces require snappy client-side filtering, frictionless cart adjustments, and responsive layout clarity across mobile and desktop viewports.',
    solutionSummary:
      'Implemented a modular React + TypeScript application with dedicated RestaurantCard and MenuItem components, React Context state for Cart and Theme persistence, and animated page transitions.',
    stack: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Lucide Icons'],
    features: [
      'Restaurant discovery catalog (Restaurants.tsx) and detailed menu view (RestaurantDetails.tsx)',
      'Interactive shopping cart managed via React Context (CartContext.tsx)',
      'Dark/Light theme toggle persisted via custom useTheme hook',
      'Client-side Login & Signup route flows with responsive navigation bar',
    ],
    implementationHighlights: [
      {
        title: 'Component & State Architecture',
        points: [
          'Verified in src/context/CartContext.tsx and src/context/AuthContext.tsx for clean client-side state management.',
          'Styled with Tailwind CSS and animated via Framer Motion 11.',
        ],
      },
    ],
    metrics: [
      { label: 'Deployment', value: 'Vercel', note: 'Live at borgir-theta.vercel.app' },
      { label: 'Core Pages', value: '5 Routes', note: 'Restaurants, Details, Cart, Login, Signup' },
      { label: 'UI Stack', value: 'React 18 + TS', note: 'Vite + Tailwind CSS' },
    ],
    challengesAndLearnings: [
      'Keeping cart item quantities, subtotals, and theme state synchronized cleanly across route transitions using lightweight Context providers.',
    ],
    architectureNodes: [
      {
        id: 'bg-router',
        name: 'React Router SPA',
        layer: 'Client',
        portOrRuntime: 'Vite · React 18 · TS',
        responsibility: 'Routes between Hero, Restaurants directory, RestaurantDetails, Cart, and Auth views.',
        tech: ['React Router v6', 'Tailwind CSS', 'Framer Motion'],
        communication: 'Client-side routing',
        databaseOrStore: 'SPA memory',
      },
      {
        id: 'bg-ctx',
        name: 'Cart & Theme Contexts',
        layer: 'Service',
        portOrRuntime: 'React Context API',
        responsibility: 'Manages add/remove/quantity cart mutations, auth UI state, and theme preferences.',
        tech: ['CartContext', 'AuthContext', 'useTheme'],
        communication: 'React hooks subscriptions',
        databaseOrStore: 'Local client state',
      },
    ],
    githubUrl: 'https://github.com/Izumiiiii17/Borgir',
    repoName: 'Borgir',
    liveUrl: 'https://borgir-theta.vercel.app',
    visualType: 'food-ordering',
  },
  {
    slug: 'soft-computing',
    title: 'ICU Patient Risk Assessment',
    subtitle: 'Hybrid Neuro-Fuzzy Clinical Risk Classification System',
    categoryLabel: 'AI / Soft Computing · Healthcare',
    filterCategories: ['AI/ML', 'Data Science'],
    featuredRank: 8,
    provenance: 'Original Repository',
    accent: 'violet',
    shortDescription:
      'Hybrid Soft Computing system combining a 20-rule Mamdani Fuzzy Logic inference engine with a scikit-learn MLP Artificial Neural Network to classify ICU patient risk across 5 vital signs.',
    problemStatement:
      'Clinical vital signs carry inherent uncertainty and boundary ambiguity where rigid binary thresholds fail to reflect continuous patient deterioration.',
    solutionSummary:
      'Combined fuzzy membership functions (scikit-fuzzy) to compute an interpretable continuous risk score (0–100) with a trained MLP classifier (scikit-learn) categorizing patients into 4 clinical risk levels inside a Streamlit dashboard.',
    stack: ['Python', 'Streamlit', 'scikit-fuzzy', 'scikit-learn', 'NumPy', 'Matplotlib', 'NetworkX', 'Joblib'],
    features: [
      'Mamdani-type Fuzzy Inference Engine with 20 clinical rules across 5 vital signs',
      'MLP Artificial Neural Network trained on vitals + fuzzy score for 4-class risk stratification',
      'Real-time vital contribution plots and fuzzy membership visualizations',
      'Automatic model persistence via Joblib (model.pkl & scaler.pkl)',
    ],
    implementationHighlights: [
      {
        title: 'Two-Stage Neuro-Fuzzy Pipeline',
        points: [
          'fuzzy_module.py computes continuous risk scores and renders membership function curves.',
          'ann_module.py trains and runs the scaled MLP classifier combining raw vitals with fuzzy risk output.',
        ],
      },
    ],
    metrics: [
      { label: 'Fuzzy Rules', value: '20 Rules', note: 'Mamdani inference engine' },
      { label: 'Input Vitals', value: '5 Signals', note: 'HR, BP, Temp, SpO2, Resp Rate' },
      { label: 'Output Classes', value: '4 Tiers', note: 'ANN risk stratification' },
    ],
    challengesAndLearnings: [
      'Balancing interpretable clinical fuzzy rule membership boundaries with downstream ANN generalization.',
    ],
    architectureNodes: [
      {
        id: 'sc-ui',
        name: 'Streamlit Clinical UI',
        layer: 'Client',
        portOrRuntime: 'Streamlit Web App',
        responsibility: 'Collects 5 patient vital signs and displays membership curves & risk classification.',
        tech: ['Streamlit', 'Matplotlib', 'NetworkX'],
        communication: 'Local Python session',
        databaseOrStore: 'Session state',
      },
      {
        id: 'sc-fuzzy',
        name: 'Mamdani Fuzzy Engine',
        layer: 'AI',
        portOrRuntime: 'scikit-fuzzy · 20 Rules',
        responsibility: 'Maps crisp vital readings into fuzzy membership sets and computes 0–100 fuzzy risk score.',
        tech: ['scikit-fuzzy', 'NumPy'],
        communication: 'Python function pipeline',
        databaseOrStore: 'Rule base',
      },
      {
        id: 'sc-ann',
        name: 'MLP ANN Classifier',
        layer: 'AI',
        portOrRuntime: 'scikit-learn · Joblib',
        responsibility: 'Combines 5 vitals + fuzzy score to predict 4 final ICU risk categories.',
        tech: ['scikit-learn', 'model.pkl', 'scaler.pkl'],
        communication: 'Serialized model inference',
        databaseOrStore: 'Joblib artifacts',
      },
    ],
    githubUrl: 'https://github.com/Izumiiiii17/Soft-Computing',
    repoName: 'Soft-Computing',
    visualType: 'neuro-fuzzy',
  },
  {
    slug: 'blogging-website',
    title: 'Blogging Website',
    subtitle: 'Multi-Hub Editorial Content & Writing Interface',
    categoryLabel: 'Frontend UI · Web Design',
    filterCategories: ['Full Stack'],
    featuredRank: 9,
    provenance: 'Original Repository',
    accent: 'cyan',
    shortDescription:
      'Static multi-page editorial blog interface bundled with Parcel, featuring category content hubs (Tech, Fitness & Health, Food, Money), article reading views, and a dedicated post-writing layout.',
    problemStatement:
      'Multi-category editorial publications need distinct visual typography and clean navigation across specialized topic hubs without cluttering the reading experience.',
    solutionSummary:
      'Crafted a semantic multi-page HTML5/CSS3 editorial design system (Koulen, Khand, Lexend, Lato typography) bundled with Parcel across dedicated hub templates, article pages, and a writing view.',
    stack: ['HTML5', 'CSS3', 'Parcel', 'Google Fonts'],
    features: [
      '4 dedicated category hubs: Tech Hub, Fitness & Health Hub, Food Hub, and Money Hub',
      'Dedicated article reading template (blog-page.html) and writer interface layout (blog-page-write.html)',
      'Parcel bundler workflow for static HTML/CSS asset compilation',
    ],
    implementationHighlights: [
      {
        title: 'Repository Verification Note',
        points: [
          'Inspected all 18 files in repository: pure static multi-page HTML/CSS frontend bundled via Parcel.',
          'Includes reader and writer UI templates; intentionally documented without fabricated backend auth or DB claims.',
        ],
      },
    ],
    metrics: [
      { label: 'Topic Hubs', value: '4 Hubs', note: 'Tech, Fitness & Health, Food, Money' },
      { label: 'Templates', value: '7 Pages', note: 'Home, Reader, Writer + 4 Hubs' },
      { label: 'Bundler', value: 'Parcel 2.7', note: 'Static multi-page build' },
    ],
    challengesAndLearnings: [
      'Maintaining consistent global grid tokens across 7 distinct HTML/CSS stylesheets while preserving hub-specific editorial character.',
    ],
    architectureNodes: [
      {
        id: 'bl-parcel',
        name: 'Parcel Multi-Page Build',
        layer: 'Client',
        portOrRuntime: 'HTML5 · CSS3 · Parcel',
        responsibility: 'Compiles and serves 7 static editorial pages and shared global.css tokens.',
        tech: ['HTML5', 'CSS3', 'Parcel'],
        communication: 'Static page navigation',
        databaseOrStore: 'Static markup',
      },
    ],
    githubUrl: 'https://github.com/Izumiiiii17/Blogging-website',
    repoName: 'Blogging-website',
    visualType: 'editorial-blog',
  },
];

export const FEATURED_PROJECT_SLUGS = [
  'quantaweather',
  'nutriguide',
  'greenhouse-gas',
  'stayfinder',
  'drunk-driving-detection',
  'borgir',
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsByTech(projectSlugs: string[]): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => projectSlugs.includes(p.slug));
}
