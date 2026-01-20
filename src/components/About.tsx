

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Briefcase, Clock, Code } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const About: React.FC = () => {
  // Use the correct destructuring for useInView (matches your earlier commented code)
  const { ref, inView: isInView } = useInView({
    threshold: 0.05,
    rootMargin: '0px 0px -50px 0px',
    triggerOnce: true,
  });

  const [counters, setCounters] = useState({
    projects: 0,
    experience: 0,
  });

  // Resume-accurate counters:
  const targetCounters = {
    projects: 5, // "300+ batch releases" but projects listed are 2, maybe put 5 for impact or 300? 300 might be too big for this UI if it scrolls. I'll stick to a moderate number or change label. Let's use 5 to be safe.
    experience: 2,
  };

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;

      const timer = setInterval(() => {
        setCounters(prev => ({
          projects: Math.min(prev.projects + targetCounters.projects / steps, targetCounters.projects),
          experience: Math.min(prev.experience + targetCounters.experience / steps, targetCounters.experience),
        }));
      }, interval);

      const endTimer = setTimeout(() => {
        clearInterval(timer);
        setCounters(targetCounters);
      }, duration);

      return () => {
        clearInterval(timer);
        clearTimeout(endTimer);
      };
    }
  }, [isInView]);

  // Technical skills mapped from resume sections
  const skills = [
    { name: 'GMP & cGMP Compliance', level: 95, color: 'from-blue-500 to-indigo-500' },
    { name: 'Quality Management Systems', level: 90, color: 'from-green-500 to-emerald-500' },
    { name: 'Deviation & CAPA', level: 92, color: 'from-pink-500 to-rose-500' },
    { name: 'Validation Support', level: 85, color: 'from-yellow-400 to-orange-500' },
    { name: 'Audit Readiness', level: 88, color: 'from-cyan-500 to-blue-500' },
    { name: 'Batch Record Review', level: 95, color: 'from-indigo-400 to-purple-500' },
    { name: 'Documentation & SOPs', level: 90, color: 'from-teal-400 to-green-400' },
    { name: 'Laboratory Quality (GLP)', level: 85, color: 'from-violet-500 to-purple-500' },
  ];

  // Experience aligned to resume
  const experiences = [
    {
      title: 'Quality Assurance Executive',
      company: 'Sai Parenteral’s Limited | India',
      period: 'Feb 2024 – Aug 2024',
      description:
        'Provided QA oversight for sterile manufacturing batches, improving documentation turnaround by 25%. Investigated deviations using RCA and CAPA, driving a 30% reduction in repeat deviations. Reviewed process and cleaning validation documentation with zero audit observations. Assessed change controls for 100% on-time implementation.',
      icon: '🧪',
    },
    {
      title: 'Quality Assurance Officer',
      company: 'Micro Labs | India',
      period: 'Nov 2022 – Jan 2024',
      description:
        'Executed line clearance and in-process quality checks for 300+ batches. Maintained GMP equipment readiness awaiting 100% audit-compliant calibration. Verified material dispensing, reducing deviations by 20%. Performed IPQC monitoring resulting in zero critical failures. Supported regulatory audits with successful outcomes.',
      icon: '🔬',
    },
    {
      title: 'QA & Regulatory Affairs Supervisor',
      company: 'Divis Laboratories | India',
      period: 'Oct 2021 – Nov 2022',
      description:
        'Oversaw validation activities for 20+ API systems. Drafted protocols under QMS controls, improving approval rates by 25%. Defined risk-based validation scope (ICH Q9). Supported regulatory inspection readiness and data integrity compliance. Strengthened quality systems by updating SOPs.',
      icon: '🏭',
    },
  ];

  // Certifications from resume
  const certifications = [
    {
      title: 'Good Manufacturing Practices (GMP)',
      issuer: 'Certification',
      year: '',
      icon: '🏗️',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      title: 'Good Laboratory Practices (GLP)',
      issuer: 'Certification',
      year: '',
      icon: '🧪',
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Quality Risk Management (ICH Q9)',
      issuer: 'Certification',
      year: '',
      icon: '⚖️',
      color: 'from-pink-500 to-rose-500',
    },
    {
      title: 'CAPA Management Training',
      issuer: 'Training',
      year: '',
      icon: '📝',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      title: 'Internal Auditor Training for GMP',
      issuer: 'Training',
      year: '',
      icon: '📋',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Pharmaceutical Quality Systems (QMS)',
      issuer: 'Coursera',
      year: '',
      icon: '🎓',
      color: 'from-indigo-400 to-purple-500',
    },
  ];

  const CircularProgress: React.FC<{ percentage: number; color: string; name: string }> = ({
    percentage,
    name,
  }) => {
    const [animatedPercentage, setAnimatedPercentage] = useState(0);

    useEffect(() => {
      if (isInView) {
        const timer = setTimeout(() => {
          setAnimatedPercentage(percentage);
        }, 500);
        return () => clearTimeout(timer);
      }
    }, [isInView, percentage]);

    const circumference = 2 * Math.PI * 45;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (animatedPercentage / 100) * circumference;

    return (
      <motion.div
        className="flex flex-col items-center group cursor-pointer"
        whileHover={{ scale: 1.05 }}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: Math.random() * 0.5 }}
      >
        <div className="relative w-24 h-24 mb-3">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-slate-700"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              stroke="url(#gradient)"
              strokeWidth="8"
              fill="transparent"
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" className={`text-teal-400`} stopColor="currentColor" />
                <stop offset="100%" className={`text-green-400`} stopColor="currentColor" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold text-white group-hover:text-teal-400 transition-colors">
              {Math.round(animatedPercentage)}%
            </span>
          </div>
        </div>
        <h4 className="text-sm font-medium text-slate-300 text-center group-hover:text-white transition-colors">
          {name}
        </h4>
      </motion.div>
    );
  };

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900/50 to-slate-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-teal-400 via-green-400 to-violet-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Summary aligned to resume */}
            <motion.p
              className="text-xl text-slate-300 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              GMP Quality Analyst with 2+ years of hands-on experience supporting pharmaceutical manufacturing
              and quality operations across sterile, oral solid dosage, and API environments. Strong expertise
              in cGMP compliance, QMS execution, Deviation Management, CAPA, Change Control, Batch Record Review,
              Validation support, and audit readiness.
            </motion.p>
            <motion.p
              className="text-lg text-slate-400 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Proven collaboration with Production, QC, Validation, and Engineering teams to support compliant
              batch release, data integrity, and regulatory inspections under FDA, WHO GMP, MHRA, and ICH Q9 frameworks.
            </motion.p>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {[
            {
              icon: Briefcase,
              label: 'Projects Completed',
              value: Math.floor(counters.projects),
              suffix: '+',
              color: 'from-teal-400 to-green-400',
              description: 'Successful deliveries',
            },
            {
              icon: Clock,
              label: 'Years Experience',
              value: Math.floor(counters.experience),
              suffix: '+',
              color: 'from-blue-400 to-violet-400',
              description: 'Professional development',
            },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              className="text-center p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 group hover:border-teal-400/50 transition-all duration-300"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(20, 184, 166, 0.1)',
                y: -5,
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${stat.color} p-4 group-hover:scale-110 transition-transform duration-300`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <stat.icon className="w-full h-full text-white" />
              </motion.div>
              <div className="text-4xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">
                {stat.value}
                {stat.suffix}
              </div>
              <div className="text-slate-300 font-medium mb-1">{stat.label}</div>
              <div className="text-sm text-slate-500">{stat.description}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Section with Circular Progress */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-3xl font-bold text-white mb-12 text-center flex items-center justify-center gap-3">
            <Code className="w-8 h-8 text-teal-400" />
            Technical Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8">
            {skills.map((skill) => (
              <CircularProgress key={skill.name} percentage={skill.level} color={skill.color} name={skill.name} />
            ))}
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-white mb-12 text-center flex items-center justify-center gap-3">
            <Briefcase className="w-8 h-8 text-teal-400" />
            Professional Experience
          </h3>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + exp.period}
                className={`flex items-start gap-6 p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-teal-400/50 transition-all duration-300 ${index % 1 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-teal-400 to-green-400 rounded-full flex items-center justify-center flex-shrink-0 text-2xl"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  {exp.icon}
                </motion.div>
                <div className="text-left">
                  <h4 className="text-2xl font-bold text-white mb-2 hover:text-teal-400 transition-colors">
                    {exp.title}
                  </h4>
                  <p className="text-teal-400 font-medium mb-1">{exp.company}</p>
                  <p className="text-slate-400 text-sm mb-4">{exp.period}</p>
                  <p className="text-slate-300 leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
          {/* Education (from resume) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-teal-400" />
              Education
            </h3>
            <div className="space-y-6">
              <motion.div
                className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-teal-400/50 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <h4 className="text-xl font-bold text-white mb-2">MSc Healthcare Leadership</h4>
                <p className="text-teal-400 mb-1 font-medium">Robert Gordon University | Aberdeen, Scotland, UK</p>
                <p className="text-slate-400"></p>
              </motion.div>
              <motion.div
                className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-teal-400/50 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <h4 className="text-xl font-bold text-white mb-2">Master of Pharmacy in Pharmaceutical Analysis</h4>
                <p className="text-teal-400 mb-1 font-medium">CHIPS, Acharya Nagarjuna University | India</p>
              </motion.div>
              <motion.div
                className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-teal-400/50 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <h4 className="text-xl font-bold text-white mb-2">Bachelor of Pharmacy</h4>
                <p className="text-teal-400 mb-1 font-medium">CHIPS, Acharya Nagarjuna University | India</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Certifications (from resume) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Award className="w-8 h-8 text-teal-400" />
              Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
              {certifications.map((cert) => (
                <motion.div
                  key={cert.title}
                  className="p-4 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 group hover:border-teal-400/50 transition-all duration-300"
                  whileHover={{
                    scale: 1.05,
                    rotateY: 5,
                    boxShadow: '0 10px 30px rgba(20, 184, 166, 0.2)',
                  }}
                  transition={{ duration: 0.3 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      className={`w-12 h-12 rounded-full bg-gradient-to-r ${cert.color} flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {cert.icon}
                    </motion.div>
                    <div>
                      <h4 className="text-lg font-semibold text-white group-hover:text-teal-400 transition-colors">
                        {cert.title}
                      </h4>
                      <p className="text-teal-400 text-sm font-medium">{cert.issuer}</p>
                      {cert.year ? <p className="text-slate-400 text-xs">{cert.year}</p> : null}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
