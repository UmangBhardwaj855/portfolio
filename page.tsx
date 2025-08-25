'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Home() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hulkMode, setHulkMode] = useState(false);
  const [powerLevel, setPowerLevel] = useState(0);
  const [readingTime, setReadingTime] = useState(0);
  const [isDestroying, setIsDestroying] = useState(false);
  const [showExplosion, setShowExplosion] = useState(false);
  const [isReviving, setIsReviving] = useState(false);
  const [showCharacters, setShowCharacters] = useState(false);

  // Dynamic Charismatic Content for Umang
  const umangTitles = {
    normal: [
      'UMANG\'S TECH EMPIRE',
      'THE UMANG EXPERIENCE', 
      'POWERED BY UMANG',
      'UMANG\'S INNOVATION LAB',
      'DIGITAL WIZARD UMANG'
    ],
    hulk: [
      'UMANG SMASH CODE',
      'THE INCREDIBLE UMANG',
      'UMANG\'S POWER MODE',
      'UNSTOPPABLE UMANG',
      'UMANG THE CODE DESTROYER'
    ]
  };

  const charismaticSlogans = [
    '🚀 Where Code Meets Charisma',
    '⚡ Transforming Ideas into Digital Reality',
    '🌟 Your Next Tech Superhero',
    '💡 Crafting Tomorrow\'s Solutions Today',
    '🎯 Elite Developer • Charismatic Leader • Problem Solver'
  ];

  const getCurrentTitle = (section: string) => {
    const titles = hulkMode ? umangTitles.hulk : umangTitles.normal;
    const hash = section.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    return titles[hash % titles.length];
  };

  const getRandomSlogan = () => {
    const currentTime = Math.floor(Date.now() / 5000); // Changes every 5 seconds
    return charismaticSlogans[currentTime % charismaticSlogans.length];
  };

  useEffect(() => {
    setIsLoaded(true);
    
    // Reading time tracker - movie sequence after 3 minutes
    const readingTimer = setInterval(() => {
      setReadingTime(prev => prev + 1);
      
      // After 45 seconds, start the movie sequence
      if (readingTime === 30) {
        console.log("🎬 WARNING!");
        startMovieSequence();
      }
    }, 1000);

    // Power level animation
    const powerInterval = setInterval(() => {
      setPowerLevel(prev => (prev + 10) % 100);
    }, 300);
    
    // Regular Hulk mode toggle (before movie sequence)
    const hulkInterval = setInterval(() => {
      if (!isDestroying && !isReviving) {
        setHulkMode(prev => !prev);
      }
    }, 8000);
    
    return () => {
      clearInterval(readingTimer);
      clearInterval(powerInterval);
      clearInterval(hulkInterval);
    };
  }, [readingTime, isDestroying, isReviving]);

  // Epic Movie Sequence
  const startMovieSequence = async () => {
    // Phase 1: Hulk goes berserk and destroys everything
    setIsDestroying(true);
    setHulkMode(true);
    setShowExplosion(true);
    
    // Destruction phase for 5 seconds
    setTimeout(() => {
      setShowExplosion(false);
      // Phase 2: Everything goes dark (3 seconds)
      setTimeout(() => {
        setIsDestroying(false);
        setIsReviving(true);
        setShowCharacters(true);
        
        // Phase 3: Hero revival with characters (8 seconds)
        setTimeout(() => {
          setIsReviving(false);
          setHulkMode(false);
          setShowCharacters(false);
        }, 8000);
      }, 3000);
    }, 5000);
  };

  const skills = [
    // Core Programming
    'Java', 'JavaScript', 'TypeScript', 'Python',
    // Frameworks & Libraries
    'Spring Boot', 'React', 'Angular', 'Node.js', 'Next.js',
    // Cloud & Infrastructure
    'AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes',
    // Databases
    'PostgreSQL', 'MongoDB', 'DynamoDB', 'Redis', 'MySQL',
    // DevOps & Tools
    'CI/CD', 'Jenkins', 'Git', 'Maven', 'Gradle',
    // Architecture & Patterns
    'Microservices', 'REST APIs', 'GraphQL', 'Event-Driven',
    // Messaging & Streaming
    'Apache Kafka', 'RabbitMQ', 'Amazon SQS',
    // Monitoring & Testing
    'JUnit', 'Jest', 'Prometheus', 'Grafana', 'ELK Stack'
  ];

  const experiences = [
    {
      title: "Software Engineer",
      company: "NICE CXOne",
      location: "Gurugram, India",
      duration: "Feb 2025 - Present",
      type: "Enterprise SaaS",
      highlights: [
        "🚀 Architected high-throughput API gateways processing 10M+ requests/day with 99.9% uptime",
        "⚡ Optimized system latency by 40% using AWS Lambda, DynamoDB, and Redis caching strategies",
        "🤖 Integrated Generative AI-powered chatbots increasing customer engagement by 40%",
        "☁️ Built cloud-native microservices architecture supporting Fortune 500 clients",
        "📊 Implemented real-time analytics pipelines processing TB+ data daily"
      ],
      technologies: ["Java", "Spring Boot", "AWS", "DynamoDB", "Redis", "Lambda", "Gen AI"]
    },
    {
      title: "Project Engineer",
      company: "Wipro Limited",
      location: "Bengaluru, India", 
      duration: "Sept 2022 - Feb 2025",
      type: "Global Technology Services",
      highlights: [
        "💰 Developed enterprise payment processing engine handling $10M+ daily transactions",
        "📈 Built real-time energy monitoring dashboards with ReactJS & Angular serving 100K+ users",
        "🔧 Enhanced data processing pipelines increasing throughput by 4x using optimization techniques",
        "🌐 Delivered scalable web applications for global clients across multiple time zones",
        "🛡️ Implemented security protocols ensuring PCI DSS compliance for financial systems"
      ],
      technologies: ["Java", "React", "Angular", "Spring Boot", "PostgreSQL", "Microservices"]
    },
    {
      title: "Application Development Analyst",
      company: "Accenture",
      location: "Mumbai, India",
      duration: "July 2022 - Sept 2022",
      type: "Digital Transformation",
      highlights: [
        "🏗️ Designed scalable backend systems using Java and Spring Boot for enterprise clients",
        "⚡ Improved application performance by 20% through code optimization and caching",
        "🔄 Implemented CI/CD pipelines reducing deployment time by 60%",
        "📱 Developed RESTful APIs serving mobile and web applications",
        "🎯 Collaborated with cross-functional teams delivering projects ahead of schedule"
      ],
      technologies: ["Java", "Spring Boot", "REST APIs", "CI/CD", "Agile"]
    }
  ];

  const projects = [
    {
      name: "Enterprise Payment Gateway",
      tech: "Java • Spring Boot • PostgreSQL • AWS • Redis",
      description: "Architected secure payment processing system handling $10M+ daily transactions with real-time fraud detection and PCI DSS compliance",
      impact: "99.9% uptime • 2ms response time • Zero security breaches",
      type: "Production System"
    },
    {
      name: "Real-Time Energy Analytics Platform",
      tech: "React • Angular • Node.js • MongoDB • Kafka",
      description: "Built comprehensive energy monitoring dashboard serving 100K+ users with real-time data visualization and predictive analytics",
      impact: "40% cost reduction • 4x faster data processing",
      type: "Enterprise Dashboard"
    },
    {
      name: "AI-Powered Customer Engagement System", 
      tech: "Java • Gen AI • AWS Lambda • DynamoDB",
      description: "Integrated generative AI chatbots with enterprise CRM systems, improving customer satisfaction and reducing response time",
      impact: "40% engagement boost • 60% faster resolution",
      type: "AI Integration"
    },
    {
      name: "Cloud-Native Microservices Architecture",
      tech: "Spring Boot • Docker • Kubernetes • AWS",
      description: "Designed and deployed scalable microservices architecture supporting Fortune 500 clients with auto-scaling capabilities",
      impact: "10M+ requests/day • 99.99% availability",
      type: "System Architecture"
    }
  ];

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      
      {/* Movie Sequence Overlays */}
      <AnimatePresence>
        {/* Hulk Destruction Mode */}
        {isDestroying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none"
          >
            {/* Destruction Background */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  'radial-gradient(circle, #ff0000 0%, #8b0000 50%, #000000 100%)',
                  'radial-gradient(circle, #8b0000 0%, #ff0000 50%, #000000 100%)',
                  'radial-gradient(circle, #ff0000 0%, #8b0000 50%, #000000 100%)'
                ]
              }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
            
            {/* Destruction Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0, rotate: 0 }}
                animate={{ scale: [0, 1.5, 1], rotate: [0, 360, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-center"
              >
                <div className="text-8xl md:text-9xl font-black text-red-400 mb-4">💥</div>
                <motion.h1
                  className="text-6xl md:text-8xl font-black text-red-400 mb-4"
                  animate={{
                    textShadow: [
                      '0 0 20px #ff0000, 0 0 40px #ff0000, 0 0 60px #ff0000',
                      '0 0 40px #ff0000, 0 0 80px #ff0000, 0 0 120px #ff0000',
                      '0 0 20px #ff0000, 0 0 40px #ff0000, 0 0 60px #ff0000'
                    ]
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  HULK SMASH!
                </motion.h1>
                <p className="text-2xl text-red-300">DESTROYING OLD SYSTEMS...</p>
              </motion.div>
            </div>
            
            {/* Destruction Effects */}
            {Array.from({length: 20}).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 bg-red-500 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  scale: [0, 2, 0],
                  opacity: [1, 0.5, 0],
                  x: [(Math.random() - 0.5) * 200],
                  y: [(Math.random() - 0.5) * 200],
                }}
                transition={{
                  duration: 1 + Math.random(),
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </motion.div>
        )}
        
        {/* Revival Sequence with Characters */}
        {isReviving && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none"
          >
            {/* Hero Revival Background */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  'radial-gradient(circle, #000000 0%, #001122 50%, #002244 100%)',
                  'radial-gradient(circle, #002244 0%, #004488 50%, #0066cc 100%)',
                  'radial-gradient(circle, #0066cc 0%, #0088ff, #00aaff 100%)'
                ]
              }}
              transition={{ duration: 3 }}
            />
            
            {/* Running Characters based on Resume */}
            {showCharacters && (
              <>
                {/* Umang Character Running */}
                <motion.div
                  className="absolute bottom-1/3 left-0"
                  animate={{
                    x: ['0vw', '100vw'],
                    y: [0, -50, 0, -30, 0]
                  }}
                  transition={{ duration: 8, ease: 'linear' }}
                >
                  <div className="relative">
                    <motion.div
                      className="w-16 h-20 bg-gradient-to-b from-blue-400 to-blue-600 rounded-t-full relative"
                      animate={{ scaleX: [1, 1.1, 1], scaleY: [1, 0.9, 1] }}
                      transition={{ duration: 0.3, repeat: Infinity }}
                    >
                      {/* Character Details */}
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-center">
                        <div className="text-xs text-white font-bold bg-black/50 px-2 py-1 rounded">
                          UMANG
                        </div>
                        <div className="text-xs text-blue-400">Java Expert</div>
                      </div>
                      
                      {/* Running Animation */}
                      <motion.div
                        className="absolute -bottom-8 left-2 w-3 h-8 bg-blue-400 rounded"
                        animate={{ rotate: [0, 45, -45, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                      />
                      <motion.div
                        className="absolute -bottom-8 right-2 w-3 h-8 bg-blue-400 rounded"
                        animate={{ rotate: [0, -45, 45, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                      />
                    </motion.div>
                  </div>
                </motion.div>
                
                {/* Company Representatives Running */}
                <motion.div
                  className="absolute bottom-1/3 left-1/4"
                  animate={{
                    x: ['0vw', '80vw'],
                    y: [0, -40, 0, -20, 0]
                  }}
                  transition={{ duration: 7, ease: 'linear', delay: 1 }}
                >
                  <div className="relative">
                    <motion.div
                      className="w-12 h-16 bg-gradient-to-b from-green-400 to-green-600 rounded-t-full"
                      animate={{ scaleX: [1, 1.1, 1], scaleY: [1, 0.9, 1] }}
                      transition={{ duration: 0.4, repeat: Infinity }}
                    >
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-center">
                        <div className="text-xs text-white font-bold bg-black/50 px-1 rounded">NICE</div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
                
                <motion.div
                  className="absolute bottom-1/3 left-1/2"
                  animate={{
                    x: ['0vw', '60vw'],
                    y: [0, -35, 0, -25, 0]
                  }}
                  transition={{ duration: 6.5, ease: 'linear', delay: 1.5 }}
                >
                  <div className="relative">
                    <motion.div
                      className="w-12 h-16 bg-gradient-to-b from-purple-400 to-purple-600 rounded-t-full"
                      animate={{ scaleX: [1, 1.1, 1], scaleY: [1, 0.9, 1] }}
                      transition={{ duration: 0.35, repeat: Infinity }}
                    >
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-center">
                        <div className="text-xs text-white font-bold bg-black/50 px-1 rounded">WIPRO</div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
                
                <motion.div
                  className="absolute bottom-1/3 right-1/4"
                  animate={{
                    x: ['0vw', '40vw'],
                    y: [0, -45, 0, -30, 0]
                  }}
                  transition={{ duration: 6, ease: 'linear', delay: 2 }}
                >
                  <div className="relative">
                    <motion.div
                      className="w-12 h-16 bg-gradient-to-b from-orange-400 to-orange-600 rounded-t-full"
                      animate={{ scaleX: [1, 1.1, 1], scaleY: [1, 0.9, 1] }}
                      transition={{ duration: 0.4, repeat: Infinity }}
                    >
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-center">
                        <div className="text-xs text-white font-bold bg-black/50 px-1 rounded">ACCENTURE</div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </>
            )}
            
            {/* Revival Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 2 }}
                className="text-center"
              >
                <motion.div
                  className="text-8xl mb-6"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  ⚡
                </motion.div>
                <motion.h1
                  className="text-6xl md:text-8xl font-black text-blue-400 mb-6"
                  animate={{
                    textShadow: [
                      '0 0 20px #4040ff, 0 0 40px #4040ff, 0 0 60px #4040ff',
                      '0 0 40px #4040ff, 0 0 80px #4040ff, 0 0 120px #4040ff',
                      '0 0 20px #4040ff, 0 0 40px #4040ff, 0 0 60px #4040ff'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  SYSTEM REBOOT
                </motion.h1>
                <motion.p
                  className="text-2xl text-blue-300 mb-4"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  INITIALIZING ENTERPRISE MODE...
                </motion.p>
                <motion.div
                  className="text-lg text-white"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  🚀 Loading Career Achievements...
                  <br />
                  💼 Connecting to Fortune 500 Networks...
                  <br />
                  ⚡ Powering Up Technical Skills...
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Clean Professional Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: hulkMode 
              ? ['linear-gradient(135deg, #000000, #0a2f0a, #000000)',
                 'linear-gradient(135deg, #0a2f0a, #1a5d1a, #0a2f0a)',
                 'linear-gradient(135deg, #000000, #0a2f0a, #000000)']
              : ['linear-gradient(135deg, #000000, #0a0a2f, #000000)',
                 'linear-gradient(135deg, #0a0a2f, #1a1a5d, #0a0a2f)',
                 'linear-gradient(135deg, #000000, #0a0a2f, #000000)']
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
        />
        
        {/* Professional Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full" 
               style={{
                 backgroundImage: `linear-gradient(${hulkMode ? '#40ff40' : '#4040ff'} 1px, transparent 1px), linear-gradient(90deg, ${hulkMode ? '#40ff40' : '#4040ff'} 1px, transparent 1px)`,
                 backgroundSize: '50px 50px'
               }} 
          />
        </div>
      </div>

      {/* Movie Timer Indicator - Simple Top Right */}
      {readingTime >= 40 && (
        <motion.div 
          className="fixed top-4 right-4 z-50 px-4 py-2 rounded-lg bg-red-900/80 backdrop-blur-md"
          animate={{ opacity: [0, 1] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        >
          <div className="text-red-400 text-sm font-mono">
            🎬 WARNING...
          </div>
        </motion.div>
      )}

      {/* Hero Section - Enterprise Level */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          
          {/* Professional Badge */}
          <motion.div
            className="mb-12 relative"
            animate={{ 
              rotateY: hulkMode ? [0, 360] : [0, 180, 0],
              scale: hulkMode ? [1, 1.1, 1] : [1, 1.05, 1]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className={`w-40 h-40 mx-auto rounded-full border-4 ${hulkMode ? 'border-green-400 bg-gradient-to-br from-green-900/50 to-green-700/30' : 'border-blue-400 bg-gradient-to-br from-blue-900/50 to-blue-700/30'} backdrop-blur-xl flex items-center justify-center mb-6 shadow-2xl`}>
              <motion.div 
                className={`text-6xl ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {hulkMode ? '�' : '⚡'}
              </motion.div>
            </div>
            
            {/* Elite Status Badge */}
            <motion.div
              className={`inline-block px-6 py-2 rounded-full border-2 ${hulkMode ? 'border-green-400 bg-green-900/40 text-green-400' : 'border-blue-400 bg-blue-900/40 text-blue-400'} backdrop-blur-xl font-mono text-sm tracking-wider`}
              animate={{ boxShadow: hulkMode ? ['0 0 20px #40ff40', '0 0 40px #40ff40', '0 0 20px #40ff40'] : ['0 0 20px #4040ff', '0 0 40px #4040ff', '0 0 20px #4040ff'] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              CERTIFIED • ELITE • ENTERPRISE READY
            </motion.div>
          </motion.div>

          {/* Main Title - Corporate Impact */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mb-12"
          >
            <motion.h1 
              className={`text-7xl md:text-9xl font-black mb-6 ${hulkMode ? 'text-green-400' : 'text-blue-400'} leading-tight`}
              animate={{ 
                textShadow: hulkMode 
                  ? ['0 0 30px #40ff40, 0 0 60px #40ff40, 0 0 90px #40ff40',
                     '0 0 40px #40ff40, 0 0 80px #40ff40, 0 0 120px #40ff40',
                     '0 0 30px #40ff40, 0 0 60px #40ff40, 0 0 90px #40ff40']
                  : ['0 0 30px #4040ff, 0 0 60px #4040ff, 0 0 90px #4040ff',
                     '0 0 40px #4040ff, 0 0 80px #4040ff, 0 0 120px #4040ff',
                     '0 0 30px #4040ff, 0 0 60px #4040ff, 0 0 90px #4040ff']
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              UMANG BHARDWAJ
            </motion.h1>
            
            {/* Enterprise Title */}
            <motion.div
              className={`h-3 mx-auto mb-10 ${hulkMode ? 'bg-green-400' : 'bg-blue-400'} rounded-full`}
              initial={{ width: 0 }}
              animate={{ width: '80%' }}
              transition={{ duration: 2, delay: 1 }}
              style={{
                background: hulkMode 
                  ? 'linear-gradient(90deg, #40ff40, #20aa20, #40ff40, #60ff60, #40ff40)'
                  : 'linear-gradient(90deg, #4040ff, #2020aa, #4040ff, #6060ff, #4040ff)',
                boxShadow: hulkMode 
                  ? '0 0 30px #40ff40'
                  : '0 0 30px #4040ff'
              }}
            />
            
            <motion.h2 
              className="text-3xl md:text-5xl text-white font-bold tracking-wide mb-6"
              animate={{ 
                color: hulkMode ? ['#ffffff', '#40ff40', '#ffffff'] : ['#ffffff', '#4040ff', '#ffffff']
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              {hulkMode ? 'CODE DESTROYER & SYSTEM REVIVER' : 'DIGITAL TRANSFORMATION WIZARD'}
            </motion.h2>
            
            <motion.div
              className="text-xl md:text-2xl text-gray-300 font-medium tracking-wider mb-4"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {getRandomSlogan()}
            </motion.div>
            
            <motion.div
              className="text-lg md:text-xl text-gray-400 font-medium tracking-wider"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              3+ YEARS • TOP 1% PERFORMER • YOUR NEXT TECH HERO
            </motion.div>
          </motion.div>

          {/* Value Proposition - What makes you hireable */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="mb-16 max-w-7xl mx-auto"
          >
            <motion.div
              className={`p-8 rounded-2xl border-2 ${hulkMode ? 'border-green-400/50 bg-green-900/20' : 'border-blue-400/50 bg-blue-900/20'} backdrop-blur-xl`}
              whileHover={{ scale: 1.02, y: -5 }}
              animate={{
                boxShadow: hulkMode 
                  ? ['0 10px 30px rgba(64,255,64,0.2)', '0 20px 60px rgba(64,255,64,0.3)', '0 10px 30px rgba(64,255,64,0.2)']
                  : ['0 10px 30px rgba(64,64,255,0.2)', '0 20px 60px rgba(64,64,255,0.3)', '0 10px 30px rgba(64,64,255,0.2)']
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="grid md:grid-cols-4 gap-6 text-center mb-6">
                <div>
                  <motion.div 
                    className={`text-4xl font-black ${hulkMode ? 'text-green-400' : 'text-blue-400'} mb-2`}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                  >
                    10M+
                  </motion.div>
                  <div className="text-white font-semibold">Daily Transactions</div>
                  <div className="text-gray-400 text-sm">High-Performance Systems</div>
                </div>
                <div>
                  <motion.div 
                    className={`text-4xl font-black ${hulkMode ? 'text-green-400' : 'text-blue-400'} mb-2`}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    40%
                  </motion.div>
                  <div className="text-white font-semibold">Performance Boost</div>
                  <div className="text-gray-400 text-sm">System Optimization</div>
                </div>
                <div>
                  <motion.div 
                    className={`text-4xl font-black ${hulkMode ? 'text-green-400' : 'text-blue-400'} mb-2`}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  >
                    99.9%
                  </motion.div>
                  <div className="text-white font-semibold">System Uptime</div>
                  <div className="text-gray-400 text-sm">Enterprise Reliability</div>
                </div>
                <div>
                  <motion.div 
                    className={`text-4xl font-black ${hulkMode ? 'text-green-400' : 'text-blue-400'} mb-2`}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                  >
                    15+
                  </motion.div>
                  <div className="text-white font-semibold">Certifications</div>
                  <div className="text-gray-400 text-sm">AWS, GCP, Azure, AI</div>
                </div>
              </div>
              
              {/* Additional Metrics */}
              <div className="grid md:grid-cols-3 gap-4 text-center text-sm">
                <div className={`p-3 rounded-lg ${hulkMode ? 'bg-green-900/30' : 'bg-blue-900/30'}`}>
                  <div className={`font-bold ${hulkMode ? 'text-green-400' : 'text-blue-400'} text-lg`}>$10M+</div>
                  <div className="text-white">Payment Processing</div>
                  <div className="text-gray-400 text-xs">Daily Transaction Volume</div>
                </div>
                <div className={`p-3 rounded-lg ${hulkMode ? 'bg-green-900/30' : 'bg-blue-900/30'}`}>
                  <div className={`font-bold ${hulkMode ? 'text-green-400' : 'text-blue-400'} text-lg`}>100K+</div>
                  <div className="text-white">Active Users</div>
                  <div className="text-gray-400 text-xs">Dashboard Systems</div>
                </div>
                <div className={`p-3 rounded-lg ${hulkMode ? 'bg-green-900/30' : 'bg-blue-900/30'}`}>
                  <div className={`font-bold ${hulkMode ? 'text-green-400' : 'text-blue-400'} text-lg`}>4X</div>
                  <div className="text-white">Faster Processing</div>
                  <div className="text-gray-400 text-xs">Pipeline Optimization</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Company Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.0 }}
            className="mb-16 max-w-6xl mx-auto"
          >
            <motion.div
              className={`p-6 rounded-2xl border-2 ${hulkMode ? 'border-green-400/30 bg-green-900/10' : 'border-blue-400/30 bg-blue-900/10'} backdrop-blur-xl`}
            >
              <h3 className={`text-2xl font-bold mb-6 text-center ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>
                🏢 ENTERPRISE JOURNEY
              </h3>
              <div className="flex justify-between items-center text-center">
                <motion.div 
                  className="flex-1"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`w-16 h-16 mx-auto rounded-full ${hulkMode ? 'bg-green-900/50 border-2 border-green-400' : 'bg-blue-900/50 border-2 border-blue-400'} flex items-center justify-center mb-2`}>
                    <span className="text-2xl">🚀</span>
                  </div>
                  <div className="text-orange-400 font-bold">ACCENTURE</div>
                  <div className="text-white text-sm">Jul 2022</div>
                  <div className="text-gray-400 text-xs">Digital Transformation</div>
                </motion.div>
                
                <motion.div 
                  className="flex-1"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`w-16 h-16 mx-auto rounded-full ${hulkMode ? 'bg-green-900/50 border-2 border-green-400' : 'bg-blue-900/50 border-2 border-blue-400'} flex items-center justify-center mb-2`}>
                    <span className="text-2xl">⚡</span>
                  </div>
                  <div className="text-purple-400 font-bold">WIPRO</div>
                  <div className="text-white text-sm">Sep 2022</div>
                  <div className="text-gray-400 text-xs">Global Technology</div>
                </motion.div>
                
                <motion.div 
                  className="flex-1"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`w-16 h-16 mx-auto rounded-full ${hulkMode ? 'bg-green-900/50 border-2 border-green-400' : 'bg-blue-900/50 border-2 border-blue-400'} flex items-center justify-center mb-2`}>
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div className="text-green-400 font-bold">NICE</div>
                  <div className="text-white text-sm">Feb 2025</div>
                  <div className="text-gray-400 text-xs">NICE CXOne</div>
                </motion.div>
                
                <motion.div 
                  className="flex-1"
                  whileHover={{ scale: 1.05 }}
                  animate={{ 
                    scale: [1, 1.1, 1],
                    boxShadow: hulkMode 
                      ? ['0 0 0px rgba(64,255,64,0)', '0 0 20px rgba(64,255,64,0.5)', '0 0 0px rgba(64,255,64,0)']
                      : ['0 0 0px rgba(64,64,255,0)', '0 0 20px rgba(64,64,255,0.5)', '0 0 0px rgba(64,64,255,0)']
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className={`w-16 h-16 mx-auto rounded-full ${hulkMode ? 'bg-green-400' : 'bg-blue-400'} flex items-center justify-center mb-2`}>
                    <span className="text-2xl text-black">🎯</span>
                  </div>
                  <div className={`${hulkMode ? 'text-green-400' : 'text-blue-400'} font-bold`}>YOUR COMPANY</div>
                  <div className="text-white text-sm">Ready Now!</div>
                  <div className="text-gray-400 text-xs">Next Level</div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Professional Summary */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.2 }}
            className="text-xl md:text-2xl text-gray-200 max-w-6xl mx-auto leading-relaxed mb-12 font-light"
          >
            <span className="font-semibold text-white">Enterprise-grade software architect</span> specializing in{' '}
            <span className={`font-bold ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>scalable distributed systems</span> and{' '}
            <span className={`font-bold ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>cloud-native solutions</span>.
            <br className="hidden md:block" />
            Proven track record at <span className="font-semibold text-white">Fortune 500 companies</span> including NICE CXOne, Wipro, and Accenture.
            <br className="hidden md:block" />
            <motion.span
              animate={{ 
                color: hulkMode ? ['#40ff40', '#ffffff', '#40ff40'] : ['#4040ff', '#ffffff', '#4040ff']
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="font-bold text-lg"
            >
              Ready to drive your next billion-dollar initiative.
            </motion.span>
          </motion.p>

          {/* Contact CTA - Immediate Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.8 }}
            className="flex flex-wrap justify-center gap-8 mb-12 text-lg"
          >
            <motion.a
              href="mailto:umangbhardwaj855@gmail.com"
              whileHover={{ 
                scale: 1.05,
                color: hulkMode ? '#40ff40' : '#4040ff',
                textShadow: hulkMode ? '0 0 15px #40ff40' : '0 0 15px #4040ff'
              }}
              className="flex items-center gap-3 text-gray-300 hover:text-white transition-all duration-300 px-6 py-3 rounded-full border border-gray-600 hover:border-blue-400"
            >
              <span className="text-2xl">📧</span>
              <span className="font-medium">umangbhardwaj855@gmail.com</span>
            </motion.a>
            <motion.div
              whileHover={{ 
                scale: 1.05,
                color: hulkMode ? '#40ff40' : '#4040ff',
                textShadow: hulkMode ? '0 0 15px #40ff40' : '0 0 15px #4040ff'
              }}
              className="flex items-center gap-3 text-gray-300 px-6 py-3 rounded-full border border-gray-600"
            >
              <span className="text-2xl">📱</span>
              <span className="font-medium">+91 9370403372</span>
            </motion.div>
            <motion.div
              whileHover={{ 
                scale: 1.05,
                color: hulkMode ? '#40ff40' : '#4040ff',
                textShadow: hulkMode ? '0 0 15px #40ff40' : '0 0 15px #4040ff'
              }}
              className="flex items-center gap-3 text-gray-300 px-6 py-3 rounded-full border border-gray-600"
            >
              <span className="text-2xl">📍</span>
              <span className="font-medium">Delhi, India</span>
            </motion.div>
          </motion.div>

          {/* Hire Me Buttons - Compelling CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 3.2 }}
            className="flex flex-wrap justify-center gap-8"
          >
            <motion.a
              whileHover={{ 
                scale: 1.08, 
                boxShadow: hulkMode ? '0 0 50px #40ff40' : '0 0 50px #4040ff',
                y: -8
              }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: hulkMode 
                  ? ['0 0 20px #40ff40', '0 0 40px #40ff40', '0 0 20px #40ff40']
                  : ['0 0 20px #4040ff', '0 0 40px #4040ff', '0 0 20px #4040ff']
              }}
              transition={{ duration: 3, repeat: Infinity }}
              href="https://linkedin.com/in/umangbhardwaj"
              className={`px-12 py-5 rounded-2xl text-xl font-bold transition-all duration-500 relative overflow-hidden ${hulkMode ? 'bg-green-600 hover:bg-green-500 text-black shadow-green-400/50' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-400/50'}`}
            >
              <motion.div
                className="absolute inset-0 bg-white/10"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
              <span className="relative z-10">
                {hulkMode ? '� HIRE IMMEDIATELY' : '⚡ CONNECT ON LINKEDIN'}
              </span>
            </motion.a>
            
            <motion.a
              whileHover={{ 
                scale: 1.08, 
                boxShadow: hulkMode ? '0 0 50px #40ff40' : '0 0 50px #8B5CF6',
                y: -8
              }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: hulkMode 
                  ? ['0 0 20px #40ff40', '0 0 40px #40ff40', '0 0 20px #40ff40']
                  : ['0 0 20px #8B5CF6', '0 0 40px #8B5CF6', '0 0 20px #8B5CF6']
              }}
              transition={{ duration: 3, repeat: Infinity }}
              href="https://github.com/umangbhardwaj"
              className={`px-12 py-5 rounded-2xl text-xl font-bold transition-all duration-500 relative overflow-hidden ${hulkMode ? 'bg-green-600 hover:bg-green-500 text-black shadow-green-400/50' : 'bg-purple-600 hover:bg-purple-500 text-white shadow-purple-400/50'}`}
            >
              <motion.div
                className="absolute inset-0 bg-white/10"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5 }}
              />
              <span className="relative z-10">
                {hulkMode ? '💻 VIEW PORTFOLIO' : '🚀 GITHUB PORTFOLIO'}
              </span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Experience Section with Hulk/SPD Power */}
      <section className="relative min-h-screen flex items-center py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`text-5xl md:text-6xl font-bold mb-16 text-center ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}
            animate={{
              textShadow: hulkMode 
                ? ['0 0 20px #40ff40', '0 0 40px #40ff40', '0 0 20px #40ff40']
                : ['0 0 20px #4040ff', '0 0 40px #4040ff', '0 0 20px #4040ff']
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {getCurrentTitle('work-history')}
          </motion.h2>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              >
                <motion.div 
                  className={`max-w-2xl backdrop-blur-lg rounded-2xl p-8 border-2 relative overflow-hidden ${hulkMode ? 'bg-green-900/20 border-green-400' : 'bg-blue-900/20 border-blue-400'}`}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: hulkMode ? '0 0 30px #40ff40' : '0 0 30px #4040ff',
                    y: -10
                  }}
                  animate={{
                    boxShadow: hulkMode 
                      ? ['0 0 10px #40ff40', '0 0 20px #40ff40', '0 0 10px #40ff40']
                      : ['0 0 10px #4040ff', '0 0 20px #4040ff', '0 0 10px #4040ff']
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {/* Power Indicator */}
                  <div className={`absolute top-2 right-2 w-4 h-4 rounded-full ${hulkMode ? 'bg-green-400' : 'bg-blue-400'}`}>
                    <motion.div
                      className={`w-full h-full rounded-full ${hulkMode ? 'bg-green-400' : 'bg-blue-400'}`}
                      animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                  
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className={`text-3xl font-bold mb-2 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>{exp.title}</h3>
                      <p className="text-white text-xl font-semibold">{exp.company}</p>
                      <p className="text-gray-400 mb-2">{exp.location}</p>
                      <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${hulkMode ? 'bg-green-900/40 text-green-400 border border-green-400/50' : 'bg-blue-900/40 text-blue-400 border border-blue-400/50'}`}>
                        {exp.type}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`font-bold text-lg ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>{exp.duration}</span>
                    </div>
                  </div>

                  {/* Technologies Used */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${hulkMode ? 'bg-green-400/20 text-green-300 border border-green-400/30' : 'bg-blue-400/20 text-blue-300 border border-blue-400/30'}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Achievements */}
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, idx) => (
                      <motion.li 
                        key={idx} 
                        className="text-gray-300 flex items-start leading-relaxed"
                        whileHover={{ x: 5, color: hulkMode ? '#40ff40' : '#4040ff' }}
                        transition={{ duration: 0.2 }}
                      >
                        <span className={`mr-3 text-lg ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>
                          {hulkMode ? '💥' : '⚡'}
                        </span>
                        <span className="flex-1">{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section with Power Orbs */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-5xl md:text-6xl font-bold mb-16 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}
            animate={{
              textShadow: hulkMode 
                ? ['0 0 20px #40ff40', '0 0 40px #40ff40', '0 0 20px #40ff40']
                : ['0 0 20px #4040ff', '0 0 40px #4040ff', '0 0 20px #4040ff']
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {getCurrentTitle('tech-skills')}
          </motion.h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.2, 
                  y: -10,
                  boxShadow: hulkMode ? '0 10px 30px #40ff40' : '0 10px 30px #4040ff',
                  rotateZ: hulkMode ? 360 : 0
                }}
                animate={{
                  boxShadow: hulkMode 
                    ? ['0 0 10px #40ff40', '0 0 20px #40ff40', '0 0 10px #40ff40']
                    : ['0 0 10px #4040ff', '0 0 20px #4040ff', '0 0 10px #4040ff']
                }}
                className={`px-6 py-3 backdrop-blur-lg rounded-full border-2 text-white font-bold cursor-pointer relative overflow-hidden ${hulkMode ? 'bg-green-900/30 border-green-400 hover:bg-green-400 hover:text-black' : 'bg-blue-900/30 border-blue-400 hover:bg-blue-400 hover:text-white'}`}
              >
                {/* Power Pulse Effect */}
                <motion.div
                  className={`absolute inset-0 ${hulkMode ? 'bg-green-400' : 'bg-blue-400'} opacity-0`}
                  whileHover={{ opacity: 0.1, scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10">{skill}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section with Mission Style */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-5xl md:text-6xl font-bold mb-16 text-center ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}
            animate={{
              textShadow: hulkMode 
                ? ['0 0 20px #40ff40', '0 0 40px #40ff40', '0 0 20px #40ff40']
                : ['0 0 20px #4040ff', '0 0 40px #4040ff', '0 0 20px #4040ff']
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {getCurrentTitle('projects')}
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.3 }}
                whileHover={{ 
                  y: -15, 
                  scale: 1.05,
                  boxShadow: hulkMode ? '0 30px 60px rgba(64, 255, 64, 0.3)' : '0 30px 60px rgba(64, 64, 255, 0.3)'
                }}
                className={`backdrop-blur-lg rounded-2xl p-8 border-2 relative overflow-hidden ${hulkMode ? 'bg-green-900/20 border-green-400' : 'bg-blue-900/20 border-blue-400'}`}
                animate={{
                  boxShadow: hulkMode 
                    ? ['0 0 15px #40ff40', '0 0 25px #40ff40', '0 0 15px #40ff40']
                    : ['0 0 15px #4040ff', '0 0 25px #4040ff', '0 0 15px #4040ff']
                }}
              >
                {/* Project Type Badge */}
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    className={`w-4 h-4 rounded-full ${hulkMode ? 'bg-green-400' : 'bg-blue-400'}`}
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className={`text-sm font-mono px-3 py-1 rounded-full ${hulkMode ? 'bg-green-900/40 text-green-400 border border-green-400/50' : 'bg-blue-900/40 text-blue-400 border border-blue-400/50'}`}>
                    {project.type}
                  </span>
                </div>
                
                <h3 className={`text-2xl font-bold mb-3 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>{project.name}</h3>
                
                {/* Tech Stack */}
                <p className="text-white mb-3 font-medium text-lg">{project.tech}</p>
                
                {/* Description */}
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                
                {/* Impact Metrics */}
                <div className={`p-4 rounded-lg mb-4 ${hulkMode ? 'bg-green-900/30 border-l-4 border-green-400' : 'bg-blue-900/30 border-l-4 border-blue-400'}`}>
                  <div className="text-sm text-gray-400 mb-1">Impact Delivered:</div>
                  <div className={`font-semibold ${hulkMode ? 'text-green-300' : 'text-blue-300'}`}>{project.impact}</div>
                </div>
                
                {/* Power Lines Effect */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 ${hulkMode ? 'bg-green-400' : 'bg-blue-400'}`}
                  initial={{ width: '0%' }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 2, delay: index * 0.5 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Dashboard */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-16"
          >
            <motion.div
              className={`p-8 rounded-2xl border-2 ${hulkMode ? 'border-green-400/30 bg-green-900/10' : 'border-blue-400/30 bg-blue-900/10'} backdrop-blur-xl`}
            >
              <h3 className={`text-3xl font-bold mb-6 text-center ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>
                💡 TECH ARSENAL
              </h3>
              <div className="grid md:grid-cols-6 gap-4 mb-6">
                {[
                  { name: 'React', level: 95, icon: '⚛️' },
                  { name: 'TypeScript', level: 90, icon: '📘' },
                  { name: 'Node.js', level: 92, icon: '🟢' },
                  { name: 'Python', level: 88, icon: '🐍' },
                  { name: 'AWS', level: 85, icon: '☁️' },
                  { name: 'Docker', level: 87, icon: '🐳' }
                ].map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className={`p-4 rounded-xl ${hulkMode ? 'bg-green-900/20' : 'bg-blue-900/20'} text-center`}
                    whileHover={{ scale: 1.05, y: -5 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="text-2xl mb-2">{skill.icon}</div>
                    <div className="text-white font-semibold text-sm mb-2">{skill.name}</div>
                    <div className={`w-full bg-gray-700 rounded-full h-2 mb-1`}>
                      <motion.div 
                        className={`h-2 rounded-full ${hulkMode ? 'bg-green-400' : 'bg-blue-400'}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: index * 0.2 }}
                      />
                    </div>
                    <div className={`text-xs ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>{skill.level}%</div>
                  </motion.div>
                ))}
              </div>
              
              {/* Specialized Tools */}
              <div className="grid md:grid-cols-4 gap-4">
                <div className={`p-4 rounded-xl ${hulkMode ? 'bg-green-900/20' : 'bg-blue-900/20'} text-center`}>
                  <div className="text-2xl mb-2">🚀</div>
                  <div className="text-white font-semibold text-sm">Performance</div>
                  <div className="text-gray-400 text-xs">Optimization Expert</div>
                </div>
                <div className={`p-4 rounded-xl ${hulkMode ? 'bg-green-900/20' : 'bg-blue-900/20'} text-center`}>
                  <div className="text-2xl mb-2">🔐</div>
                  <div className="text-white font-semibold text-sm">Security</div>
                  <div className="text-gray-400 text-xs">Enterprise Grade</div>
                </div>
                <div className={`p-4 rounded-xl ${hulkMode ? 'bg-green-900/20' : 'bg-blue-900/20'} text-center`}>
                  <div className="text-2xl mb-2">📊</div>
                  <div className="text-white font-semibold text-sm">Analytics</div>
                  <div className="text-gray-400 text-xs">Data Insights</div>
                </div>
                <div className={`p-4 rounded-xl ${hulkMode ? 'bg-green-900/20' : 'bg-blue-900/20'} text-center`}>
                  <div className="text-2xl mb-2">🤖</div>
                  <div className="text-white font-semibold text-sm">AI/ML</div>
                  <div className="text-gray-400 text-xs">Next-Gen Solutions</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Current Project Status */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-16 max-w-5xl mx-auto"
          >
            <motion.div
              className={`p-6 rounded-2xl border-2 ${hulkMode ? 'border-green-400/30 bg-green-900/10' : 'border-blue-400/30 bg-blue-900/10'} backdrop-blur-xl`}
            >
              <h3 className={`text-2xl font-bold mb-6 text-center ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>
                🔥 CURRENT FOCUS
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <motion.div 
                  className={`p-4 rounded-xl ${hulkMode ? 'bg-green-900/20 border border-green-400/30' : 'bg-blue-900/20 border border-blue-400/30'}`}
                  whileHover={{ scale: 1.02 }}
                  animate={{ 
                    boxShadow: [
                      '0 0 10px rgba(255,215,0,0.3)', 
                      '0 0 20px rgba(255,215,0,0.6)', 
                      '0 0 10px rgba(255,215,0,0.3)'
                    ] 
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">🎯</div>
                    <div className="text-white font-semibold mb-2">NICE CXone Integration</div>
                    <div className="text-yellow-400 text-sm font-bold">In Progress</div>
                    <div className="text-gray-400 text-xs mt-1">Contact Center Platform</div>
                    <div className={`w-full bg-gray-700 rounded-full h-2 mt-3`}>
                      <motion.div 
                        className="h-2 rounded-full bg-yellow-400"
                        initial={{ width: 0 }}
                        whileInView={{ width: '85%' }}
                        transition={{ duration: 2 }}
                      />
                    </div>
                    <div className="text-xs text-yellow-400 mt-1">85% Complete</div>
                  </div>
                </motion.div>
                
                <motion.div 
                  className={`p-4 rounded-xl ${hulkMode ? 'bg-green-900/20 border border-green-400/30' : 'bg-blue-900/20 border border-blue-400/30'}`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">💳</div>
                    <div className="text-white font-semibold mb-2">Payment Gateway</div>
                    <div className="text-green-400 text-sm font-bold">Completed</div>
                    <div className="text-gray-400 text-xs mt-1">10M+ Transactions/Day</div>
                    <div className={`w-full bg-gray-700 rounded-full h-2 mt-3`}>
                      <div className="h-2 rounded-full bg-green-400 w-full" />
                    </div>
                    <div className="text-xs text-green-400 mt-1">Production Ready</div>
                  </div>
                </motion.div>
                
                <motion.div 
                  className={`p-4 rounded-xl ${hulkMode ? 'bg-green-900/20 border border-green-400/30' : 'bg-blue-900/20 border border-blue-400/30'}`}
                  whileHover={{ scale: 1.02 }}
                  animate={{ 
                    boxShadow: [
                      '0 0 10px rgba(138,43,226,0.3)', 
                      '0 0 20px rgba(138,43,226,0.6)', 
                      '0 0 10px rgba(138,43,226,0.3)'
                    ] 
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">🤖</div>
                    <div className="text-white font-semibold mb-2">AI Dashboard</div>
                    <div className="text-purple-400 text-sm font-bold">Planning</div>
                    <div className="text-gray-400 text-xs mt-1">Next-Gen Analytics</div>
                    <div className={`w-full bg-gray-700 rounded-full h-2 mt-3`}>
                      <motion.div 
                        className="h-2 rounded-full bg-purple-400"
                        initial={{ width: 0 }}
                        whileInView={{ width: '25%' }}
                        transition={{ duration: 1.5 }}
                      />
                    </div>
                    <div className="text-xs text-purple-400 mt-1">Ideation Phase</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Section with Power Medals */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-5xl md:text-6xl font-bold mb-16 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}
            animate={{
              textShadow: hulkMode 
                ? ['0 0 20px #40ff40', '0 0 40px #40ff40', '0 0 20px #40ff40']
                : ['0 0 20px #4040ff', '0 0 40px #4040ff', '0 0 20px #4040ff']
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {getCurrentTitle('achievements')}
          </motion.h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ 
                scale: 1.1, 
                rotateY: 360,
                boxShadow: hulkMode ? '0 20px 40px #40ff40' : '0 20px 40px #4040ff'
              }}
              className={`backdrop-blur-lg rounded-2xl p-6 border-2 ${hulkMode ? 'bg-green-900/20 border-green-400' : 'bg-blue-900/20 border-blue-400'}`}
            >
              <div className="text-5xl mb-4">{hulkMode ? '🏆' : '🏆'}</div>
              <h3 className={`text-lg font-bold mb-2 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>
                HackerRank Elite
              </h3>
              <p className="text-gray-300 text-sm mb-2">6-Star Gold Badge</p>
              <p className="text-gray-400 text-xs">Top 1% Global Ranking</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ 
                scale: 1.1, 
                rotateY: 360,
                boxShadow: hulkMode ? '0 20px 40px #40ff40' : '0 20px 40px #4040ff'
              }}
              className={`backdrop-blur-lg rounded-2xl p-6 border-2 ${hulkMode ? 'bg-green-900/20 border-green-400' : 'bg-blue-900/20 border-blue-400'}`}
            >
              <div className="text-5xl mb-4">☁️</div>
              <h3 className={`text-lg font-bold mb-2 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>
                GCP Certified
              </h3>
              <p className="text-gray-300 text-sm mb-2">11x Google Cloud</p>
              <p className="text-gray-400 text-xs">Professional • Associate</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ 
                scale: 1.1, 
                rotateY: 360,
                boxShadow: hulkMode ? '0 20px 40px #40ff40' : '0 20px 40px #4040ff'
              }}
              className={`backdrop-blur-lg rounded-2xl p-6 border-2 ${hulkMode ? 'bg-green-900/20 border-green-400' : 'bg-blue-900/20 border-blue-400'}`}
            >
              <div className="text-5xl mb-4">🔷</div>
              <h3 className={`text-lg font-bold mb-2 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>
                AWS Expert
              </h3>
              <p className="text-gray-300 text-sm mb-2">4x Amazon Web Services</p>
              <p className="text-gray-400 text-xs">Solutions Architect</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ 
                scale: 1.1, 
                rotateY: 360,
                boxShadow: hulkMode ? '0 20px 40px #40ff40' : '0 20px 40px #4040ff'
              }}
              className={`backdrop-blur-lg rounded-2xl p-6 border-2 ${hulkMode ? 'bg-green-900/20 border-green-400' : 'bg-blue-900/20 border-blue-400'}`}
            >
              <div className="text-5xl mb-4">🤖</div>
              <h3 className={`text-lg font-bold mb-2 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>
                AI Specialist
              </h3>
              <p className="text-gray-300 text-sm mb-2">AI-900 • Gen AI Developer</p>
              <p className="text-gray-400 text-xs">Microsoft Azure AI</p>
            </motion.div>
          </div>
          
          {/* Additional Achievement Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 grid md:grid-cols-2 gap-6"
          >
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className={`p-6 rounded-2xl border-2 ${hulkMode ? 'bg-green-900/20 border-green-400/50' : 'bg-blue-900/20 border-blue-400/50'} backdrop-blur-lg`}
            >
              <h4 className={`text-xl font-bold mb-3 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>🎯 Corporate Recognition</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• Great Start Award - Outstanding Performance</li>
                <li>• Stewardship Award - Leadership Excellence</li>
                <li>• Client Appreciation - Delivery Excellence</li>
              </ul>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className={`p-6 rounded-2xl border-2 ${hulkMode ? 'bg-green-900/20 border-green-400/50' : 'bg-blue-900/20 border-blue-400/50'} backdrop-blur-lg`}
            >
              <h4 className={`text-xl font-bold mb-3 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>📈 Performance Metrics</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• 99.9% System Uptime Record</li>
                <li>• Zero Critical Security Issues</li>
                <li>• 100% Project Delivery Success</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Education Section with Academy Style */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-5xl md:text-6xl font-bold mb-16 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}
            animate={{
              textShadow: hulkMode 
                ? ['0 0 20px #40ff40', '0 0 40px #40ff40', '0 0 20px #40ff40']
                : ['0 0 20px #4040ff', '0 0 40px #4040ff', '0 0 20px #4040ff']
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {getCurrentTitle('education')}
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: hulkMode ? '0 30px 60px #40ff40' : '0 30px 60px #4040ff'
            }}
            className={`backdrop-blur-lg rounded-2xl p-8 border-2 ${hulkMode ? 'bg-green-900/20 border-green-400' : 'bg-blue-900/20 border-blue-400'}`}
            animate={{
              boxShadow: hulkMode 
                ? ['0 0 20px #40ff40', '0 0 30px #40ff40', '0 0 20px #40ff40']
                : ['0 0 20px #4040ff', '0 0 30px #4040ff', '0 0 20px #4040ff']
            }}
          >
            <h3 className={`text-3xl font-bold mb-2 ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}>Bachelor of Engineering</h3>
            <p className="text-white text-xl font-semibold mb-2">SCOE, Pune University</p>
            <p className="text-gray-400 mb-4">2018-2022</p>
            <motion.p 
              className={`text-2xl font-bold ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              CGPA: 8.9/10
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Final Power Display */}
      <section className="relative py-20 px-6 text-center">
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotateZ: hulkMode ? [0, 5, -5, 0] : [0, 2, -2, 0]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className={`text-8xl md:text-9xl font-bold ${hulkMode ? 'text-green-400' : 'text-blue-400'}`}
          style={{
            textShadow: hulkMode 
              ? '0 0 50px #40ff40, 0 0 100px #40ff40'
              : '0 0 50px #4040ff, 0 0 100px #4040ff'
          }}
        >
          {hulkMode ? 'HULK!' : 'S.P.D.!'}
        </motion.div>
        <motion.p
          className="text-2xl text-white mt-8 max-w-2xl mx-auto"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {hulkMode 
            ? 'Ready to SMASH through any coding challenge! 💚'
            : 'Space Patrol Delta - Always ready to protect the digital universe! ⚡'
          }
        </motion.p>
      </section>

    </div>
  );
}
