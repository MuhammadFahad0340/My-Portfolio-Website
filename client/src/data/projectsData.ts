export interface Project {
  id: string;
  title: string;
  category: string;
  image?: string;
  link?: string;
  overview: string;
  features: string[];
  technologies: string[];
  challenges: string;
  standOut: string;
}

export const projectsData: Project[] = [
  {
    id: 'ai-humanizer-ios',
    title: 'AI Humanizer — AI-Powered Text Suite',
    category: 'iOS',
    image: '/projects/project_ai_humanizer.jpg',
    overview: 'Production 5-in-1 native iOS text tool suite built at Dzine Media featuring an AI humanizer, AI detector, plagiarism checker, grammar checker, and real-time scoring with color-coded highlighting.',
    features: [
      '5-in-1 suite: Humanizer, AI Detector, Plagiarism & Grammar Checker',
      'Apple Vision OCR for live document scanning',
      'PDF, TXT, and CSV document import',
      'Custom SwiftUI circular ring charts and color-coded highlighting',
      'iPad-specific adaptive layout scaling',
      'Core Data persistence & StoreKit 2 subscription paywall'
    ],
    technologies: ['Swift', 'SwiftUI', 'Apple Vision', 'Core Data', 'StoreKit 2', 'MVVM'],
    challenges: 'Maintaining 60fps UI responsiveness while running real-time text scoring, live OCR document scanning, and adaptive iPad layouts.',
    standOut: 'A shipped production iOS app combining Apple Vision OCR, custom SwiftUI data visualizations, and full StoreKit 2 monetization.'
  },
  {
    id: 'alive-checker-ios',
    title: 'AliveChecker — Personal Safety Check-In App',
    category: 'iOS',
    image: '/projects/project_alive_checker.jpg',
    overview: 'Native iOS personal safety app with a configurable check-in timer, grace period, and escalating local notifications. Missed check-ins automatically trigger an SOS flow to trusted contacts.',
    features: [
      'Check-in timer with grace period and escalating local notifications',
      'Automated SOS flow to trusted contacts via MessageUI',
      'Native contact picker with Core Data storage',
      'StoreKit 2 subscription paywall with yearly and weekly tiers',
      'Multi-language localization including RTL support'
    ],
    technologies: ['Swift', 'SwiftUI', 'Core Data', 'MessageUI', 'UserNotifications', 'StoreKit 2'],
    challenges: 'Designing reliable escalating notification schedules and seamless UIKit-to-SwiftUI bridging for native contacts and SOS messaging.',
    standOut: 'Combines critical-path personal safety UX, native iOS frameworks, and full localization tooling in a shipped App Store product.'
  },
  {
    id: 'gps-map-camera-ios',
    title: 'GPS Map Camera — Geo-Stamped Field Camera Utility',
    category: 'iOS',
    image: '/projects/project_gps_camera.jpg',
    overview: 'Custom native iOS camera built on AVCaptureSession with live GPS, address, weather, and timestamp stamping tailored for real-estate and field survey professionals.',
    features: [
      'Custom camera built on AVCaptureSession',
      'Live GPS coordinates, reverse-geocoded address, weather & timestamp stamping',
      'Non-destructive photo editing workflow',
      '12+ customizable geo-stamp templates',
      'Multiple MapKit overlay modes with OpenWeatherMap & URLSession'
    ],
    technologies: ['Swift', 'SwiftUI', 'AVCaptureSession', 'CoreLocation', 'MapKit', 'URLSession'],
    challenges: 'Compositing live MapKit overlays, real-time GPS/weather telemetry, and high-resolution camera capture without frame drops.',
    standOut: 'A specialized field-utility iOS app showcasing deep mastery of AVFoundation, CoreLocation, and MapKit.'
  },
  {
    id: 'ai-music-generator-ios',
    title: 'AI Music Generator — AI-Powered Music Creation App',
    category: 'iOS',
    image: '/projects/project_ai_music.jpg',
    overview: 'Native iOS AI music creation app featuring non-blocking async polling against a backend AI generation API, a custom AVPlayer audio player with real-time scrubbing, and a Firebase-backed preset track library.',
    features: [
      'Async/await polling against backend AI generation API without blocking UI',
      'Custom AVPlayer-based audio player with real-time scrubbing',
      'Firebase-backed preset track library',
      'Native file sharing via UIActivityViewController'
    ],
    technologies: ['Swift', 'SwiftUI', 'AVFoundation', 'Firebase', 'URLSession', 'async/await'],
    challenges: 'Keeping media playback and background generation status polling completely fluid at 60fps using @MainActor structured concurrency.',
    standOut: 'Demonstrates end-to-end audio engineering with AVFoundation alongside modern Swift concurrency and Firebase.'
  },
  {
    id: 'fasting-tracker-ios',
    title: 'Fasting Tracker & Timer + AI Detector',
    category: 'iOS',
    image: '/projects/project_fasting_tracker.jpg',
    overview: 'Zero-dependency intermittent fasting iOS app with a circular progress timer, customizable schedules (14:10, 16:8, 20:4), and weekly/monthly stats charts, alongside an AI Detector companion app with 14-language localization.',
    features: [
      'Zero-dependency intermittent fasting timer with circular progress ring',
      'Customizable fasting schedules (14:10, 16:8, 20:4)',
      'Weekly and monthly SwiftUI statistics charts',
      'Companion AI Detector app with 14-language localization & Pro/Free paywall'
    ],
    technologies: ['Swift', 'SwiftUI', 'Core Data', 'AppStorage', 'StoreKit 2'],
    challenges: 'Delivering lightweight, zero-dependency persistence and deep 14-language localization (including RTL Arabic) backed by custom Python string-extraction tooling.',
    standOut: 'Showcases clean SwiftUI architecture, custom charting, and production-grade multi-language localization.'
  },
  {
    id: 'law-firm-platform',
    title: 'M&H Advocates & Corporate Consultants Platform',
    category: 'Full Stack',
    image: '/projects/project_law_firm.jpeg',
    link: 'https://law-site-theta.vercel.app/',
    overview: 'Developed during an internship at Al-Raheem Technologies, this production-ready law firm platform was built from scratch to manage legal services, client intake, appointment scheduling, and secure form handling. The platform focused on creating a professional, scalable, and secure digital experience for legal clients and administrators.',
    features: [
      'Case management system',
      '10+ legal service intake forms',
      'Appointment scheduling with Calendly',
      'Firebase Authentication with Google OAuth',
      'Email verification system',
      'Secure Supabase PostgreSQL integration',
      'Row Level Security (RLS)',
      'Automated email notifications using EmailJS',
      'CI/CD deployment pipeline with GitHub Actions'
    ],
    technologies: ['React.js', 'Next.js', 'Firebase Authentication', 'Supabase', 'PostgreSQL', 'EmailJS', 'GitHub Actions', 'Vercel'],
    challenges: 'This project required integrating multiple services into one cohesive production system while ensuring security, scalability, and smooth user experience.',
    standOut: 'This is a real-world production project developed during a professional internship. It demonstrates practical industry-level experience in authentication, databases, deployment, CI/CD, and scalable web application architecture.'
  },
  {
    id: 'presence-plus',
    title: 'Presence+ — Enhanced Bluetooth Attendance',
    category: 'Mobile / AI',
    image: '/projects/project_presence.png',
    link: 'https://presence-plus-six.vercel.app/',
    overview: 'Presence+ is a smart attendance management system designed to automate classroom attendance using Bluetooth-based proximity detection and real-time synchronization. The application provides separate interfaces for teachers and students, making attendance management fast, secure, and efficient.',
    features: [
      'Bluetooth-based automatic attendance marking',
      'Separate teacher and student dashboards',
      'Real-time attendance synchronization',
      'Session-based attendance management',
      'Attendance analytics and reporting',
      'Live classroom tracking',
      'Firebase integration for real-time updates',
      'Secure authentication and role management',
      'MVVM architecture implementation in Flutter'
    ],
    technologies: ['Flutter', 'Dart', 'Firebase', 'Bluetooth Low Energy (BLE)', 'MVVM Architecture', 'Real-time Database Synchronization'],
    challenges: 'One of the biggest challenges was implementing stable Bluetooth communication and ensuring reliable synchronization between multiple devices in real-time. The system also required efficient handling of device discovery, attendance verification, and session management without causing delays or duplicate entries.',
    standOut: 'This project combines mobile development, Bluetooth communication, real-time databases, and scalable architecture into a single production-style application. It demonstrates strong problem-solving skills in mobile engineering and real-time systems.'
  },
  {
    id: 'blogging-platform',
    title: 'Blogging Platform',
    category: 'Full Stack',
    image: '/projects/project_blog.png',
    overview: 'The Blogging Platform is a full-stack web application developed for content creation and management. The platform includes secure authentication, role-based access control, and a complete CRUD system for managing blogs and user interactions.',
    features: [
      'JWT-based authentication',
      'Admin dashboard',
      'Full CRUD blog management',
      'User authentication and authorization',
      'Secure backend APIs',
      'MySQL database integration',
      'Responsive UI design',
      'Dynamic content management'
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'JWT Authentication', 'HTML/CSS', 'JavaScript'],
    challenges: 'The project required implementing secure authentication and authorization while maintaining a smooth user experience. Database relationships and API handling were optimized for scalability and maintainability.',
    standOut: 'This project demonstrates backend engineering skills, authentication systems, database management, and full-stack web development experience.'
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Landing Page',
    category: 'Web App',
    image: '/projects/project_marketing.png',
    link: 'https://digital-marketing-h9qxrx6ze-muhammad-fahads-projects-e373b84d.vercel.app/',
    overview: 'This project is a modern and highly interactive digital marketing landing page developed to deliver an engaging user experience with clean animations and reusable UI components. The landing page focuses on performance, responsiveness, and modern frontend design principles.',
    features: [
      'Modern responsive UI design',
      'Smooth animations and transitions',
      'Reusable component architecture',
      'Mobile-first layout',
      'Optimized performance',
      'Interactive user experience',
      'Clean and scalable frontend structure'
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React.js'],
    challenges: 'The main challenge was balancing advanced animations and visual effects while maintaining strong performance and responsiveness across devices.',
    standOut: 'This project highlights frontend development expertise, UI/UX understanding, and experience building scalable modern web interfaces using industry-standard technologies.'
  },
  {
    id: 'smart-image-enhancer',
    title: 'Smart Image Enhancer',
    category: 'Mobile / AI',
    image: '/projects/project_enhancer.png',
    overview: 'Smart Image Enhancer is an AI-powered mobile application designed to improve image quality using deep learning-based super-resolution techniques. The application allows users to upload low-quality or blurry images and enhance them using ESRGAN-based AI models.',
    features: [
      'AI-powered image enhancement',
      'Super-resolution image processing',
      'Real-time image processing updates using WebSockets',
      'Firebase storage integration',
      'Mobile-first responsive UI',
      'Fast image upload and download workflow',
      'Backend processing with Flask APIs'
    ],
    technologies: ['Flutter', 'Dart', 'Python', 'Flask', 'ESRGAN', 'WebSockets', 'Firebase Storage'],
    challenges: 'The major challenge in this project was handling heavy AI image processing while maintaining a smooth user experience on mobile devices. WebSockets were implemented to provide live processing updates and reduce perceived waiting time for users.',
    standOut: 'This project showcases the integration of AI models with modern mobile app development. It demonstrates practical implementation of deep learning, backend APIs, and real-time communication in a user-focused application.'
  },
  {
    id: 'car-damage-detection',
    title: 'Car Damage Detection System',
    category: 'AI / Machine Learning',
    image: '/projects/project_car_damage.png',
    overview: 'Car Damage Detection is a computer vision-based application developed to automatically detect vehicle damage using machine learning and object detection techniques. The project uses YOLO-based detection models to identify scratches, dents, and damaged areas from uploaded vehicle images.',
    features: [
      'Automated car damage detection',
      'YOLO-based object detection pipeline',
      'Damage localization and highlighting',
      'Web-based upload interface',
      'Image processing and analysis',
      'Machine learning model integration',
      'Fast inference and result generation'
    ],
    technologies: ['Python', 'YOLO', 'OpenCV', 'Machine Learning', 'Flask', 'HTML/CSS/JavaScript'],
    challenges: 'The main challenge was training and integrating the object detection model to accurately identify different types of vehicle damage under varying lighting and image conditions.',
    standOut: 'This project demonstrates practical application of AI and computer vision in real-world automotive inspection scenarios. It highlights experience with machine learning pipelines, image processing, and AI deployment.'
  }
];
