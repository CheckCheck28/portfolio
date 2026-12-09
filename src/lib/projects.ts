export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
  // True while a project page is just a placeholder: shows a "coming soon" note and is hidden from search engines.
  placeholder?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    slug: 'cyclone-forecast-lab',
    title: 'Cyclone Forecast Lab',
    type: 'Machine learning and forecasting web app',
    role: 'Problem framing, modelling and evaluation',
    tech: ['Python', 'XGBoost', 'Scikit-Learn', 'JavaScript', 'Leaflet', 'Chart.js', 'NOAA IBTrACS'],
    description:
      'Machine-learning forecasts of tropical cyclone track and intensity, 6 to 72 hours ahead, for all seven ocean basins. It began as a Smart India Hackathon idea and grew into a head-to-head benchmark of 15+ models with an app that runs in the browser.',
    overview:
      "Cyclone Forecast Lab started as my Smart India Hackathon entry: Atlantic-only notebooks that tried to predict where a cyclone would go next. I kept working on it after the hackathon and changed its direction. Instead of one model for one basin, it now asks which kind of model forecasts cyclone track and intensity best in every ocean basin, and how much better that is than assuming the storm simply keeps doing what it is doing. I grew up on the Odisha coast, so the answer matters to me.",
    architecture:
      "The pipeline reads NOAA's IBTrACS archive (v04r01, 1980 to present) and cleans it into regular 6-hour segments. It then builds 28 shared features for every storm fix: dateline-safe longitude, basin and season, 6, 12 and 24 hour motion and intensity trends, and a historical potential-intensity proxy. Every model predicts the same three targets, east and north displacement in kilometres and wind change in knots, directly at 6, 12, 18, 24, 36, 48, 60 and 72 hours instead of rolling one forecast into the next. The trained models are exported as JSON, so the web app runs them in JavaScript with no server.",
    implementation:
      "Two decisions mattered most. First, evaluation is leakage-safe: storms are split chronologically (train up to 2011, tune 2012 to 2015, test 2016 onward), so no model sees a storm from its test years. Second, the targets are residuals from constant-velocity extrapolation, which makes persistence the baseline every model has to beat. On the unseen test years, XGBoost cuts 48-hour track error by 18% against that baseline. Because the app re-implements the models in JavaScript, a built-in self-test compares its predictions with Python's for every exported model.",
    stats: [
      { value: '18%', label: 'Lower 48-hour track error than persistence' },
      { value: '7', label: 'Ocean basins covered' },
      { value: '15+', label: 'Models benchmarked on the same storms' },
    ],
    myRole: [
      'Changed the project from an Atlantic-only hackathon prototype into a global benchmark of 15+ models, each scored against a persistence baseline.',
      'Chose the data, the 28 features and the chronological train, tune and test split, and iterated on the models after each round of results.',
      'Compared tree ensembles, boosting and neural networks on post-2016 storms, scoring track error in km and wind error in kt by basin, month and lead time.',
      'Shipped a serverless web app with forecasts, historical backtests and interactive accuracy statistics, with the trained models running directly in the browser.',
    ],
    images: [
      '/Projects/cyclone-forecast-lab/1.webp',
      '/Projects/cyclone-forecast-lab/2.webp',
    ],
    hoverImage: '/Projects/cyclone-forecast-lab/1.webp',
    github: 'https://github.com/CheckCheck28/cyclone-forecast-lab',
    liveUrl: 'https://checkcheck28.github.io/cyclone-forecast-lab/',
  },
  {
    id: 2,
    slug: 'network-intrusion-detection',
    title: 'Network Intrusion Detection System',
    type: 'Machine learning and cybersecurity',
    role: 'End-to-end classification pipeline',
    tech: ['Python', 'Scikit-Learn', 'LightGBM', 'Pandas', 'CIC-IoT-2023'],
    description:
      'A classifier that tells malicious network traffic from benign traffic in the CIC-IoT dataset. It reached 99.4% accuracy on heavily imbalanced data and took second place at Epoch, the IEEE Student Branch machine learning hackathon at NIT Durgapur.',
    overview:
      'I built this for Epoch, the machine learning hackathon hosted by the IEEE Student Branch at NIT Durgapur, where it finished as runner-up. The job is to look at records of network traffic from IoT devices and identify which ones are intrusions and which are benign. The catch is that attack traffic is not evenly spread: some kinds are common and some are rare, so a high headline score can hide a lot of misses.',
    architecture:
      'The work is split across four notebooks, Phase 1 to Phase 4, that take the raw CIC-IoT records through to a saved LightGBM model. A small Python app, app.py, sits alongside the model, and the slides I presented at Epoch are in the repository too.',
    implementation:
      'Accuracy alone is misleading on this data. A model can score 99.4% overall and still miss rare attack types, so I also tracked Macro F1, which gives every class equal weight. It came out at 0.72, a more honest picture of how well the minority classes are detected, and it is the number that shows where the model still has limits.',
    stats: [
      { value: '99.4%', label: 'Overall accuracy' },
      { value: '0.72', label: 'Macro F1 across classes' },
      { value: '2nd', label: 'Place at the Epoch hackathon' },
    ],
    myRole: [
      'Built the end-to-end classification pipeline on the CIC-IoT dataset, from raw traffic records to a saved LightGBM model.',
      'Scored the model with Macro F1 as well as accuracy, so rare attack classes were not hidden behind the majority class.',
      'Reached 99.4% overall accuracy and a 0.72 Macro F1 on the imbalanced data.',
      'Presented the project at Epoch and finished as runner-up.',
    ],
    images: [
      '/Projects/network-intrusion-detection/1.webp',
      '/Projects/network-intrusion-detection/2.webp',
    ],
    hoverImage: '/Projects/network-intrusion-detection/1.webp',
    github: 'https://github.com/CheckCheck28/Network-Intrusion-detection-system',
    liveUrl: '',
  },
  {
    id: 3,
    slug: 'impact-lab',
    title: 'IMPACT Lab',
    type: 'Research internship, IIT Patna',
    role: 'Research intern',
    tech: [],
    description:
      'A research internship at the IMPACT Lab at IIT Patna, running through 2026-27. The full write-up is coming soon.',
    overview: '',
    architecture: '',
    implementation: '',
    stats: [],
    myRole: [],
    images: ['/Projects/impact-lab/1.webp'],
    hoverImage: '/Projects/impact-lab/1.webp',
    github: '',
    liveUrl: '',
    placeholder: true,
  },
];
export function getAllProjects(): Project[] {
  return projects;
}
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  const next = projects[(idx + 1) % projects.length];
  // With only two projects, "previous" would point at the same page as "next".
  if (projects.length < 3) return { next };
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next,
  };
}
