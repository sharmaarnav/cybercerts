// CyberCerts catalogue. Edit this file, then run: node scripts/build.js
// checked: the month the entry was last compared with the issuer. Leave it out
// when the entry has not been compared, and leave unverified numbers out of exam.
'use strict';
var CERTS = [
  {
    "id": "cc",
    "code": "CC",
    "name": "Certified in Cybersecurity",
    "issuer": "isc2",
    "level": "beginner",
    "domains": [
      "blue-team",
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isc2.org/certifications/cc",
    "description": "CC certification from ISC2 is an entry-level credential covering fundamental cybersecurity concepts. It covers security principles, network security, access controls, and incident response basics.",
    "whoIsItFor": "Students, career changers, and IT professionals with no prior security experience who want to enter the cybersecurity field.",
    "topics": [
      "Security Principles",
      "Security Governance",
      "Identity and Access Management Concepts",
      "Networking and Cloud Security Concepts",
      "Security Operations and Incident Response"
    ],
    "prerequisites": {
      "experience": "No prior experience required. Basic computer literacy helpful.",
      "certs": []
    },
    "exam": {
      "price": "US$199",
      "outline": "In effect from 1 September 2026"
    },
    "careerRoles": [
      "Security Analyst",
      "Help Desk Specialist",
      "IT Support",
      "Junior SOC Analyst"
    ],
    "nextCerts": [
      "sscp",
      "security-plus",
      "network-plus"
    ],
    "prevCerts": []
  },
  {
    "id": "sscp",
    "code": "SSCP",
    "name": "Systems Security Certified Practitioner",
    "issuer": "isc2",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isc2.org/certifications/sscp",
    "description": "SSCP covers IT security operations. It covers access controls, cryptography, network security, and incident response for security practitioners with hands-on experience. It bridges the gap between entry-level credentials and the advanced CISSP.",
    "whoIsItFor": "IT administrators, network engineers, and security technicians with at least 1 year of hands-on security experience.",
    "topics": [
      "Security Concepts and Practices",
      "Access Controls",
      "Risk Identification, Monitoring and Analysis",
      "Incident Response and Recovery",
      "Cryptography",
      "Network and Communication Security",
      "Systems and Application Security"
    ],
    "prerequisites": {
      "experience": "1 year in at least one SSCP domain",
      "certs": [
        "cc",
        "security-plus"
      ]
    },
    "exam": {
      "price": "US$249",
      "outline": "In effect from 1 October 2025"
    },
    "careerRoles": [
      "Systems Administrator",
      "Security Administrator",
      "Network Security Engineer"
    ],
    "nextCerts": [
      "cissp",
      "cysa-plus"
    ],
    "prevCerts": [
      "cc",
      "security-plus"
    ]
  },
  {
    "id": "cissp",
    "code": "CISSP",
    "name": "Certified Information Systems Security Professional",
    "issuer": "isc2",
    "level": "advanced",
    "domains": [
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isc2.org/certifications/cissp",
    "description": "CISSP is the ISC2 certification for experienced security professionals. It covers eight domains, from risk management to software development security. Candidates need five years of paid experience in two or more of the domains.",
    "whoIsItFor": "Security managers, architects, and consultants with five or more years of experience.",
    "topics": [
      "Security and Risk Management",
      "Asset Security",
      "Security Architecture and Engineering",
      "Communication and Network Security",
      "Identity and Access Management",
      "Security Assessment and Testing",
      "Security Operations",
      "Software Development Security"
    ],
    "prerequisites": {
      "experience": "5 years paid experience in 2+ CISSP domains",
      "certs": [
        "sscp",
        "cism",
        "cysa-plus"
      ]
    },
    "exam": {
      "price": "US$749",
      "outline": "In effect from 15 April 2024"
    },
    "careerRoles": [
      "CISO",
      "Security Manager",
      "Security Architect",
      "Security Director",
      "IT Director"
    ],
    "nextCerts": [
      "cissp-issap",
      "cissp-issep",
      "cissp-issmp",
      "ccsp"
    ],
    "prevCerts": [
      "sscp",
      "cism"
    ]
  },
  {
    "id": "cissp-issap",
    "code": "ISSAP",
    "name": "Information Systems Security Architecture Professional",
    "issuer": "isc2",
    "level": "expert",
    "domains": [
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isc2.org/certifications",
    "description": "CISSP-ISSAP is a concentration for CISSP holders specializing in security architecture. It covers architecting security solutions across enterprise environments, covering access control systems, cryptography, and physical security integration.",
    "whoIsItFor": "Security architects and enterprise architects who hold an active CISSP and want to demonstrate deep architectural expertise.",
    "topics": [
      "Architect for Governance",
      "Security Architecture Modeling",
      "Infrastructure Security",
      "Identity & Access Management",
      "Security Operations Architecture",
      "Security Architecture Governance"
    ],
    "prerequisites": {
      "experience": "CISSP required + 2 years architecture experience",
      "certs": [
        "cissp"
      ]
    },
    "exam": {
      "price": "US$599"
    },
    "careerRoles": [
      "Security Architect",
      "Enterprise Architect",
      "Chief Security Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cissp"
    ]
  },
  {
    "id": "cissp-issep",
    "code": "ISSEP",
    "name": "Information Systems Security Engineering Professional",
    "issuer": "isc2",
    "level": "expert",
    "domains": [
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isc2.org/certifications",
    "description": "CISSP-ISSEP is the engineering concentration for CISSP holders who design, develop, and implement security capabilities into systems. It covers systems security engineering fundamentals and is particularly valued in government and defense sectors.",
    "whoIsItFor": "Security engineers, systems engineers, and DoD/government contractors who hold CISSP and specialize in security engineering.",
    "topics": [
      "Systems Security Engineering",
      "Risk Management",
      "Security Planning",
      "Systems Development"
    ],
    "prerequisites": {
      "experience": "CISSP required + 2 years engineering experience",
      "certs": [
        "cissp"
      ]
    },
    "exam": {
      "price": "US$599"
    },
    "careerRoles": [
      "Security Engineer",
      "Systems Security Engineer",
      "DoD Security Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cissp"
    ]
  },
  {
    "id": "cissp-issmp",
    "code": "ISSMP",
    "name": "Information Systems Security Management Professional",
    "issuer": "isc2",
    "level": "expert",
    "domains": [
      "management"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isc2.org/certifications",
    "description": "CISSP-ISSMP is the management concentration for CISSP holders leading security programs. It covers establishing and managing security programs, managing risk, and ensuring compliance.",
    "whoIsItFor": "Senior security managers, program directors, and CISOs who hold CISSP and need to demonstrate management excellence.",
    "topics": [
      "Leadership & Business",
      "Security Lifecycle Management",
      "Compliance",
      "Contingency Management",
      "Law & Ethics"
    ],
    "prerequisites": {
      "experience": "CISSP required + 2 years management experience",
      "certs": [
        "cissp",
        "cism"
      ]
    },
    "exam": {
      "price": "US$599"
    },
    "careerRoles": [
      "Security Director",
      "CISO",
      "VP Security",
      "Security Program Manager"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cissp",
      "cism"
    ]
  },
  {
    "id": "ccsp",
    "code": "CCSP",
    "name": "Certified Cloud Security Professional",
    "issuer": "isc2",
    "level": "advanced",
    "domains": [
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isc2.org/certifications/ccsp",
    "description": "CCSP is a vendor-neutral cloud security certification from ISC2. It covers cloud architecture, data security, platform and application security, operations, and legal and compliance topics.",
    "whoIsItFor": "Cloud architects, security engineers, and cloud compliance professionals with 3+ years of security experience working in cloud environments.",
    "topics": [
      "Cloud Concepts, Architecture and Design",
      "Cloud Data Security",
      "Cloud Platform and Infrastructure Security",
      "Cloud Application Security",
      "Cloud Security Operations",
      "Legal, Risk and Compliance"
    ],
    "prerequisites": {
      "experience": "5 years IT experience, 3 years security, 1 year cloud",
      "certs": [
        "ccsk",
        "az-500"
      ]
    },
    "exam": {
      "price": "US$599",
      "outline": "In effect from 1 August 2026"
    },
    "careerRoles": [
      "Cloud Security Architect",
      "Cloud Security Engineer",
      "Cloud CISO"
    ],
    "nextCerts": [
      "cissp"
    ],
    "prevCerts": [
      "ccsk",
      "sc-500",
      "aws-security"
    ]
  },
  {
    "id": "csslp",
    "code": "CSSLP",
    "name": "Certified Secure Software Lifecycle Professional",
    "issuer": "isc2",
    "level": "advanced",
    "domains": [
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isc2.org/certifications/csslp",
    "description": "CSSLP covers integrating security best practices throughout the software development lifecycle. It covers secure design, implementation, testing, and deployment of software applications.",
    "whoIsItFor": "Software developers, architects, and application security engineers with 4+ years of software development experience.",
    "topics": [
      "Secure Software Concepts",
      "Secure Software Lifecycle Management",
      "Secure Software Requirements",
      "Secure Software Architecture and Design",
      "Secure Software Implementation",
      "Secure Software Testing",
      "Secure Software Deployment, Operations, Maintenance",
      "Secure Software Supply Chain"
    ],
    "prerequisites": {
      "experience": "4 years software development experience, 1 year in security",
      "certs": [
        "security-plus",
        "sscp"
      ]
    },
    "exam": {
      "price": "US$599",
      "outline": "In effect from 15 September 2023"
    },
    "careerRoles": [
      "AppSec Engineer",
      "Secure SDLC Lead",
      "Software Security Manager",
      "DevSecOps Lead"
    ],
    "nextCerts": [
      "cissp"
    ],
    "prevCerts": [
      "security-plus",
      "sscp"
    ]
  },
  {
    "id": "cgrc",
    "code": "CGRC",
    "name": "Certified in Governance, Risk and Compliance",
    "issuer": "isc2",
    "level": "advanced",
    "domains": [
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isc2.org/certifications/cgrc",
    "description": "Formerly CAP, CGRC covers authorizing and maintaining information systems using risk management frameworks. It covers NIST RMF and is widely used in US government and federal contractor environments.",
    "whoIsItFor": "GRC analysts, risk managers, and compliance officers working with government or highly regulated organizations.",
    "topics": [
      "Security and Privacy Governance, Risk Management, and Compliance Program",
      "Scope of the System",
      "Selection and Approval of Framework, Security, and Privacy Controls",
      "Implementation of Security and Privacy Controls",
      "Assessment and Audit of Security and Privacy Controls",
      "System Compliance",
      "Compliance Maintenance"
    ],
    "prerequisites": {
      "experience": "2 years experience in GRC/risk management",
      "certs": [
        "security-plus",
        "cc"
      ]
    },
    "exam": {
      "price": "US$599",
      "outline": "In effect from 15 June 2024"
    },
    "careerRoles": [
      "GRC Analyst",
      "Risk Manager",
      "Compliance Officer",
      "IS Auditor"
    ],
    "nextCerts": [
      "cissp",
      "cism"
    ],
    "prevCerts": [
      "security-plus",
      "cc"
    ]
  },
  {
    "id": "hcispp",
    "code": "HCISPP",
    "name": "HealthCare Information Security and Privacy Practitioner",
    "issuer": "isc2",
    "level": "specialty",
    "domains": [
      "privacy"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "1 Dec 2026",
    "statusNote": "ISC2 discontinued HCISPP. The last exam was on 1 December 2023, and the credential became inactive on 1 December 2026.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://www.isc2.org/certifications",
    "description": "HCISPP is a specialty certification for healthcare security and privacy professionals. It covers HIPAA, healthcare regulatory requirements, and how to protect patient health information.",
    "whoIsItFor": "Healthcare IT security professionals, compliance officers, and privacy specialists working in hospitals, insurance companies, or healthcare technology.",
    "topics": [
      "Healthcare Industry",
      "Regulatory Environment",
      "Privacy & Security",
      "Information Governance",
      "Risk Management"
    ],
    "prerequisites": {
      "experience": "2 years in healthcare, IT, or security",
      "certs": [
        "security-plus",
        "cc"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Healthcare Security Officer",
      "HIPAA Compliance Analyst",
      "Health IT Privacy Specialist"
    ],
    "nextCerts": [
      "cissp",
      "cgrc"
    ],
    "prevCerts": [
      "security-plus",
      "cc"
    ]
  },
  {
    "id": "cisa",
    "code": "CISA",
    "name": "Certified Information Systems Auditor",
    "issuer": "isaca",
    "level": "advanced",
    "domains": [
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isaca.org/credentialing/cisa",
    "description": "CISA is the ISACA certification for people who audit, control and assess information systems.",
    "whoIsItFor": "IT auditors, compliance professionals, and risk analysts with 5+ years of IS audit and control experience.",
    "topics": [
      {
        "name": "Information Systems Auditing Process",
        "weight": "18%"
      },
      {
        "name": "Governance and Management of IT",
        "weight": "18%"
      },
      {
        "name": "Information Systems Acquisition, Development and Implementation",
        "weight": "12%"
      },
      {
        "name": "Information Systems Operations and Business Resilience",
        "weight": "26%"
      },
      {
        "name": "Protection of Information Assets",
        "weight": "26%"
      }
    ],
    "prerequisites": {
      "experience": "5 years IS audit/control/security experience",
      "certs": [
        "security-plus",
        "cgrc"
      ]
    },
    "exam": {
      "price": "US$575 for members, US$760 for non-members",
      "questions": "150",
      "pass": "450 on a 200 to 800 scale"
    },
    "careerRoles": [
      "IT Auditor",
      "Compliance Analyst",
      "Risk Analyst",
      "IS Auditor"
    ],
    "nextCerts": [
      "cism",
      "crisc",
      "cissp"
    ],
    "prevCerts": [
      "security-plus",
      "cgrc"
    ]
  },
  {
    "id": "cism",
    "code": "CISM",
    "name": "Certified Information Security Manager",
    "issuer": "isaca",
    "level": "advanced",
    "domains": [
      "management",
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isaca.org/credentialing/cism",
    "description": "CISM covers managing, designing, and assessing an enterprise information security program.",
    "whoIsItFor": "Security managers, program directors, and aspiring CISOs with 5 years of information security management experience.",
    "topics": [
      "Security Governance",
      "Risk Management",
      "Security Program Management",
      "Incident Management"
    ],
    "prerequisites": {
      "experience": "5 years information security management experience",
      "certs": [
        "cisa",
        "cissp",
        "cgrc"
      ]
    },
    "exam": {
      "price": "US$575 for members, US$760 for non-members"
    },
    "careerRoles": [
      "Security Manager",
      "CISO",
      "IT Manager",
      "Information Security Director"
    ],
    "nextCerts": [
      "cissp",
      "cciso",
      "aaism"
    ],
    "prevCerts": [
      "cisa",
      "cissp",
      "cgrc"
    ]
  },
  {
    "id": "crisc",
    "code": "CRISC",
    "name": "Certified in Risk and Information Systems Control",
    "issuer": "isaca",
    "level": "advanced",
    "domains": [
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isaca.org/credentialing/crisc",
    "description": "CRISC covers identifying and managing enterprise IT risk.",
    "whoIsItFor": "Risk professionals, IT managers, and business analysts with 3+ years of risk management experience across at least two CRISC domains.",
    "topics": [
      "Governance",
      "IT Risk Assessment",
      "Risk Response",
      "Monitoring & Reporting"
    ],
    "prerequisites": {
      "experience": "3 years risk management and IS control experience",
      "certs": [
        "cisa",
        "cgrc"
      ]
    },
    "exam": {
      "price": "US$575 for members, US$760 for non-members"
    },
    "careerRoles": [
      "Risk Manager",
      "IT Risk Analyst",
      "Enterprise Risk Manager"
    ],
    "nextCerts": [
      "cism",
      "cissp"
    ],
    "prevCerts": [
      "cisa",
      "cgrc"
    ]
  },
  {
    "id": "cdpse",
    "code": "CDPSE",
    "name": "Certified Data Privacy Solutions Engineer",
    "issuer": "isaca",
    "level": "intermediate",
    "domains": [
      "privacy"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isaca.org/credentialing/cdpse",
    "description": "CDPSE covers implementing privacy by design into technology solutions. It focuses on the engineering and architecture aspects of data privacy, bridging compliance requirements with technical implementation.",
    "whoIsItFor": "Privacy engineers, data architects, and developers responsible for building privacy-compliant technology solutions.",
    "topics": [
      {
        "name": "Privacy Governance",
        "weight": "20%"
      },
      {
        "name": "Privacy Risk Management and Compliance",
        "weight": "18%"
      },
      {
        "name": "Data Life Cycle Management",
        "weight": "23%"
      },
      {
        "name": "Privacy Engineering",
        "weight": "39%"
      }
    ],
    "prerequisites": {
      "experience": "2 years privacy or IT experience",
      "certs": [
        "security-plus",
        "cc"
      ]
    },
    "exam": {
      "questions": "120"
    },
    "careerRoles": [
      "Privacy Engineer",
      "Data Protection Officer",
      "Privacy Architect"
    ],
    "nextCerts": [
      "cipp-e",
      "cipm",
      "cipt"
    ],
    "prevCerts": [
      "security-plus",
      "cc"
    ]
  },
  {
    "id": "csx-p",
    "code": "CSX-P",
    "name": "Cybersecurity Nexus Practitioner",
    "issuer": "isaca",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "30 Apr 2023",
    "statusNote": "ISACA lists CSX-P as retired on 30 April 2023.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://www.isaca.org/credentialing/retired-credentials",
    "description": "CSX-P is a performance-based certification that tests practical cybersecurity skills. Unlike knowledge-based exams, candidates must demonstrate hands-on ability to identify, protect, detect, respond, and recover using the NIST Cybersecurity Framework.",
    "whoIsItFor": "Security practitioners with 3-5 years of hands-on security experience who want to validate practical skills.",
    "topics": [
      "Identify",
      "Protect",
      "Detect",
      "Respond",
      "Recover"
    ],
    "prerequisites": {
      "experience": "3 years hands-on cybersecurity experience",
      "certs": [
        "security-plus",
        "cc"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Cybersecurity Analyst",
      "SOC Analyst",
      "Security Engineer"
    ],
    "nextCerts": [
      "cism",
      "cissp"
    ],
    "prevCerts": [
      "security-plus",
      "cc"
    ]
  },
  {
    "id": "aaism",
    "code": "AAISM",
    "name": "Advanced in AI Security Management",
    "issuer": "isaca",
    "level": "advanced",
    "domains": [
      "ai-security",
      "management"
    ],
    "isAISecurity": true,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isaca.org/credentialing",
    "description": "AAISM is the ISACA certification for people who manage AI security. It covers AI governance and program management, AI risk, and AI technologies and controls.",
    "whoIsItFor": "Senior security managers and CISOs who hold CISM or CISSP and need to govern AI risk and security programs.",
    "topics": [
      "AI governance and program management",
      "AI risk management",
      "AI technologies and controls"
    ],
    "prerequisites": {
      "experience": "An active CISM or CISSP is required.",
      "certs": [
        "cism",
        "cissp"
      ]
    },
    "exam": {
      "questions": "90",
      "duration": "150 minutes",
      "pass": "450 on a 200 to 800 scale",
      "price": "US$459 for members, US$599 for non-members"
    },
    "careerRoles": [
      "AI Security Manager",
      "AI Risk Officer",
      "CISO with AI Focus",
      "AI Governance Lead"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cism",
      "cissp"
    ]
  },
  {
    "id": "itf-plus",
    "code": "Tech+",
    "name": "CompTIA Tech+",
    "formerly": "CompTIA IT Fundamentals+ (ITF+)",
    "issuer": "comptia",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.comptia.org/certifications",
    "description": "Tech+ is the CompTIA starting point for people new to IT. It covers basic IT concepts, infrastructure, applications, software development, data and security. It took over from IT Fundamentals+ (ITF+).",
    "whoIsItFor": "Absolute beginners exploring an IT or cybersecurity career with no prior technical background.",
    "topics": [
      "IT Concepts & Terminology",
      "Infrastructure",
      "Apps & Software",
      "Software Development",
      "Database Fundamentals",
      "Security",
      "Hardware"
    ],
    "prerequisites": {
      "experience": "No experience required",
      "certs": []
    },
    "exam": {
      "examCode": "FC0-U71",
      "price": "US$129"
    },
    "careerRoles": [
      "IT Support Trainee",
      "Help Desk Beginner"
    ],
    "nextCerts": [
      "a-plus",
      "network-plus",
      "cc"
    ],
    "prevCerts": []
  },
  {
    "id": "a-plus",
    "code": "A+",
    "name": "CompTIA A+",
    "issuer": "comptia",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.comptia.org/certifications",
    "description": "A+ is the CompTIA certification for IT support. It covers hardware, networking, mobile devices, operating systems, security and troubleshooting.",
    "whoIsItFor": "IT beginners looking to enter help desk, desktop support, or IT technician roles.",
    "topics": [
      "Mobile Devices",
      "Networking",
      "Hardware",
      "Virtualization & Cloud",
      "Hardware & Network Troubleshooting"
    ],
    "prerequisites": {
      "experience": "6-12 months IT hands-on experience recommended",
      "certs": [
        "itf-plus"
      ]
    },
    "exam": {
      "examCode": "220-1201 and 220-1202",
      "price": "US$548 (two exams at US$274 each)"
    },
    "careerRoles": [
      "IT Technician",
      "Help Desk",
      "Desktop Support Technician"
    ],
    "nextCerts": [
      "network-plus",
      "security-plus"
    ],
    "prevCerts": [
      "itf-plus"
    ]
  },
  {
    "id": "network-plus",
    "code": "Network+",
    "name": "CompTIA Network+",
    "issuer": "comptia",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.comptia.org/certifications",
    "description": "Network+ covers networking fundamentals, including network architecture, protocols, and troubleshooting.",
    "whoIsItFor": "IT professionals moving toward networking or security roles who need a solid networking foundation.",
    "topics": [
      "Networking Concepts",
      "Network Implementation",
      "Network Operations",
      "Network Security",
      "Network Troubleshooting"
    ],
    "prerequisites": {
      "experience": "9-12 months networking experience",
      "certs": [
        "a-plus"
      ]
    },
    "exam": {
      "examCode": "N10-009",
      "price": "US$399"
    },
    "careerRoles": [
      "Network Technician",
      "Network Administrator",
      "Junior Network Engineer"
    ],
    "nextCerts": [
      "security-plus"
    ],
    "prevCerts": [
      "a-plus"
    ]
  },
  {
    "id": "security-plus",
    "code": "Security+",
    "name": "CompTIA Security+",
    "issuer": "comptia",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "statusNote": "SY0-801 launched on 17 November 2026. The older SY0-701 exam stays available in English until 11 June 2027 and in translated versions until 13 August 2027.",
    "checked": "2026-12",
    "officialUrl": "https://www.comptia.org/certifications",
    "description": "Security+ is a vendor-neutral certification for core security skills. It covers threats and vulnerabilities, security architecture, security operations, and security program management.",
    "whoIsItFor": "IT professionals with 2 years of experience looking to transition into cybersecurity or validate baseline security knowledge.",
    "topics": [
      {
        "name": "General Security Concepts",
        "weight": "16%"
      },
      {
        "name": "Threats, Vulnerabilities, and Mitigations",
        "weight": "24%"
      },
      {
        "name": "Security Architecture",
        "weight": "19%"
      },
      {
        "name": "Security Operations",
        "weight": "27%"
      },
      {
        "name": "Security Program Management and Oversight",
        "weight": "14%"
      }
    ],
    "prerequisites": {
      "experience": "2 years IT administration with security focus",
      "certs": [
        "network-plus",
        "cc"
      ]
    },
    "exam": {
      "examCode": "SY0-801",
      "price": "US$439",
      "questions": "Up to 90",
      "duration": "90 minutes",
      "pass": "750 on a 100 to 900 scale"
    },
    "careerRoles": [
      "Security Analyst",
      "Security Engineer",
      "SOC Analyst",
      "Junior Pen Tester"
    ],
    "nextCerts": [
      "cysa-plus",
      "pentest-plus",
      "secai-plus",
      "gsec"
    ],
    "prevCerts": [
      "network-plus",
      "cc"
    ]
  },
  {
    "id": "cysa-plus",
    "code": "CySA+",
    "name": "CompTIA CySA+",
    "issuer": "comptia",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "statusNote": "CS0-004 launched on 23 June 2026. The English version of CS0-003 retired on 22 December 2026, and translated versions retire on 23 March 2027.",
    "checked": "2026-12",
    "officialUrl": "https://www.comptia.org/certifications",
    "description": "CySA+ covers the work of a security analyst, including threat detection, vulnerability management, and incident response. It sits between Security+ and more advanced analyst certifications.",
    "whoIsItFor": "Security analysts, SOC analysts, and threat hunters with 3-4 years of security experience.",
    "topics": [
      "Security Operations",
      "Vulnerability Management",
      "Incident Response",
      "Reporting & Communication"
    ],
    "prerequisites": {
      "experience": "3-4 years security operations experience",
      "certs": [
        "security-plus"
      ]
    },
    "exam": {
      "examCode": "CS0-004",
      "price": "US$439"
    },
    "careerRoles": [
      "Threat Intelligence Analyst",
      "SOC Analyst",
      "Vulnerability Analyst",
      "Threat Hunter"
    ],
    "nextCerts": [
      "securityx",
      "gsec",
      "secai-plus"
    ],
    "prevCerts": [
      "security-plus"
    ]
  },
  {
    "id": "pentest-plus",
    "code": "PenTest+",
    "name": "CompTIA PenTest+",
    "issuer": "comptia",
    "level": "intermediate",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.comptia.org/certifications",
    "description": "PenTest+ covers penetration testing and vulnerability assessment skills. It covers the full pen testing lifecycle from planning through reporting and is one of the few DoD-approved pen testing certifications.",
    "whoIsItFor": "Penetration testers and vulnerability assessors with 3-4 years of experience seeking a vendor-neutral, DoD-approved credential.",
    "topics": [
      "Engagement Management",
      "Reconnaissance",
      "Exploitation",
      "Post-Exploitation",
      "Reporting"
    ],
    "prerequisites": {
      "experience": "3-4 years IT security, Network+, Security+",
      "certs": [
        "security-plus"
      ]
    },
    "exam": {
      "examCode": "PT0-003",
      "price": "US$439"
    },
    "careerRoles": [
      "Penetration Tester",
      "Vulnerability Assessor",
      "Security Consultant"
    ],
    "nextCerts": [
      "oscp",
      "gpen",
      "ceh"
    ],
    "prevCerts": [
      "security-plus"
    ]
  },
  {
    "id": "securityx",
    "code": "SecurityX",
    "name": "CompTIA SecurityX",
    "formerly": "CASP+",
    "issuer": "comptia",
    "level": "expert",
    "domains": [
      "blue-team",
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.comptia.org/certifications",
    "description": "SecurityX, formerly CASP+, is the advanced CompTIA certification for security architects and engineers. It covers security architecture, risk management, and enterprise security operations.",
    "whoIsItFor": "Senior security architects and engineers with 10+ years of IT experience who want to remain hands-on while demonstrating mastery.",
    "topics": [
      "Security Architecture",
      "Security Operations",
      "Governance Risk & Compliance",
      "Security Engineering"
    ],
    "prerequisites": {
      "experience": "10 years IT, 5 years security, Security+, CySA+",
      "certs": [
        "security-plus",
        "cysa-plus"
      ]
    },
    "exam": {
      "examCode": "CAS-005",
      "price": "US$544"
    },
    "careerRoles": [
      "Security Architect",
      "Security Engineer",
      "Technical Security Lead"
    ],
    "nextCerts": [
      "cissp",
      "ccsp"
    ],
    "prevCerts": [
      "security-plus",
      "cysa-plus"
    ]
  },
  {
    "id": "cloud-plus",
    "code": "Cloud+",
    "name": "CompTIA Cloud+",
    "issuer": "comptia",
    "level": "intermediate",
    "domains": [
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.comptia.org/certifications",
    "description": "Cloud+ covers cloud computing, including deployment, security, and troubleshooting across multiple cloud platforms. It's vendor-neutral and covers the practical skills needed for cloud administrator roles.",
    "whoIsItFor": "IT administrators and cloud practitioners with 2-3 years of cloud experience seeking vendor-neutral validation.",
    "topics": [
      "Cloud Architecture",
      "Security",
      "Deployment",
      "Operations & Support",
      "Troubleshooting"
    ],
    "prerequisites": {
      "experience": "2-3 years IT, Network+, Security+",
      "certs": [
        "security-plus",
        "network-plus"
      ]
    },
    "exam": {
      "examCode": "CV0-004",
      "price": "US$399"
    },
    "careerRoles": [
      "Cloud Administrator",
      "Cloud Engineer",
      "Cloud Support Specialist"
    ],
    "nextCerts": [
      "ccsp",
      "sc-500",
      "aws-security"
    ],
    "prevCerts": [
      "security-plus",
      "network-plus"
    ]
  },
  {
    "id": "linux-plus",
    "code": "Linux+",
    "name": "CompTIA Linux+",
    "issuer": "comptia",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.comptia.org/certifications",
    "description": "Linux+ covers Linux administration, including system management, scripting, security hardening, and troubleshooting. It's vendor-neutral and covers skills applicable across major Linux distributions.",
    "whoIsItFor": "Linux administrators, DevOps engineers, and security professionals who work extensively with Linux systems.",
    "topics": [
      "System Management",
      "Security",
      "Scripting & Automation",
      "Troubleshooting"
    ],
    "prerequisites": {
      "experience": "12 months Linux administration experience",
      "certs": [
        "a-plus",
        "network-plus"
      ]
    },
    "exam": {
      "examCode": "XK0-006",
      "price": "US$399"
    },
    "careerRoles": [
      "Linux Administrator",
      "Systems Administrator",
      "DevOps Engineer"
    ],
    "nextCerts": [
      "security-plus",
      "gsec"
    ],
    "prevCerts": [
      "a-plus",
      "network-plus"
    ]
  },
  {
    "id": "secai-plus",
    "code": "SecAI+",
    "name": "CompTIA SecAI+",
    "issuer": "comptia",
    "level": "intermediate",
    "domains": [
      "ai-security"
    ],
    "isAISecurity": true,
    "status": "current",
    "statusNote": "Launched on 17 February 2026.",
    "checked": "2026-12",
    "officialUrl": "https://www.comptia.org/certifications",
    "description": "SecAI+ is the CompTIA certification for securing AI systems and using AI in security work. It launched in February 2026.",
    "whoIsItFor": "Security analysts and engineers who already have Security+ level knowledge and now work with AI systems.",
    "topics": [
      "AI Security Fundamentals",
      "Securing AI Systems",
      "AI Governance",
      "AI-Driven Threat Detection",
      "Responsible AI Integration"
    ],
    "prerequisites": {
      "experience": "Security+ + CySA+ recommended, or 3-4yr IT with 2yr security",
      "certs": [
        "security-plus",
        "cysa-plus"
      ]
    },
    "exam": {
      "examCode": "CY0-001",
      "price": "US$298",
      "questions": "60",
      "duration": "60 minutes"
    },
    "careerRoles": [
      "AI Security Analyst",
      "Cybersecurity AI Specialist",
      "AI Governance Analyst"
    ],
    "nextCerts": [
      "gaips",
      "goaa",
      "caisp"
    ],
    "prevCerts": [
      "security-plus",
      "cysa-plus"
    ]
  },
  {
    "id": "cct",
    "code": "CCT",
    "name": "Certified Cybersecurity Technician",
    "issuer": "eccouncil",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CCT is EC-Council's entry-level cybersecurity certification covering network fundamentals, security threats, and basic defense techniques. It provides a structured introduction to cybersecurity for beginners.",
    "whoIsItFor": "Career changers and students entering cybersecurity who want EC-Council's structured entry point.",
    "topics": [
      "Network Fundamentals",
      "Security Threats",
      "Security Controls",
      "Incident Handling",
      "Network Defense"
    ],
    "prerequisites": {
      "experience": "No prior experience required",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "IT Security Technician",
      "Network Support Specialist"
    ],
    "nextCerts": [
      "ceh",
      "cnd",
      "security-plus"
    ],
    "prevCerts": []
  },
  {
    "id": "ehe",
    "code": "EHE",
    "name": "Ethical Hacking Essentials",
    "issuer": "eccouncil",
    "level": "beginner",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "EHE introduces fundamental ethical hacking concepts including footprinting, scanning, enumeration, and vulnerability analysis. Part of EC-Council's Essentials Series for beginners.",
    "whoIsItFor": "Beginners interested in ethical hacking who want an introduction before pursuing CEH.",
    "topics": [
      "Ethical Hacking Intro",
      "Footprinting",
      "Scanning",
      "Enumeration",
      "Vulnerability Analysis",
      "Hacking Concepts"
    ],
    "prerequisites": {
      "experience": "Basic IT knowledge",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Junior Penetration Tester",
      "Security Trainee"
    ],
    "nextCerts": [
      "ceh",
      "ejpt",
      "pjpt"
    ],
    "prevCerts": []
  },
  {
    "id": "nde",
    "code": "NDE",
    "name": "Network Defense Essentials",
    "issuer": "eccouncil",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "NDE covers fundamental network defense concepts including security technologies, network monitoring, and basic incident response. Part of EC-Council's Essentials Series.",
    "whoIsItFor": "Beginners interested in network security and defense who want an introduction to blue team concepts.",
    "topics": [
      "Network Security Fundamentals",
      "Network Defense Technologies",
      "Network Traffic Monitoring",
      "Security Policies"
    ],
    "prerequisites": {
      "experience": "Basic networking knowledge",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Network Administrator",
      "Security Trainee"
    ],
    "nextCerts": [
      "cnd",
      "security-plus"
    ],
    "prevCerts": []
  },
  {
    "id": "dfe",
    "code": "DFE",
    "name": "Digital Forensics Essentials",
    "issuer": "eccouncil",
    "level": "beginner",
    "domains": [
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "DFE introduces digital forensics concepts including evidence handling, file system forensics, and network forensics. Part of EC-Council's Essentials Series for those interested in DFIR careers.",
    "whoIsItFor": "Beginners interested in digital forensics who want an introduction before pursuing CHFI or GCFE.",
    "topics": [
      "Forensics Fundamentals",
      "Evidence Handling",
      "File System Forensics",
      "Network Forensics",
      "Malware Forensics"
    ],
    "prerequisites": {
      "experience": "Basic IT knowledge",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Digital Forensics Trainee",
      "IR Trainee"
    ],
    "nextCerts": [
      "chfi",
      "gcfe",
      "ecih"
    ],
    "prevCerts": []
  },
  {
    "id": "cscu",
    "code": "CSCU",
    "name": "Certified Secure Computer User",
    "issuer": "eccouncil",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CSCU is EC-Council's security awareness certification for end users. It covers data security, network security, email security, and social engineering awareness.",
    "whoIsItFor": "Non-technical employees, end users, and anyone who wants to understand basic cybersecurity practices.",
    "topics": [
      "Data Security",
      "Network Security",
      "Email Security",
      "Web Security",
      "Social Engineering"
    ],
    "prerequisites": {
      "experience": "None required",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "End User",
      "IT Staff"
    ],
    "nextCerts": [
      "cct",
      "cc",
      "security-plus"
    ],
    "prevCerts": []
  },
  {
    "id": "ceh",
    "code": "CEH",
    "name": "Certified Ethical Hacker v13",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CEH covers ethical hacking methods across 20 modules, from footprinting to cloud hacking. Version 13 added AI-assisted techniques.",
    "whoIsItFor": "Security professionals with 2+ years experience who want to understand how attackers think and defend accordingly.",
    "topics": [
      "Ethical Hacking Intro",
      "Footprinting & Recon",
      "Scanning Networks",
      "Enumeration",
      "Vulnerability Analysis",
      "System Hacking",
      "Malware Threats",
      "Sniffing & Evasion",
      "Social Engineering",
      "Web Server Hacking",
      "SQL Injection",
      "AI-Assisted Hacking",
      "Cloud Hacking",
      "Advanced Topics"
    ],
    "prerequisites": {
      "experience": "2 years security experience, Security+",
      "certs": [
        "security-plus",
        "pentest-plus"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Penetration Tester",
      "Ethical Hacker",
      "Red Team Analyst",
      "Security Consultant"
    ],
    "nextCerts": [
      "ceh-practical",
      "cpent",
      "oscp"
    ],
    "prevCerts": [
      "security-plus",
      "pentest-plus"
    ]
  },
  {
    "id": "ceh-practical",
    "code": "CEH Practical",
    "name": "Certified Ethical Hacker Practical",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CEH Practical is a 6-hour hands-on exam testing real-world hacking skills on a live network. Candidates must exploit actual vulnerabilities to earn points, complementing the knowledge-based CEH exam.",
    "whoIsItFor": "CEH holders or experienced penetration testers who want to prove practical hacking skills beyond multiple choice.",
    "topics": [
      "Reconnaissance",
      "Scanning & Enumeration",
      "Vulnerability Analysis",
      "System Hacking",
      "Web App Hacking",
      "Forensics & Evasion"
    ],
    "prerequisites": {
      "experience": "CEH or equivalent practical experience",
      "certs": [
        "ceh"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Penetration Tester",
      "Red Team Operator",
      "Bug Bounty Hunter"
    ],
    "nextCerts": [
      "cpent",
      "oscp"
    ],
    "prevCerts": [
      "ceh"
    ]
  },
  {
    "id": "cnd",
    "code": "CND",
    "name": "Certified Network Defender",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CND covers network security, monitoring, and defense. It covers the complete network defense lifecycle from threat assessment to incident response with emphasis on practical defense techniques.",
    "whoIsItFor": "Network administrators and security professionals responsible for defending network infrastructure.",
    "topics": [
      "Network Fundamentals",
      "Network Threats",
      "Security Controls",
      "Traffic Monitoring",
      "Security Management",
      "Policy Development",
      "Incident Response"
    ],
    "prerequisites": {
      "experience": "2 years network admin with Security+ or Network+",
      "certs": [
        "security-plus",
        "nde"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Network Security Engineer",
      "SOC Analyst",
      "Network Defender"
    ],
    "nextCerts": [
      "csa",
      "cysa-plus",
      "gcih"
    ],
    "prevCerts": [
      "security-plus",
      "nde"
    ]
  },
  {
    "id": "csa",
    "code": "CSA",
    "name": "Certified SOC Analyst",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CSA covers the skills for Tier 1 and Tier 2 SOC analysts, including log management, SIEM operations, incident detection, and escalation procedures. It covers the end-to-end SOC analyst workflow.",
    "whoIsItFor": "Junior SOC analysts and help desk professionals looking to move into SOC Tier 1/2 analyst roles.",
    "topics": [
      "Security Operations Fundamentals",
      "SOC Workflows",
      "Log Management",
      "SIEM Operations",
      "Incident Detection",
      "Threat Intelligence Basics"
    ],
    "prerequisites": {
      "experience": "1-2 years IT or help desk experience",
      "certs": [
        "security-plus",
        "cnd"
      ]
    },
    "exam": {},
    "careerRoles": [
      "SOC Analyst Tier 1/2",
      "SIEM Operator",
      "Security Monitoring Analyst"
    ],
    "nextCerts": [
      "cysa-plus",
      "sc-200"
    ],
    "prevCerts": [
      "security-plus",
      "cnd"
    ]
  },
  {
    "id": "ecih",
    "code": "ECIH",
    "name": "EC-Council Certified Incident Handler",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "ECIH covers incident handling and response processes. It covers the full incident response lifecycle from preparation to post-incident review, including handling network, malware, and insider threat incidents.",
    "whoIsItFor": "Incident responders, SOC analysts, and security professionals who handle security incidents.",
    "topics": [
      "IR Introduction",
      "IR Process",
      "Network Incidents",
      "Malware Incidents",
      "Insider Threats",
      "Forensics Basics",
      "Post-Incident"
    ],
    "prerequisites": {
      "experience": "2 years security experience",
      "certs": [
        "security-plus",
        "csa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Incident Responder",
      "SOC Analyst",
      "DFIR Analyst"
    ],
    "nextCerts": [
      "gcih",
      "gcfa",
      "chfi"
    ],
    "prevCerts": [
      "security-plus",
      "csa"
    ]
  },
  {
    "id": "ctia",
    "code": "CTIA",
    "name": "Certified Threat Intelligence Analyst",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "threat-intel"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CTIA covers threat intelligence collection, analysis, and dissemination. It covers the CTI lifecycle from data gathering through intelligence production and sharing with stakeholders.",
    "whoIsItFor": "SOC analysts, threat hunters, and security professionals transitioning to threat intelligence roles.",
    "topics": [
      "TI Introduction",
      "CTI Lifecycle",
      "Data Collection",
      "Analysis & Production",
      "Intelligence Sharing"
    ],
    "prerequisites": {
      "experience": "2 years security experience",
      "certs": [
        "security-plus",
        "csa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Threat Intelligence Analyst",
      "CTI Analyst",
      "SOC Threat Hunter"
    ],
    "nextCerts": [
      "gcti",
      "ccfh"
    ],
    "prevCerts": [
      "security-plus",
      "csa"
    ]
  },
  {
    "id": "chfi",
    "code": "CHFI",
    "name": "Computer Hacking Forensic Investigator",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CHFI covers digital forensics, including evidence acquisition, analysis, and documentation. It covers hard disk forensics, network forensics, malware forensics, and cloud forensics.",
    "whoIsItFor": "Digital forensics investigators, incident responders, and law enforcement cyber investigators.",
    "topics": [
      "Forensics Intro",
      "Evidence Handling",
      "Hard Disk Forensics",
      "OS Forensics",
      "Network Forensics",
      "Web Forensics",
      "Email Forensics",
      "Cloud Forensics",
      "Malware Forensics"
    ],
    "prerequisites": {
      "experience": "2 years security or forensics experience",
      "certs": [
        "security-plus",
        "ecih"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Digital Forensics Investigator",
      "Incident Responder",
      "Cyber Investigator"
    ],
    "nextCerts": [
      "gcfa",
      "gcfe"
    ],
    "prevCerts": [
      "security-plus",
      "ecih"
    ]
  },
  {
    "id": "case-net",
    "code": "CASE .NET",
    "name": "Certified Application Security Engineer .NET",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CASE .NET covers application security skills for .NET developers, including secure coding practices, input validation, authentication, and cryptography implementation in .NET applications.",
    "whoIsItFor": ".NET developers and application security engineers responsible for securing .NET applications.",
    "topics": [
      "Secure SDLC",
      "Input Validation",
      "Authentication Security",
      "Cryptography",
      "Secure Deployment"
    ],
    "prerequisites": {
      "experience": "2 years .NET development experience",
      "certs": [
        "security-plus"
      ]
    },
    "exam": {},
    "careerRoles": [
      "AppSec Engineer (.NET)",
      "Secure .NET Developer"
    ],
    "nextCerts": [
      "csslp",
      "oswe",
      "ecde"
    ],
    "prevCerts": [
      "security-plus"
    ]
  },
  {
    "id": "case-java",
    "code": "CASE Java",
    "name": "Certified Application Security Engineer Java",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CASE Java covers application security skills for Java developers, including secure coding practices, injection prevention, authentication security, and cryptography in Java applications.",
    "whoIsItFor": "Java developers and application security engineers responsible for securing Java-based applications.",
    "topics": [
      "Secure SDLC",
      "Java Security Fundamentals",
      "Input Validation",
      "Cryptography",
      "Secure Deployment"
    ],
    "prerequisites": {
      "experience": "2 years Java development experience",
      "certs": [
        "security-plus"
      ]
    },
    "exam": {},
    "careerRoles": [
      "AppSec Engineer (Java)",
      "Secure Java Developer"
    ],
    "nextCerts": [
      "csslp",
      "oswe",
      "ecde"
    ],
    "prevCerts": [
      "security-plus"
    ]
  },
  {
    "id": "eces",
    "code": "ECES",
    "name": "EC-Council Certified Encryption Specialist",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "ECES covers cryptography, including symmetric and asymmetric encryption, PKI, and steganography. It's one of the few certifications dedicated entirely to cryptography concepts.",
    "whoIsItFor": "Security professionals who work with cryptographic systems, PKI, or need deep understanding of encryption technologies.",
    "topics": [
      "Encryption Introduction",
      "Symmetric Cryptography",
      "Asymmetric Cryptography",
      "PKI",
      "Steganography"
    ],
    "prerequisites": {
      "experience": "2 years security experience",
      "certs": [
        "cc",
        "cct"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Cryptography Specialist",
      "Security Engineer",
      "PKI Specialist"
    ],
    "nextCerts": [
      "security-plus",
      "csslp"
    ],
    "prevCerts": [
      "cc",
      "cct"
    ]
  },
  {
    "id": "ecsa",
    "code": "ECSA",
    "name": "EC-Council Certified Security Analyst",
    "issuer": "eccouncil",
    "level": "advanced",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusNote": "ECSA no longer appears in EC-Council's certification list. CPENT is the current EC-Council penetration testing credential.",
    "replacedBy": [
      "cpent"
    ],
    "checked": "2026-12",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "ECSA covers penetration testing skills with emphasis on methodology, reporting, and analysis. It builds on CEH with more structured penetration testing methodology and analytical skills.",
    "whoIsItFor": "Experienced penetration testers with CEH who want to advance toward senior consulting roles.",
    "topics": [
      "Pen Testing Methodology",
      "Reconnaissance",
      "Scanning",
      "Enumeration",
      "Exploitation",
      "Post-Exploitation"
    ],
    "prerequisites": {
      "experience": "3+ years security experience, CEH recommended",
      "certs": [
        "ceh",
        "pentest-plus"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Penetration Tester",
      "Security Analyst",
      "Vulnerability Assessment Lead"
    ],
    "nextCerts": [
      "cpent",
      "lpt-master",
      "oscp"
    ],
    "prevCerts": [
      "ceh",
      "pentest-plus"
    ]
  },
  {
    "id": "cpent",
    "code": "CPENT",
    "name": "Certified Penetration Testing Professional",
    "issuer": "eccouncil",
    "level": "advanced",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CPENT is EC-Council's advanced practical penetration testing certification. The 24-hour exam tests real-world hacking skills across multiple challenge environments including web apps, networks, and IoT/OT systems.",
    "whoIsItFor": "Experienced penetration testers who want to prove advanced practical skills with a rigorous hands-on exam.",
    "topics": [
      "Advanced Pentesting",
      "Network Pentesting",
      "Web App Pentesting",
      "Binary Exploitation",
      "IoT Pentesting",
      "OT/SCADA Pentesting"
    ],
    "prerequisites": {
      "experience": "3+ years pen testing, CEH or equivalent",
      "certs": [
        "ceh",
        "ecsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Penetration Tester",
      "Red Team Lead",
      "Advanced Ethical Hacker"
    ],
    "nextCerts": [
      "lpt-master",
      "oscp",
      "osep"
    ],
    "prevCerts": [
      "ceh"
    ]
  },
  {
    "id": "lpt-master",
    "code": "LPT Master",
    "name": "Licensed Penetration Tester Master",
    "issuer": "eccouncil",
    "level": "advanced",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "statusNote": "Awarded to candidates who score 90% or higher in the CPENT exam.",
    "checked": "2026-12",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "LPT Master is awarded to people who score 90% or higher in the CPENT exam.",
    "whoIsItFor": "Penetration testers who sit CPENT and score 90% or higher.",
    "topics": [
      "Advanced Network Pentesting",
      "Web Application Hacking",
      "Privilege Escalation",
      "Advanced Exploitation",
      "Reporting"
    ],
    "prerequisites": {
      "experience": "5+ years pen testing, CPENT required (90%+ score)",
      "certs": [
        "cpent",
        "ecsa"
      ]
    },
    "exam": {
      "pass": "90% or higher in the CPENT exam"
    },
    "careerRoles": [
      "Lead Penetration Tester",
      "Red Team Lead",
      "Principal Security Consultant"
    ],
    "nextCerts": [
      "osep",
      "cciso"
    ],
    "prevCerts": [
      "cpent"
    ]
  },
  {
    "id": "ccse-eccouncil",
    "code": "CCSE",
    "name": "EC-Council Certified Cloud Security Engineer",
    "issuer": "eccouncil",
    "level": "advanced",
    "domains": [
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "EC-Council's CCSE covers designing and implementing security controls across AWS, Azure, and GCP cloud environments. It covers cloud security architecture, DevSecOps, and container security.",
    "whoIsItFor": "Cloud security engineers and architects responsible for security across multi-cloud environments.",
    "topics": [
      "Cloud Security Fundamentals",
      "AWS Security",
      "Azure Security",
      "GCP Security",
      "Container Security",
      "DevSecOps"
    ],
    "prerequisites": {
      "experience": "2+ years cloud experience, Security+",
      "certs": [
        "security-plus",
        "cloud-plus"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Cloud Security Engineer",
      "Cloud Architect",
      "DevSecOps Engineer"
    ],
    "nextCerts": [
      "ccsp",
      "aws-security",
      "sc-500"
    ],
    "prevCerts": [
      "security-plus",
      "cloud-plus"
    ]
  },
  {
    "id": "ecde",
    "code": "ECDE",
    "name": "EC-Council Certified DevSecOps Engineer",
    "issuer": "eccouncil",
    "level": "advanced",
    "domains": [
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "ECDE covers integrating security into CI/CD pipelines and DevOps workflows. It covers secure pipeline design, container security, SAST/DAST tooling, and cloud-native security.",
    "whoIsItFor": "DevOps engineers, software engineers, and security professionals building secure CI/CD pipelines.",
    "topics": [
      "DevSecOps Fundamentals",
      "CI/CD Security",
      "Container Security",
      "Cloud-Native Security",
      "Security Automation"
    ],
    "prerequisites": {
      "experience": "2+ years DevOps or security development experience",
      "certs": [
        "security-plus",
        "case-java"
      ]
    },
    "exam": {},
    "careerRoles": [
      "DevSecOps Engineer",
      "AppSec Lead",
      "Pipeline Security Engineer"
    ],
    "nextCerts": [
      "csslp",
      "ccsp",
      "oswe"
    ],
    "prevCerts": [
      "security-plus",
      "case-java"
    ]
  },
  {
    "id": "edrp",
    "code": "EDRP",
    "name": "EC-Council Disaster Recovery Professional",
    "issuer": "eccouncil",
    "level": "intermediate",
    "domains": [
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "EDRP covers disaster recovery and business continuity planning skills. It covers risk assessment, BC/DR strategy development, implementation, and testing.",
    "whoIsItFor": "IT managers and security professionals responsible for business continuity and disaster recovery planning.",
    "topics": [
      "DR Planning",
      "Risk Assessment",
      "BC Planning",
      "Recovery Procedures",
      "Testing & Maintenance"
    ],
    "prerequisites": {
      "experience": "2 years IT or security experience",
      "certs": [
        "security-plus",
        "cc"
      ]
    },
    "exam": {},
    "careerRoles": [
      "DR Manager",
      "Business Continuity Analyst",
      "IT Continuity Planner"
    ],
    "nextCerts": [
      "cgrc",
      "cism"
    ],
    "prevCerts": [
      "security-plus",
      "cc"
    ]
  },
  {
    "id": "cciso",
    "code": "CCISO",
    "name": "Certified Chief Information Security Officer",
    "issuer": "eccouncil",
    "level": "expert",
    "domains": [
      "management"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "CCISO is an EC-Council certification for current and aspiring chief information security officers. It covers governance, risk, program management, controls and audit, and finance.",
    "whoIsItFor": "Senior security leaders and aspiring CISOs with 5+ years of information security management experience at senior levels.",
    "topics": [
      "Governance",
      "Security Risk Management",
      "Program Management",
      "Controls & Audit",
      "Finance for Security"
    ],
    "prerequisites": {
      "experience": "5 years senior security management experience",
      "certs": [
        "cism",
        "cissp",
        "cgrc"
      ]
    },
    "exam": {},
    "careerRoles": [
      "CISO",
      "VP Security",
      "Director of Security",
      "Security Executive"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cism",
      "cissp",
      "cgrc"
    ]
  },
  {
    "id": "eccouncil-ics",
    "code": "ICS/SCADA",
    "name": "EC-Council ICS/SCADA Cybersecurity",
    "issuer": "eccouncil",
    "level": "specialty",
    "domains": [
      "ics-ot"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.eccouncil.org/",
    "description": "EC-Council's ICS/SCADA certification covers securing industrial control systems and SCADA environments. It covers OT threats, ICS security controls, and regulatory compliance.",
    "whoIsItFor": "OT security professionals and IT security professionals transitioning to ICS/SCADA security roles.",
    "topics": [
      "ICS/SCADA Fundamentals",
      "OT Security Threats",
      "ICS Security Controls",
      "IR for ICS",
      "Regulatory Compliance"
    ],
    "prerequisites": {
      "experience": "2 years IT or OT experience, Security+",
      "certs": [
        "security-plus",
        "cnd"
      ]
    },
    "exam": {},
    "careerRoles": [
      "ICS Security Analyst",
      "SCADA Security Engineer",
      "OT Security Specialist"
    ],
    "nextCerts": [
      "gicsp",
      "isa-62443"
    ],
    "prevCerts": [
      "security-plus",
      "cnd"
    ]
  },
  {
    "id": "oscp",
    "code": "OSCP+",
    "name": "OffSec Certified Professional",
    "issuer": "offsec",
    "level": "intermediate",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSCP is a hands-on penetration testing certification. Candidates compromise a set of machines in a timed exam and then submit a report. OSCP+ is the renewable version, introduced in 2024.",
    "whoIsItFor": "Penetration testers with solid networking, Linux and scripting skills.",
    "topics": [
      "Enumeration & Recon",
      "Exploitation",
      "Privilege Escalation",
      "Lateral Movement",
      "Active Directory Attacks"
    ],
    "prerequisites": {
      "experience": "Solid networking, scripting (Python/Bash), and basic security knowledge",
      "certs": [
        "pentest-plus",
        "pnpt",
        "ceh"
      ]
    },
    "exam": {
      "price": "US$1,749 for the course and exam bundle, or US$2,749 a year for Learn One. The exam on its own costs US$1,699.",
      "course": "PEN-200"
    },
    "careerRoles": [
      "Penetration Tester",
      "Red Team Operator",
      "Vulnerability Researcher"
    ],
    "nextCerts": [
      "osep",
      "oswe"
    ],
    "prevCerts": [
      "pentest-plus",
      "pnpt",
      "ceh"
    ]
  },
  {
    "id": "osep",
    "code": "OSEP",
    "name": "OffSec Experienced Penetration Tester",
    "issuer": "offsec",
    "level": "advanced",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSEP covers penetration testing, including evasion techniques, process injection, advanced Active Directory attacks, and C2 operations. The exam requires full compromise of a simulated enterprise network.",
    "whoIsItFor": "Experienced penetration testers with OSCP who want to advance to senior red team and adversary simulation roles.",
    "topics": [
      "Evasion Techniques",
      "Process Injection",
      "Advanced AD Attacks",
      "Lateral Movement",
      "C2 Operations"
    ],
    "prerequisites": {
      "experience": "OSCP required, 2+ years pen testing experience",
      "certs": [
        "oscp"
      ]
    },
    "exam": {
      "price": "US$1,749 for the course and exam bundle, or US$2,749 a year for Learn One",
      "course": "SOC-200"
    },
    "careerRoles": [
      "Senior Penetration Tester",
      "Red Team Lead",
      "Adversary Simulation Specialist"
    ],
    "nextCerts": [],
    "prevCerts": [
      "oscp"
    ]
  },
  {
    "id": "oswe",
    "code": "OSWE",
    "name": "OffSec Web Expert",
    "issuer": "offsec",
    "level": "advanced",
    "domains": [
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSWE covers web application security skills through white-box testing and source code review. The exam requires exploiting web applications by analyzing source code rather than using scanners.",
    "whoIsItFor": "Web application security professionals and penetration testers who want to validate advanced code-level web security skills.",
    "topics": [
      "Source Code Review",
      "Authentication Bypass",
      "Advanced SQL Injection",
      "Deserialization",
      "File Inclusion"
    ],
    "prerequisites": {
      "experience": "OSCP or equivalent, web development experience",
      "certs": [
        "oscp",
        "ewptx"
      ]
    },
    "exam": {
      "price": "US$1,749 for the course and exam bundle, or US$2,749 a year for Learn One",
      "course": "SOC-200"
    },
    "careerRoles": [
      "Web AppSec Engineer",
      "Senior Web Penetration Tester",
      "Code Auditor"
    ],
    "nextCerts": [
      "cwee"
    ],
    "prevCerts": [
      "oscp",
      "ewptx"
    ]
  },
  {
    "id": "osed",
    "code": "OSED",
    "name": "OffSec Exploit Developer",
    "issuer": "offsec",
    "level": "advanced",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSED covers exploit development, including stack and heap overflows, SEH exploits, ASLR/DEP bypass techniques, and shellcoding. The exam requires developing working exploits for real vulnerabilities.",
    "whoIsItFor": "Advanced security researchers and exploit developers who want to prove binary exploitation skills.",
    "topics": [
      "Exploit Development",
      "Stack Overflows",
      "SEH Exploits",
      "ASLR/DEP Bypass",
      "Shellcoding"
    ],
    "prerequisites": {
      "experience": "OSCP required, strong C and assembly knowledge",
      "certs": [
        "oscp",
        "gpen"
      ]
    },
    "exam": {
      "price": "US$1,749 for the course and exam bundle, or US$2,749 a year for Learn One",
      "course": "SOC-200"
    },
    "careerRoles": [
      "Exploit Developer",
      "Vulnerability Researcher",
      "Malware Developer"
    ],
    "nextCerts": [
      "gxpn"
    ],
    "prevCerts": [
      "oscp",
      "gpen"
    ]
  },
  {
    "id": "oswp",
    "code": "OSWP",
    "name": "OffSec Wireless Professional",
    "issuer": "offsec",
    "level": "intermediate",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSWP covers wireless network security testing, including WEP, WPA/WPA2, and enterprise WiFi attacks. The practical exam requires breaking into wireless networks in a timed environment.",
    "whoIsItFor": "Penetration testers who want to specialize in wireless network security assessment.",
    "topics": [
      "802.11 Fundamentals",
      "WEP Attacks",
      "WPA/WPA2 Attacks",
      "PMKID Attacks",
      "Enterprise WiFi Attacks"
    ],
    "prerequisites": {
      "experience": "Basic networking and Linux skills, Security+",
      "certs": [
        "security-plus",
        "pentest-plus"
      ]
    },
    "exam": {
      "course": "PEN-210"
    },
    "careerRoles": [
      "Wireless Security Analyst",
      "Penetration Tester",
      "Network Security Specialist"
    ],
    "nextCerts": [
      "oscp"
    ],
    "prevCerts": [
      "security-plus",
      "pentest-plus"
    ]
  },
  {
    "id": "osda",
    "code": "OSDA",
    "name": "OffSec Defense Analyst",
    "issuer": "offsec",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSDA covers defensive security work, including log analysis, threat hunting, and detection engineering. The exam asks candidates to find attacker activity in a simulated environment.",
    "whoIsItFor": "SOC analysts and blue team professionals who want a hands-on validated defensive security credential from OffSec.",
    "topics": [
      "Log Analysis",
      "Threat Hunting",
      "Detection Engineering",
      "SIEM Operations",
      "Incident Response"
    ],
    "prerequisites": {
      "experience": "2+ years SOC or security monitoring experience",
      "certs": [
        "security-plus",
        "cysa-plus"
      ]
    },
    "exam": {
      "price": "US$1,749 for the course and exam bundle, or US$2,749 a year for Learn One",
      "course": "SOC-200"
    },
    "careerRoles": [
      "SOC Analyst",
      "Threat Hunter",
      "Detection Engineer"
    ],
    "nextCerts": [
      "gcih",
      "gcfa",
      "cdsa"
    ],
    "prevCerts": [
      "security-plus",
      "cysa-plus"
    ]
  },
  {
    "id": "osmr",
    "code": "OSMR",
    "name": "OffSec macOS Researcher",
    "issuer": "offsec",
    "level": "advanced",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusNote": "OSMR no longer appears in OffSec's certification list. The retirement date is not confirmed.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSMR covers macOS security research, including macOS internals, exploitation, and persistence mechanisms. The exam requires compromising macOS systems using advanced techniques.",
    "whoIsItFor": "Advanced security researchers and red teamers who need to target Apple macOS environments.",
    "topics": [
      "macOS Internals",
      "macOS Exploitation",
      "Privilege Escalation",
      "Persistence Mechanisms"
    ],
    "prerequisites": {
      "experience": "OSCP required, strong macOS and C knowledge",
      "certs": [
        "oscp",
        "osed"
      ]
    },
    "exam": {},
    "careerRoles": [
      "macOS Security Researcher",
      "Apple Platform Pen Tester",
      "Vulnerability Researcher"
    ],
    "nextCerts": [
      "osed"
    ],
    "prevCerts": [
      "oscp",
      "osed"
    ]
  },
  {
    "id": "gsec",
    "code": "GSEC",
    "name": "GIAC Security Essentials",
    "issuer": "giac",
    "level": "beginner",
    "domains": [
      "blue-team",
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/security-essentials-gsec/",
    "description": "GSEC covers information security beyond simple terminology and concepts, including active defense and network security.",
    "whoIsItFor": "IT professionals transitioning into security roles, system administrators seeking security validation.",
    "topics": [
      "Active Defense",
      "Network Security",
      "Cryptography",
      "Incident Handling",
      "Linux Security"
    ],
    "prerequisites": {
      "experience": "Some IT experience recommended",
      "certs": []
    },
    "exam": {
      "questions": "106",
      "duration": "4 hours",
      "pass": "72%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Security Analyst",
      "System Administrator",
      "Security Engineer"
    ],
    "nextCerts": [
      "gcih",
      "gcia"
    ],
    "prevCerts": []
  },
  {
    "id": "gcih",
    "code": "GCIH",
    "name": "GIAC Certified Incident Handler",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/certified-incident-handler-gcih/",
    "description": "GCIH shows you can detect, respond, and resolve computer security incidents using a wide range of security skills.",
    "whoIsItFor": "Incident responders, security analysts, SOC team members handling active threats.",
    "topics": [
      "Incident Response",
      "Malware Analysis",
      "Network Forensics",
      "Attack Techniques",
      "Recovery"
    ],
    "prerequisites": {
      "experience": "2 years security experience",
      "certs": [
        "gsec"
      ]
    },
    "exam": {
      "questions": "106",
      "duration": "4 hours",
      "pass": "69%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Incident Responder",
      "SOC Analyst",
      "Security Analyst"
    ],
    "nextCerts": [
      "gcfa",
      "gcfe"
    ],
    "prevCerts": [
      "gsec"
    ]
  },
  {
    "id": "gcia",
    "code": "GCIA",
    "name": "GIAC Certified Intrusion Analyst",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/certified-intrusion-analyst-gcia/",
    "description": "GCIA covers configuring and monitoring intrusion detection systems and analyzing network traffic for signs of attack.",
    "whoIsItFor": "Network defenders, SOC analysts, IDS/IPS administrators.",
    "topics": [
      "Network Traffic Analysis",
      "IDS Configuration",
      "Protocol Analysis",
      "Threat Detection"
    ],
    "prerequisites": {
      "experience": "2 years network security experience",
      "certs": [
        "gsec"
      ]
    },
    "exam": {
      "questions": "106",
      "duration": "4 hours",
      "pass": "67%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Intrusion Analyst",
      "Network Security Analyst",
      "SOC Analyst"
    ],
    "nextCerts": [
      "gcih",
      "gnfa"
    ],
    "prevCerts": [
      "gsec"
    ]
  },
  {
    "id": "gpen",
    "code": "GPEN",
    "name": "GIAC Penetration Tester",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/penetration-tester-gpen/",
    "description": "GPEN shows you can conduct penetration tests using best-practice techniques and methodologies.",
    "whoIsItFor": "Penetration testers, ethical hackers, red team members.",
    "topics": [
      "Exploitation",
      "Reconnaissance",
      "Post-Exploitation",
      "Password Attacks",
      "Scanning"
    ],
    "prerequisites": {
      "experience": "2 years security or networking experience",
      "certs": []
    },
    "exam": {
      "questions": "82",
      "duration": "3 hours",
      "pass": "73%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Penetration Tester",
      "Red Team Member",
      "Security Consultant"
    ],
    "nextCerts": [
      "gxpn",
      "gwapt"
    ],
    "prevCerts": [
      "gsec"
    ]
  },
  {
    "id": "gwapt",
    "code": "GWAPT",
    "name": "GIAC Web Application Penetration Tester",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "red-team",
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/web-application-penetration-tester-gwapt/",
    "description": "GWAPT shows you can identify and exploit web application vulnerabilities using proven techniques.",
    "whoIsItFor": "Web application pentesters, developers wanting security validation.",
    "topics": [
      "Web Exploitation",
      "SQL Injection",
      "XSS",
      "Authentication Bypass",
      "API Security"
    ],
    "prerequisites": {
      "experience": "Scripting and web knowledge",
      "certs": []
    },
    "exam": {
      "questions": "82",
      "duration": "3 hours",
      "pass": "71%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Web App Pentester",
      "Application Security Engineer"
    ],
    "nextCerts": [
      "gxpn"
    ],
    "prevCerts": [
      "gpen"
    ]
  },
  {
    "id": "gmob",
    "code": "GMOB",
    "name": "GIAC Mobile Device Security Analyst",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "red-team",
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.giac.org/certifications/",
    "description": "GMOB covers assessing and securing mobile devices and applications on iOS and Android platforms.",
    "whoIsItFor": "Mobile security testers, mobile developers, enterprise mobile administrators.",
    "topics": [
      "Mobile App Analysis",
      "iOS Security",
      "Android Security",
      "Mobile Forensics"
    ],
    "prerequisites": {
      "experience": "Mobile development or security experience",
      "certs": []
    },
    "exam": {
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Mobile Security Analyst",
      "Mobile App Pentester"
    ],
    "nextCerts": [
      "gwapt"
    ],
    "prevCerts": []
  },
  {
    "id": "grem",
    "code": "GREM",
    "name": "GIAC Reverse Engineering Malware",
    "issuer": "giac",
    "level": "advanced",
    "domains": [
      "malware",
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/reverse-engineering-malware-grem/",
    "description": "GREM covers reverse engineering malware to understand attack techniques and indicators of compromise.",
    "whoIsItFor": "Malware analysts, incident responders, threat intelligence analysts.",
    "topics": [
      "Static Analysis",
      "Dynamic Analysis",
      "Disassembly",
      "Anti-Analysis Bypass",
      "IOC Extraction"
    ],
    "prerequisites": {
      "experience": "3+ years security experience, programming knowledge",
      "certs": [
        "gcih"
      ]
    },
    "exam": {
      "questions": "66",
      "duration": "3 hours",
      "pass": "73%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Malware Analyst",
      "Threat Researcher",
      "Incident Responder"
    ],
    "nextCerts": [
      "gcfa"
    ],
    "prevCerts": [
      "gcih"
    ]
  },
  {
    "id": "gcfa",
    "code": "GCFA",
    "name": "GIAC Certified Forensic Analyst",
    "issuer": "giac",
    "level": "advanced",
    "domains": [
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/certified-forensic-analyst-gcfa/",
    "description": "GCFA covers incident response and digital forensics, including memory and disk forensics.",
    "whoIsItFor": "Digital forensic investigators, incident responders, law enforcement.",
    "topics": [
      "Memory Forensics",
      "Disk Forensics",
      "Timeline Analysis",
      "Threat Hunting",
      "Evidence Handling"
    ],
    "prerequisites": {
      "experience": "3+ years incident response or forensics",
      "certs": [
        "gcih"
      ]
    },
    "exam": {
      "questions": "82",
      "duration": "3 hours",
      "pass": "71%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Forensic Analyst",
      "DFIR Specialist",
      "Incident Responder"
    ],
    "nextCerts": [
      "gcfe",
      "gnfa"
    ],
    "prevCerts": [
      "gcih"
    ]
  },
  {
    "id": "gcfe",
    "code": "GCFE",
    "name": "GIAC Certified Forensic Examiner",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/certified-forensic-examiner-gcfe/",
    "description": "GCFE covers computer forensic examination skills for legal proceedings and evidence collection.",
    "whoIsItFor": "Law enforcement, corporate investigators, eDiscovery professionals.",
    "topics": [
      "Windows Forensics",
      "Browser Artifacts",
      "File System Analysis",
      "Email Forensics",
      "Report Writing"
    ],
    "prerequisites": {
      "experience": "IT or legal investigation background",
      "certs": []
    },
    "exam": {
      "questions": "82",
      "duration": "3 hours",
      "pass": "70%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Digital Forensic Examiner",
      "eDiscovery Analyst",
      "Corporate Investigator"
    ],
    "nextCerts": [
      "gcfa"
    ],
    "prevCerts": []
  },
  {
    "id": "gnfa",
    "code": "GNFA",
    "name": "GIAC Network Forensic Analyst",
    "issuer": "giac",
    "level": "advanced",
    "domains": [
      "dfir",
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/network-forensic-analyst-gnfa/",
    "description": "GNFA covers examining network artifacts and reconstructing events from network traffic.",
    "whoIsItFor": "Network forensic analysts, incident responders focused on network evidence.",
    "topics": [
      "PCAP Analysis",
      "Protocol Reconstruction",
      "Network Artifacts",
      "C2 Detection"
    ],
    "prerequisites": {
      "experience": "Network and security experience",
      "certs": [
        "gcia"
      ]
    },
    "exam": {
      "questions": "66",
      "duration": "3 hours",
      "pass": "70%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Network Forensic Analyst",
      "Incident Responder",
      "Threat Hunter"
    ],
    "nextCerts": [
      "gcfa"
    ],
    "prevCerts": [
      "gcia"
    ]
  },
  {
    "id": "gcld",
    "code": "GCLD",
    "name": "GIAC Cloud Security Essentials",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/cloud-security-essentials-gcld/",
    "description": "GCLD covers the basics of securing accounts, data, networks and identity across public cloud providers.",
    "whoIsItFor": "Security analysts, engineers and managers who are new to cloud security.",
    "topics": [
      "Cloud account security and identity",
      "Data protection in the cloud",
      "Networking and logging across cloud providers",
      "Risk management and compliance in the cloud"
    ],
    "prerequisites": {
      "experience": "Cloud and development experience",
      "certs": []
    },
    "exam": {
      "questions": "75",
      "duration": "2 hours",
      "pass": "61%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Cloud Security Engineer",
      "DevSecOps Engineer"
    ],
    "nextCerts": [
      "gpcs"
    ],
    "prevCerts": []
  },
  {
    "id": "gpcs",
    "code": "GPCS",
    "name": "GIAC Public Cloud Security",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/public-cloud-security-gpcs/",
    "description": "GPCS covers securing workloads across AWS, Azure, and Google Cloud Platform environments.",
    "whoIsItFor": "Multi-cloud security architects, cloud security engineers.",
    "topics": [
      "AWS Security",
      "Azure Security",
      "GCP Security",
      "Identity Federation"
    ],
    "prerequisites": {
      "experience": "Cloud administration experience",
      "certs": []
    },
    "exam": {
      "questions": "75",
      "duration": "2 hours",
      "pass": "64%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Cloud Security Architect",
      "Multi-Cloud Security Engineer"
    ],
    "nextCerts": [
      "gcld"
    ],
    "prevCerts": []
  },
  {
    "id": "gxpn",
    "code": "GXPN",
    "name": "GIAC Exploit Researcher and Advanced Penetration Tester",
    "issuer": "giac",
    "level": "expert",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/exploit-researcher-advanced-penetration-tester-gxpn/",
    "description": "GXPN covers discovering and exploiting flaws in systems and networks at an advanced level.",
    "whoIsItFor": "Experienced penetration testers, exploit developers, advanced red team operators.",
    "topics": [
      "Exploit Development",
      "Fuzzing",
      "Network Attacks",
      "Shellcode Writing",
      "Bypass Techniques"
    ],
    "prerequisites": {
      "experience": "5+ years penetration testing",
      "certs": [
        "gpen"
      ]
    },
    "exam": {
      "questions": "60",
      "duration": "3 hours",
      "pass": "67%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Exploit Developer",
      "Senior Red Team Operator",
      "Vulnerability Researcher"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gpen"
    ]
  },
  {
    "id": "gicsp",
    "code": "GICSP",
    "name": "Global Industrial Cyber Security Professional",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "ics-ot"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/global-industrial-cyber-security-professional-gicsp/",
    "description": "GICSP bridges IT and OT security, covering skills in protecting industrial control systems and critical infrastructure.",
    "whoIsItFor": "ICS engineers, SCADA administrators, industrial cybersecurity professionals.",
    "topics": [
      "ICS Architecture",
      "OT Protocols",
      "Industrial Network Security",
      "Incident Response",
      "Risk Assessment"
    ],
    "prerequisites": {
      "experience": "IT or OT background",
      "certs": []
    },
    "exam": {
      "questions": "82",
      "duration": "3 hours",
      "pass": "71%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "ICS Security Engineer",
      "OT Security Analyst",
      "SCADA Security Specialist"
    ],
    "nextCerts": [
      "grid"
    ],
    "prevCerts": []
  },
  {
    "id": "grid",
    "code": "GRID",
    "name": "GIAC Response and Industrial Defense",
    "issuer": "giac",
    "level": "advanced",
    "domains": [
      "ics-ot",
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/response-industrial-defense-grid/",
    "description": "GRID covers monitoring and responding to incidents within industrial control system environments.",
    "whoIsItFor": "ICS incident responders, OT security teams, critical infrastructure defenders.",
    "topics": [
      "ICS Threat Hunting",
      "OT Incident Response",
      "ICS Forensics",
      "Adversary Emulation"
    ],
    "prerequisites": {
      "experience": "ICS security experience",
      "certs": [
        "gicsp"
      ]
    },
    "exam": {
      "questions": "75",
      "duration": "2 hours",
      "pass": "74%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "ICS Incident Responder",
      "OT Threat Hunter",
      "Critical Infrastructure Security"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gicsp"
    ]
  },
  {
    "id": "gpyc",
    "code": "GPYC",
    "name": "GIAC Python Coder",
    "issuer": "giac",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.giac.org/certifications/",
    "description": "GPYC shows you can write Python scripts for security automation, data analysis, and tool development.",
    "whoIsItFor": "Security professionals learning Python, analysts wanting to automate tasks.",
    "topics": [
      "Python Scripting",
      "Data Manipulation",
      "Network Programming",
      "Security Automation"
    ],
    "prerequisites": {
      "experience": "Basic programming concepts",
      "certs": []
    },
    "exam": {
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Security Developer",
      "Automation Engineer",
      "Security Analyst"
    ],
    "nextCerts": [
      "gsec"
    ],
    "prevCerts": []
  },
  {
    "id": "gweb",
    "code": "GWEB",
    "name": "GIAC Certified Web Application Defender",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "appsec",
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.giac.org/certifications/",
    "description": "GWEB covers defending web applications including secure coding, authentication, and vulnerability remediation.",
    "whoIsItFor": "Web developers, application security engineers, DevSecOps practitioners.",
    "topics": [
      "Secure Coding",
      "Authentication Security",
      "Input Validation",
      "Cryptography",
      "API Security"
    ],
    "prerequisites": {
      "experience": "Web development experience",
      "certs": []
    },
    "exam": {
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Application Security Engineer",
      "Secure Developer",
      "DevSecOps Engineer"
    ],
    "nextCerts": [
      "gwapt"
    ],
    "prevCerts": []
  },
  {
    "id": "gdat",
    "code": "GDAT",
    "name": "GIAC Defending Advanced Threats",
    "issuer": "giac",
    "level": "advanced",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.giac.org/certifications/",
    "description": "GDAT covers defensive skills against sophisticated threats, including APT detection and response.",
    "whoIsItFor": "Senior defenders, threat hunters, blue team leads.",
    "topics": [
      "APT Detection",
      "Threat Hunting",
      "Advanced Analysis",
      "Defense Architecture"
    ],
    "prerequisites": {
      "experience": "5+ years security",
      "certs": [
        "gcih",
        "gcia"
      ]
    },
    "exam": {
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Threat Hunter",
      "Senior Security Analyst",
      "Blue Team Lead"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gcih"
    ]
  },
  {
    "id": "gstrt",
    "code": "GSTRT",
    "name": "GIAC Strategic Planning, Policy, and Leadership",
    "issuer": "giac",
    "level": "advanced",
    "domains": [
      "grc",
      "management"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.giac.org/certifications/",
    "description": "GSTRT covers cybersecurity strategy, policy development, and security leadership.",
    "whoIsItFor": "CISOs, security managers, policy developers.",
    "topics": [
      "Security Strategy",
      "Policy Development",
      "Risk Management",
      "Leadership"
    ],
    "prerequisites": {
      "experience": "7+ years security experience",
      "certs": [
        "cissp",
        "cism"
      ]
    },
    "exam": {
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "CISO",
      "Security Director",
      "Security Manager"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cissp"
    ]
  },
  {
    "id": "gcti",
    "code": "GCTI",
    "name": "GIAC Cyber Threat Intelligence",
    "issuer": "giac",
    "level": "advanced",
    "domains": [
      "threat-intel"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/cyber-threat-intelligence-gcti/",
    "description": "GCTI covers producing, consuming, and applying cyber threat intelligence to improve security posture.",
    "whoIsItFor": "Threat intelligence analysts, SOC leads, security researchers.",
    "topics": [
      "Intelligence Production",
      "Threat Actor Analysis",
      "OSINT",
      "STIX/TAXII",
      "CTI Platforms"
    ],
    "prerequisites": {
      "experience": "3+ years security experience",
      "certs": []
    },
    "exam": {
      "questions": "82",
      "duration": "3 hours",
      "pass": "71%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "Threat Intelligence Analyst",
      "CTI Lead",
      "Threat Researcher"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gcih"
    ]
  },
  {
    "id": "gasae",
    "code": "GASAE",
    "name": "GIAC AI Security Automation Engineer",
    "issuer": "giac",
    "level": "intermediate",
    "domains": [
      "ai-security",
      "blue-team"
    ],
    "isAISecurity": true,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/ai-security-automation-engineer-gasae",
    "description": "GASAE shows you can apply automation and AI across offensive, defensive and cloud security operations, including GenAI-assisted threat detection and response.",
    "whoIsItFor": "SOC analysts working with AI systems, ML security engineers, AI product security teams.",
    "topics": [
      "ML Pipeline Security",
      "AI Attack Detection",
      "Model Monitoring",
      "AI Incident Response"
    ],
    "prerequisites": {
      "experience": "Security operations and ML basics",
      "certs": [
        "gsec"
      ]
    },
    "exam": {
      "questions": "82",
      "duration": "3 hours",
      "pass": "70%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "AI Security Operations Analyst",
      "ML Security Engineer"
    ],
    "nextCerts": [
      "gaipt"
    ],
    "prevCerts": [
      "gsec"
    ]
  },
  {
    "id": "goaa",
    "code": "GOAA",
    "name": "GIAC Offensive AI Analyst",
    "issuer": "giac",
    "level": "advanced",
    "domains": [
      "ai-security",
      "red-team"
    ],
    "isAISecurity": true,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/offensive-ai-analyst-goaa",
    "description": "GOAA covers offensive uses of AI, including deepfake-enabled phishing, automated vulnerability discovery, and AI-driven attack simulation.",
    "whoIsItFor": "Red teamers targeting AI systems, ML security researchers, AI product penetration testers.",
    "topics": [
      "Adversarial Attacks",
      "Model Extraction",
      "Prompt Injection",
      "AI System Assessment"
    ],
    "prerequisites": {
      "experience": "Pentesting and ML experience",
      "certs": [
        "gpen"
      ]
    },
    "exam": {
      "questions": "56",
      "duration": "2 hours",
      "pass": "67%",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "AI Security Researcher",
      "ML Red Team",
      "AI Pentester"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gpen"
    ]
  },
  {
    "id": "gaips",
    "code": "GAIPS",
    "name": "GIAC AI Platform Security",
    "issuer": "giac",
    "level": "beginner",
    "domains": [
      "ai-security",
      "grc"
    ],
    "isAISecurity": true,
    "status": "current",
    "statusNote": "On general sale since 28 July 2026.",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/ai-security-platform-security-gaips",
    "description": "GAIPS covers auditing and securing generative AI applications and the pipelines used to build with large language models.",
    "whoIsItFor": "Security professionals new to AI, GRC analysts, AI product managers.",
    "topics": [
      "AI Risk Assessment",
      "AI Governance",
      "Responsible AI",
      "AI Threat Models"
    ],
    "prerequisites": {
      "experience": "Basic security knowledge",
      "certs": []
    },
    "exam": {
      "questions": "54",
      "duration": "2 hours",
      "price": "US$999",
      "validity": "4 years, US$499 to renew"
    },
    "careerRoles": [
      "AI Security Analyst",
      "GRC Analyst",
      "AI Product Manager"
    ],
    "nextCerts": [
      "gasae"
    ],
    "prevCerts": []
  },
  {
    "id": "ejpt",
    "code": "eJPT",
    "name": "INE Junior Penetration Tester",
    "issuer": "ine",
    "level": "beginner",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://ine.com/security",
    "description": "eJPT is a practical entry-level penetration testing certification covering network and web application testing fundamentals.",
    "whoIsItFor": "Beginners entering penetration testing, students in cybersecurity programs.",
    "topics": [
      "Network Scanning",
      "Exploitation Basics",
      "Web App Testing",
      "Reporting"
    ],
    "prerequisites": {
      "experience": "Basic networking and Linux knowledge",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Junior Penetration Tester",
      "Security Analyst"
    ],
    "nextCerts": [
      "ecpptv2",
      "ceh"
    ],
    "prevCerts": []
  },
  {
    "id": "ecpptv2",
    "code": "eCPPT",
    "name": "INE Certified Professional Penetration Tester",
    "issuer": "ine",
    "level": "intermediate",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://ine.com/security",
    "description": "eCPPT is a practical penetration testing certification covering advanced network attacks, exploitation, and reporting.",
    "whoIsItFor": "Junior pentesters ready to advance, security professionals seeking practical validation.",
    "topics": [
      "Network Pivoting",
      "Buffer Overflows",
      "Metasploit",
      "Post-Exploitation",
      "Reporting"
    ],
    "prerequisites": {
      "experience": "6 months pentesting experience",
      "certs": [
        "ejpt"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Penetration Tester",
      "Red Team Analyst"
    ],
    "nextCerts": [
      "ecptx"
    ],
    "prevCerts": [
      "ejpt"
    ]
  },
  {
    "id": "ecptx",
    "code": "eCPTX",
    "name": "INE Certified Penetration Tester eXtreme",
    "issuer": "ine",
    "level": "advanced",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://ine.com/security",
    "description": "eCPTX covers penetration testing, including Active Directory attacks and custom exploit development.",
    "whoIsItFor": "Senior penetration testers, red team operators.",
    "topics": [
      "Active Directory Attacks",
      "Lateral Movement",
      "Custom Exploits",
      "Evasion",
      "Red Team Ops"
    ],
    "prerequisites": {
      "experience": "2+ years pentesting",
      "certs": [
        "ecpptv2"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Penetration Tester",
      "Red Team Lead"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ecpptv2"
    ]
  },
  {
    "id": "ewpt",
    "code": "eWPT",
    "name": "INE Web Application Penetration Tester",
    "issuer": "ine",
    "level": "intermediate",
    "domains": [
      "red-team",
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://ine.com/security",
    "description": "eWPT covers web application penetration testing, including OWASP Top 10 and advanced web vulnerabilities.",
    "whoIsItFor": "Web application pentesters, developers learning offensive security.",
    "topics": [
      "OWASP Testing",
      "SQL Injection",
      "XSS",
      "CSRF",
      "API Testing"
    ],
    "prerequisites": {
      "experience": "Web development or security background",
      "certs": [
        "ejpt"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Web App Pentester",
      "Application Security Engineer"
    ],
    "nextCerts": [
      "ewptx"
    ],
    "prevCerts": [
      "ejpt"
    ]
  },
  {
    "id": "ewptx",
    "code": "eWPTX",
    "name": "INE Web Application Penetration Tester eXtreme",
    "issuer": "ine",
    "level": "advanced",
    "domains": [
      "red-team",
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://ine.com/security",
    "description": "eWPTX covers web application security testing, including modern frameworks and complex vulnerability chains.",
    "whoIsItFor": "Senior web pentesters, bug bounty hunters.",
    "topics": [
      "Advanced Injection",
      "Deserialization",
      "OAuth/SAML Attacks",
      "GraphQL Security",
      "Complex Chains"
    ],
    "prerequisites": {
      "experience": "2+ years web pentesting",
      "certs": [
        "ewpt"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Web Pentester",
      "Bug Bounty Hunter"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ewpt"
    ]
  },
  {
    "id": "emapt",
    "code": "eMAPT",
    "name": "INE Mobile Application Penetration Tester",
    "issuer": "ine",
    "level": "intermediate",
    "domains": [
      "red-team",
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://ine.com/security",
    "description": "eMAPT covers assessing Android and iOS mobile applications for security vulnerabilities.",
    "whoIsItFor": "Mobile security researchers, app developers, mobile pentesters.",
    "topics": [
      "Android Security",
      "iOS Security",
      "Mobile API Testing",
      "Reverse Engineering"
    ],
    "prerequisites": {
      "experience": "Mobile development or security experience",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Mobile Security Analyst",
      "Mobile Pentester"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ejpt"
    ]
  },
  {
    "id": "edfir",
    "code": "eCDFP",
    "name": "INE Certified Digital Forensics Professional",
    "issuer": "ine",
    "level": "intermediate",
    "domains": [
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://ine.com/security",
    "description": "eCDFP covers digital forensics: evidence acquisition, analysis, and reporting.",
    "whoIsItFor": "Digital forensic investigators, incident responders, law enforcement.",
    "topics": [
      "Evidence Acquisition",
      "Disk Forensics",
      "Memory Analysis",
      "Report Writing"
    ],
    "prerequisites": {
      "experience": "IT or investigative background",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Digital Forensic Investigator",
      "Incident Responder"
    ],
    "nextCerts": [
      "gcfa"
    ],
    "prevCerts": []
  },
  {
    "id": "ecir",
    "code": "eCIR",
    "name": "INE Certified Incident Responder",
    "issuer": "ine",
    "level": "intermediate",
    "domains": [
      "dfir",
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://ine.com/security",
    "description": "eCIR covers detecting, analyzing, and responding to cyber security incidents in enterprise environments.",
    "whoIsItFor": "Incident responders, SOC analysts, blue team members.",
    "topics": [
      "Incident Detection",
      "Log Analysis",
      "Malware Triage",
      "Remediation"
    ],
    "prerequisites": {
      "experience": "6 months security experience",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Incident Responder",
      "SOC Analyst",
      "Blue Team Member"
    ],
    "nextCerts": [
      "gcih"
    ],
    "prevCerts": []
  },
  {
    "id": "ecthp",
    "code": "eCTHP",
    "name": "INE Certified Threat Hunting Professional",
    "issuer": "ine",
    "level": "advanced",
    "domains": [
      "threat-intel",
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://ine.com/security",
    "description": "eCTHP covers proactive threat hunting using threat intelligence, behavioral analysis, and hunting frameworks.",
    "whoIsItFor": "Threat hunters, senior SOC analysts, threat intelligence analysts.",
    "topics": [
      "Threat Hunting Frameworks",
      "Behavioral Analysis",
      "SIEM Hunting",
      "TTP Analysis"
    ],
    "prerequisites": {
      "experience": "3+ years security experience",
      "certs": [
        "ecir"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Threat Hunter",
      "Senior SOC Analyst",
      "CTI Analyst"
    ],
    "nextCerts": [
      "gcti"
    ],
    "prevCerts": [
      "ecir"
    ]
  },
  {
    "id": "pnpt",
    "code": "PNPT",
    "name": "Practical Network Penetration Tester",
    "issuer": "tcm",
    "level": "intermediate",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://certifications.tcm-sec.com/",
    "description": "PNPT is a practical penetration testing certification requiring a full pentest report on a simulated enterprise network.",
    "whoIsItFor": "Aspiring penetration testers, security engineers seeking practical validation.",
    "topics": [
      "AD Exploitation",
      "Network Pivoting",
      "OSINT",
      "Post-Exploitation",
      "Report Writing"
    ],
    "prerequisites": {
      "experience": "Basic networking knowledge",
      "certs": [
        "ejpt"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Penetration Tester",
      "Junior Red Teamer"
    ],
    "nextCerts": [
      "oscp",
      "gpen"
    ],
    "prevCerts": [
      "ejpt"
    ]
  },
  {
    "id": "cbbh",
    "code": "CWES",
    "name": "HTB Certified Web Exploitation Specialist",
    "formerly": "Certified Bug Bounty Hunter (CBBH)",
    "issuer": "htb",
    "level": "intermediate",
    "domains": [
      "red-team",
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "statusNote": "Hack The Box renamed CBBH to CWES. This page keeps its old address.",
    "checked": "2026-12",
    "officialUrl": "https://academy.hackthebox.com/",
    "description": "CWES, formerly CBBH, covers finding and exploiting web application vulnerabilities, including the OWASP Top 10.",
    "whoIsItFor": "Bug bounty hunters, web pentesters, web developers.",
    "topics": [
      "Web Vulnerability Research",
      "OWASP Testing",
      "API Security",
      "Reporting",
      "Burp Suite"
    ],
    "prerequisites": {
      "experience": "Basic web knowledge",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Bug Bounty Hunter",
      "Web Pentester",
      "Application Security Engineer"
    ],
    "nextCerts": [
      "gwapt",
      "ewptx"
    ],
    "prevCerts": []
  },
  {
    "id": "cpts",
    "code": "CPTS",
    "name": "Certified Penetration Testing Specialist",
    "issuer": "htb",
    "level": "advanced",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://academy.hackthebox.com/",
    "description": "CPTS is a highly practical advanced penetration testing certification requiring exploitation of a full enterprise network.",
    "whoIsItFor": "Experienced penetration testers, red team operators.",
    "topics": [
      "Active Directory",
      "Web Exploitation",
      "Network Attacks",
      "Post-Exploitation",
      "Custom Exploits"
    ],
    "prerequisites": {
      "experience": "2+ years pentesting",
      "certs": [
        "ejpt",
        "pnpt"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Penetration Tester",
      "Red Team Operator"
    ],
    "nextCerts": [
      "oscp",
      "gxpn"
    ],
    "prevCerts": [
      "pnpt"
    ]
  },
  {
    "id": "cdsa",
    "code": "CDSA",
    "name": "Certified Defensive Security Analyst",
    "issuer": "htb",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://academy.hackthebox.com/",
    "description": "CDSA covers defensive security, including SOC operations, log analysis, and incident response.",
    "whoIsItFor": "SOC analysts, blue team members, incident responders.",
    "topics": [
      "Log Analysis",
      "SIEM Operations",
      "Incident Response",
      "Threat Detection"
    ],
    "prerequisites": {
      "experience": "Basic security and networking",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "SOC Analyst",
      "Blue Team Analyst",
      "Incident Responder"
    ],
    "nextCerts": [
      "gcih"
    ],
    "prevCerts": []
  },
  {
    "id": "cwee",
    "code": "CWEE",
    "name": "Certified Web Exploitation Expert",
    "issuer": "htb",
    "level": "expert",
    "domains": [
      "red-team",
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://academy.hackthebox.com/",
    "description": "CWEE covers web application exploitation, including advanced vulnerability research and zero-day discovery.",
    "whoIsItFor": "Experienced web security researchers, senior bug bounty hunters.",
    "topics": [
      "Advanced Web Exploitation",
      "Vulnerability Research",
      "Custom Exploits",
      "Zero-Day Discovery"
    ],
    "prerequisites": {
      "experience": "3+ years web security research",
      "certs": [
        "cbbh",
        "cpts"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Web Security Researcher",
      "Senior Bug Bounty Hunter",
      "Security Researcher"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cbbh"
    ]
  },
  {
    "id": "ccna-sec",
    "code": "CCNA Sec",
    "name": "Cisco CCNA Security",
    "issuer": "cisco",
    "level": "beginner",
    "domains": [
      "blue-team",
      "grc"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusNote": "Cisco retired CCNA Security. CCNA Cybersecurity is the closest current associate credential for security operations.",
    "replacedBy": [
      "cyberops-assoc"
    ],
    "checked": "2026-12",
    "officialUrl": "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html",
    "description": "Cisco CCNA Security covers network security, including firewalls, VPNs, and security policies.",
    "whoIsItFor": "Network administrators adding security skills, IT professionals entering network security.",
    "topics": [
      "Network Security Fundamentals",
      "Firewall Configuration",
      "VPN Implementation",
      "AAA Security",
      "IPS/IDS"
    ],
    "prerequisites": {
      "experience": "CCNA or equivalent networking knowledge",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Network Security Engineer",
      "Security Administrator"
    ],
    "nextCerts": [
      "ccnp-sec"
    ],
    "prevCerts": []
  },
  {
    "id": "ccnp-sec",
    "code": "CCNP Sec",
    "name": "Cisco CCNP Security",
    "issuer": "cisco",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html",
    "description": "Cisco CCNP Security covers securing Cisco networks including firewalls, VPNs, and advanced threat protection.",
    "whoIsItFor": "Senior network security engineers, Cisco security architects.",
    "topics": [
      "Advanced Firewall",
      "Secure Access",
      "Network Detection",
      "Cloud Security",
      "Automation"
    ],
    "prerequisites": {
      "experience": "3+ years security experience",
      "certs": [
        "ccna-sec"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Network Security Engineer",
      "Security Architect"
    ],
    "nextCerts": [
      "ccie-sec"
    ],
    "prevCerts": []
  },
  {
    "id": "ccie-sec",
    "code": "CCIE Sec",
    "name": "Cisco CCIE Security",
    "issuer": "cisco",
    "level": "expert",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html",
    "description": "Cisco CCIE Security is an expert-level Cisco certification covering expert network security design and implementation.",
    "whoIsItFor": "Expert network security engineers, enterprise security architects.",
    "topics": [
      "Expert Security Design",
      "Implementation",
      "Troubleshooting",
      "Optimization"
    ],
    "prerequisites": {
      "experience": "5-7 years enterprise security",
      "certs": [
        "ccnp-sec"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Enterprise Security Architect",
      "Network Security Expert"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ccnp-sec"
    ]
  },
  {
    "id": "cyberops-assoc",
    "code": "CCNA Cybersecurity",
    "name": "Cisco CCNA Cybersecurity",
    "formerly": "Cisco CyberOps Associate",
    "issuer": "cisco",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "statusNote": "Renamed on 3 February 2026.",
    "checked": "2026-12",
    "officialUrl": "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html",
    "description": "CCNA Cybersecurity, formerly CyberOps Associate, covers the skills for a security operations center analyst role: monitoring, threat detection and incident response.",
    "whoIsItFor": "Aspiring SOC analysts, entry-level security professionals.",
    "topics": [
      "Security Monitoring",
      "Threat Analysis",
      "Incident Response",
      "Network Forensics"
    ],
    "prerequisites": {
      "experience": "Basic networking and IT knowledge",
      "certs": []
    },
    "exam": {
      "examCode": "200-201",
      "questions": "95 to 105",
      "duration": "120 minutes",
      "price": "US$300",
      "validity": "3 years"
    },
    "careerRoles": [
      "SOC Analyst",
      "Cybersecurity Analyst"
    ],
    "nextCerts": [
      "cyberops-pro",
      "gcih"
    ],
    "prevCerts": []
  },
  {
    "id": "cyberops-pro",
    "code": "CCNP Cybersecurity",
    "name": "Cisco CCNP Cybersecurity",
    "formerly": "Cisco CyberOps Professional",
    "issuer": "cisco",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "statusNote": "Renamed in 2026.",
    "checked": "2026-12",
    "officialUrl": "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html",
    "description": "CCNP Cybersecurity, formerly CyberOps Professional, covers advanced security operations: threat hunting, forensics and automation.",
    "whoIsItFor": "Experienced SOC analysts, senior blue team members.",
    "topics": [
      "Advanced Threat Analysis",
      "Threat Hunting",
      "Security Automation",
      "Forensics"
    ],
    "prerequisites": {
      "experience": "2+ years SOC experience",
      "certs": [
        "cyberops-assoc"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior SOC Analyst",
      "Threat Hunter"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cyberops-assoc"
    ]
  },
  {
    "id": "ccst-cyber",
    "code": "CCST Cyber",
    "name": "Cisco Certified Support Technician Cybersecurity",
    "issuer": "cisco",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html",
    "description": "Cisco CCST Cybersecurity covers security skills for IT support technicians managing secure environments.",
    "whoIsItFor": "IT support staff, help desk professionals, students.",
    "topics": [
      "Security Fundamentals",
      "Basic Threat Awareness",
      "Security Tools",
      "Compliance Basics"
    ],
    "prerequisites": {
      "experience": "Basic IT support experience",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "IT Support Technician",
      "Help Desk Analyst"
    ],
    "nextCerts": [
      "cyberops-assoc",
      "security-plus"
    ],
    "prevCerts": []
  },
  {
    "id": "pccet",
    "code": "PCCET",
    "name": "Palo Alto Networks Certified Cybersecurity Entry-level Technician",
    "issuer": "paloalto",
    "level": "beginner",
    "domains": [
      "blue-team",
      "cloud"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "By 31 Jul 2025",
    "statusNote": "Retired when Palo Alto Networks moved to role-based certifications. The closest current options are the Cybersecurity Apprentice and Cybersecurity Practitioner certifications.",
    "replacedBy": [
      "pan-cyber-practitioner"
    ],
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "PCCET covers cybersecurity and next-generation security platforms.",
    "whoIsItFor": "IT professionals starting in security, students seeking vendor certification.",
    "topics": [
      "Security Fundamentals",
      "Network Security",
      "Cloud Security Basics",
      "SOC Fundamentals"
    ],
    "prerequisites": {
      "experience": "Basic IT knowledge",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Entry Security Technician",
      "IT Support"
    ],
    "nextCerts": [
      "pcnsa"
    ],
    "prevCerts": []
  },
  {
    "id": "pcnsa",
    "code": "PCNSA",
    "name": "Palo Alto Networks Certified Network Security Administrator",
    "issuer": "paloalto",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "By 31 Jul 2025",
    "statusNote": "Retired when Palo Alto Networks moved to role-based certifications. The closest current options are Network Security Professional and Next-Generation Firewall Engineer.",
    "replacedBy": [
      "pan-netsec-pro"
    ],
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "PCNSA covers operating and managing Palo Alto Networks next-generation firewalls.",
    "whoIsItFor": "Network security administrators managing Palo Alto NGFWs.",
    "topics": [
      "NGFW Administration",
      "Security Policy",
      "Threat Prevention",
      "Monitoring"
    ],
    "prerequisites": {
      "experience": "6+ months Palo Alto NGFW experience",
      "certs": [
        "pccet"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Network Security Administrator",
      "Firewall Engineer"
    ],
    "nextCerts": [
      "pcnse"
    ],
    "prevCerts": [
      "pccet"
    ]
  },
  {
    "id": "pcnse",
    "code": "PCNSE",
    "name": "Palo Alto Networks Certified Network Security Engineer",
    "issuer": "paloalto",
    "level": "advanced",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "By 31 Jul 2025",
    "statusNote": "Retired when Palo Alto Networks moved to role-based certifications. The closest current options are Network Security Professional and Next-Generation Firewall Engineer.",
    "replacedBy": [
      "pan-netsec-pro"
    ],
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "PCNSE covers designing, deploying, and troubleshooting Palo Alto Networks security platforms.",
    "whoIsItFor": "Senior network security engineers, Palo Alto architecture specialists.",
    "topics": [
      "Advanced NGFW",
      "Panorama Management",
      "Security Design",
      "Troubleshooting"
    ],
    "prerequisites": {
      "experience": "3+ years Palo Alto experience",
      "certs": [
        "pcnsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Security Engineer",
      "Security Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "pcnsa"
    ]
  },
  {
    "id": "pcsae",
    "code": "PCSAE",
    "name": "Palo Alto Networks Certified Security Automation Engineer",
    "issuer": "paloalto",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "vendor"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "By 31 Jul 2025",
    "statusNote": "Retired when Palo Alto Networks moved to role-based certifications. The closest current options are XSOAR Engineer.",
    "replacedBy": [
      "pan-secops-pro"
    ],
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "PCSAE covered security orchestration, automation and response with Palo Alto Networks Cortex XSOAR.",
    "whoIsItFor": "Security automation engineers and SOC engineers who worked with Cortex XSOAR.",
    "topics": [
      "Playbook development",
      "Incident management",
      "Automation and integrations",
      "SOAR architecture"
    ],
    "prerequisites": {
      "experience": "Networking and cloud knowledge",
      "certs": [
        "pcnsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "SASE Administrator",
      "Cloud Security Engineer"
    ],
    "nextCerts": [
      "pcnse"
    ],
    "prevCerts": [
      "pcnsa"
    ]
  },
  {
    "id": "pccse",
    "code": "PCCSE",
    "name": "Prisma Certified Cloud Security Engineer",
    "issuer": "paloalto",
    "level": "advanced",
    "domains": [
      "cloud"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "By 31 Jul 2025",
    "statusNote": "Retired when Palo Alto Networks moved to role-based certifications. The closest current options are Cloud Security Professional and Cloud Security Engineer.",
    "replacedBy": [
      "pan-cloud-pro"
    ],
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "PCCSE covers deploying and managing Prisma Cloud for multi-cloud security posture management.",
    "whoIsItFor": "Cloud security engineers, DevSecOps practitioners using Prisma Cloud.",
    "topics": [
      "Prisma Cloud",
      "CSPM",
      "Container Security",
      "IaC Scanning"
    ],
    "prerequisites": {
      "experience": "Cloud security experience",
      "certs": [
        "pcsae"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Cloud Security Engineer",
      "CSPM Specialist"
    ],
    "nextCerts": [],
    "prevCerts": [
      "pcsae"
    ]
  },
  {
    "id": "pcdra",
    "code": "PCDRA",
    "name": "Palo Alto Networks Certified Detection and Remediation Analyst",
    "issuer": "paloalto",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "dfir"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "By 31 Jul 2025",
    "statusNote": "Retired when Palo Alto Networks moved to role-based certifications. The closest current options are XDR Analyst and XDR Engineer.",
    "replacedBy": [
      "pan-secops-pro"
    ],
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "PCDRA covers using Cortex XDR for threat detection, investigation, and incident remediation.",
    "whoIsItFor": "SOC analysts using Cortex XDR, incident responders.",
    "topics": [
      "Cortex XDR",
      "Threat Detection",
      "Incident Investigation",
      "Remediation"
    ],
    "prerequisites": {
      "experience": "SOC experience",
      "certs": [
        "pccet"
      ]
    },
    "exam": {},
    "careerRoles": [
      "SOC Analyst",
      "Detection Engineer"
    ],
    "nextCerts": [
      "pcnsa"
    ],
    "prevCerts": [
      "pccet"
    ]
  },
  {
    "id": "pcsfe",
    "code": "PCSFE",
    "name": "Palo Alto Networks Certified Software Firewall Engineer",
    "issuer": "paloalto",
    "level": "advanced",
    "domains": [
      "cloud",
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "By 31 Jul 2025",
    "statusNote": "Retired when Palo Alto Networks moved to role-based certifications. The closest current options are Next-Generation Firewall Engineer.",
    "replacedBy": [
      "pan-netsec-pro"
    ],
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "PCSFE covers deploying and managing Palo Alto VM-Series and CN-Series software firewalls in cloud and container environments.",
    "whoIsItFor": "Cloud firewall engineers, container security specialists.",
    "topics": [
      "VM-Series Firewalls",
      "Container Firewalls",
      "Cloud Integration",
      "Automation"
    ],
    "prerequisites": {
      "experience": "Cloud and firewall experience",
      "certs": [
        "pcnsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Cloud Firewall Engineer",
      "Container Security Engineer"
    ],
    "nextCerts": [
      "pcnse"
    ],
    "prevCerts": [
      "pcnsa"
    ]
  },
  {
    "id": "fcf",
    "code": "FCF",
    "name": "Fortinet Certified Fundamentals",
    "issuer": "fortinet",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "15 Jul 2026",
    "statusNote": "Fortinet retired this name on 15 July 2026 and went back to numbered NSE levels. The closest current level is NSE 1 to 3.",
    "replacedBy": [
      "fortinet-nse"
    ],
    "checked": "2026-12",
    "officialUrl": "https://training.fortinet.com/",
    "description": "FCF covers cybersecurity, including fundamental concepts and Fortinet product awareness.",
    "whoIsItFor": "IT professionals starting in cybersecurity, students.",
    "topics": [
      "Security Fundamentals",
      "Network Basics",
      "Threat Awareness",
      "Fortinet Products"
    ],
    "prerequisites": {
      "experience": "Basic IT knowledge",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "IT Technician",
      "Junior Security Analyst"
    ],
    "nextCerts": [
      "fca"
    ],
    "prevCerts": []
  },
  {
    "id": "fca",
    "code": "FCA",
    "name": "Fortinet Certified Associate",
    "issuer": "fortinet",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "15 Jul 2026",
    "statusNote": "Fortinet retired this name on 15 July 2026 and went back to numbered NSE levels. The closest current level is NSE 4.",
    "replacedBy": [
      "fortinet-nse"
    ],
    "checked": "2026-12",
    "officialUrl": "https://training.fortinet.com/",
    "description": "FCA covers associate-level understanding of network security and FortiGate firewall fundamentals.",
    "whoIsItFor": "Junior security engineers, FortiGate administrators.",
    "topics": [
      "FortiGate Basics",
      "Security Policies",
      "VPN Fundamentals",
      "Monitoring"
    ],
    "prerequisites": {
      "experience": "Basic networking",
      "certs": [
        "fcf"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Junior Firewall Engineer",
      "Security Technician"
    ],
    "nextCerts": [
      "fcp-fw"
    ],
    "prevCerts": [
      "fcf"
    ]
  },
  {
    "id": "fcp-fw",
    "code": "FCP-FW",
    "name": "Fortinet Certified Professional in Network Security",
    "issuer": "fortinet",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "15 Jul 2026",
    "statusNote": "Fortinet retired this name on 15 July 2026 and went back to numbered NSE levels. The closest current level is NSE 4 and NSE 5.",
    "replacedBy": [
      "fortinet-nse"
    ],
    "checked": "2026-12",
    "officialUrl": "https://training.fortinet.com/",
    "description": "FCP Network Security covers professional-level FortiGate administration, including advanced routing, VPN, and threat prevention.",
    "whoIsItFor": "Network security engineers, FortiGate administrators.",
    "topics": [
      "Advanced FortiGate",
      "IPSec VPN",
      "SSL Inspection",
      "SD-WAN"
    ],
    "prerequisites": {
      "experience": "1+ year FortiGate experience",
      "certs": [
        "fca"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Network Security Engineer",
      "Fortinet Administrator"
    ],
    "nextCerts": [
      "fce-fw"
    ],
    "prevCerts": [
      "fca"
    ]
  },
  {
    "id": "fce-fw",
    "code": "FCX",
    "name": "Fortinet Certified Expert in Cybersecurity",
    "issuer": "fortinet",
    "level": "expert",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "15 Jul 2026",
    "statusNote": "Fortinet retired this name on 15 July 2026 and went back to numbered NSE levels. The closest current level is NSE 8.",
    "replacedBy": [
      "fortinet-nse"
    ],
    "checked": "2026-12",
    "officialUrl": "https://training.fortinet.com/",
    "description": "FCE Network Security is an expert-level Fortinet certification covering expert FortiGate architecture and complex network security design.",
    "whoIsItFor": "Expert Fortinet engineers, network security architects.",
    "topics": [
      "Expert Network Design",
      "Security Fabric",
      "Complex VPN",
      "Automation"
    ],
    "prerequisites": {
      "experience": "5+ years Fortinet experience",
      "certs": [
        "fcp-fw"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Expert Security Architect",
      "Fortinet Principal Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "fcp-fw"
    ]
  },
  {
    "id": "fcp-soc",
    "code": "FCP-SOC",
    "name": "Fortinet Certified Professional in Security Operations",
    "issuer": "fortinet",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "dfir"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "15 Jul 2026",
    "statusNote": "Fortinet retired this name on 15 July 2026 and went back to numbered NSE levels. The closest current level is NSE 4 and NSE 5.",
    "replacedBy": [
      "fortinet-nse"
    ],
    "checked": "2026-12",
    "officialUrl": "https://training.fortinet.com/",
    "description": "FCP Security Operations covers FortiSIEM, FortiSOAR, and SOC operations using Fortinet analytics platforms.",
    "whoIsItFor": "SOC analysts using Fortinet platforms, security operations engineers.",
    "topics": [
      "FortiSIEM",
      "FortiSOAR",
      "Incident Response",
      "Automation"
    ],
    "prerequisites": {
      "experience": "SOC experience",
      "certs": [
        "fca"
      ]
    },
    "exam": {},
    "careerRoles": [
      "SOC Analyst",
      "Security Operations Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "fca"
    ]
  },
  {
    "id": "fcp-cloud",
    "code": "FCP-Cloud",
    "name": "Fortinet Certified Professional in Public Cloud Security",
    "issuer": "fortinet",
    "level": "intermediate",
    "domains": [
      "cloud"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "15 Jul 2026",
    "statusNote": "Fortinet retired this name on 15 July 2026 and went back to numbered NSE levels. The closest current level is NSE 4 and NSE 5.",
    "replacedBy": [
      "fortinet-nse"
    ],
    "checked": "2026-12",
    "officialUrl": "https://training.fortinet.com/",
    "description": "FCP Public Cloud Security covers securing cloud environments using Fortinet products on AWS, Azure, and GCP.",
    "whoIsItFor": "Cloud security engineers using Fortinet in cloud environments.",
    "topics": [
      "FortiGate Cloud",
      "AWS Security",
      "Azure Security",
      "GCP Security"
    ],
    "prerequisites": {
      "experience": "Cloud and Fortinet experience",
      "certs": [
        "fca"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Cloud Security Engineer",
      "Fortinet Cloud Specialist"
    ],
    "nextCerts": [],
    "prevCerts": [
      "fca"
    ]
  },
  {
    "id": "fcp-zt",
    "code": "FCP-ZT",
    "name": "Fortinet Certified Professional in Zero Trust Access",
    "issuer": "fortinet",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "cloud"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "15 Jul 2026",
    "statusNote": "Fortinet retired this name on 15 July 2026 and went back to numbered NSE levels. The closest current level is NSE 4 and NSE 5.",
    "replacedBy": [
      "fortinet-nse"
    ],
    "checked": "2026-12",
    "officialUrl": "https://training.fortinet.com/",
    "description": "FCP Zero Trust Access covers deploying Fortinet ZTNA and SASE solutions for secure access.",
    "whoIsItFor": "Zero trust architects, SASE administrators using Fortinet.",
    "topics": [
      "FortiZTNA",
      "Zero Trust Architecture",
      "SASE Implementation",
      "Identity Integration"
    ],
    "prerequisites": {
      "experience": "Network security experience",
      "certs": [
        "fca"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Zero Trust Architect",
      "SASE Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "fca"
    ]
  },
  {
    "id": "fcp-sd",
    "code": "FCP-SD",
    "name": "Fortinet Certified Professional in SD-WAN",
    "issuer": "fortinet",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "15 Jul 2026",
    "statusNote": "Fortinet retired this name on 15 July 2026 and went back to numbered NSE levels. The closest current level is NSE 4 and NSE 5.",
    "replacedBy": [
      "fortinet-nse"
    ],
    "checked": "2026-12",
    "officialUrl": "https://training.fortinet.com/",
    "description": "FCP SD-WAN covers deploying and managing Fortinet Secure SD-WAN for enterprise branch connectivity.",
    "whoIsItFor": "SD-WAN engineers, enterprise network security architects.",
    "topics": [
      "SD-WAN Design",
      "Branch Security",
      "Application Steering",
      "Analytics"
    ],
    "prerequisites": {
      "experience": "Networking and Fortinet experience",
      "certs": [
        "fca"
      ]
    },
    "exam": {},
    "careerRoles": [
      "SD-WAN Engineer",
      "Network Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "fca"
    ]
  },
  {
    "id": "ccsa",
    "code": "CCSA",
    "name": "Check Point Certified Security Administrator",
    "issuer": "checkpoint",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.checkpoint.com/services/training/certification-program/",
    "description": "CCSA covers installing, configuring, and managing Check Point Security Gateways and Management Servers.",
    "whoIsItFor": "Network administrators, security engineers using Check Point.",
    "topics": [
      "Gateway Configuration",
      "Security Policies",
      "VPN Setup",
      "Log Management"
    ],
    "prerequisites": {
      "experience": "Networking fundamentals",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Security Administrator",
      "Network Security Engineer"
    ],
    "nextCerts": [
      "ccse"
    ],
    "prevCerts": []
  },
  {
    "id": "ccse",
    "code": "CCSE",
    "name": "Check Point Certified Security Expert",
    "issuer": "checkpoint",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.checkpoint.com/services/training/certification-program/",
    "description": "CCSE covers managing and troubleshooting Check Point security solutions including clustering and advanced routing.",
    "whoIsItFor": "Senior security engineers, Check Point architects.",
    "topics": [
      "Advanced Gateway",
      "ClusterXL",
      "Advanced VPN",
      "Troubleshooting"
    ],
    "prerequisites": {
      "experience": "1+ year Check Point administration",
      "certs": [
        "ccsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Security Engineer",
      "Security Architect"
    ],
    "nextCerts": [
      "ccme"
    ],
    "prevCerts": [
      "ccsa"
    ]
  },
  {
    "id": "ccme",
    "code": "CCME",
    "name": "Check Point Certified Maestro Expert",
    "issuer": "checkpoint",
    "level": "advanced",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.checkpoint.com/services/training/certification-program/",
    "description": "CCME covers deploying and managing Check Point Maestro Hyperscale Orchestration for large-scale security deployments.",
    "whoIsItFor": "Enterprise security architects, hyperscale security engineers.",
    "topics": [
      "Maestro Architecture",
      "Hyperscale Design",
      "Orchestration",
      "Optimization"
    ],
    "prerequisites": {
      "experience": "3+ years Check Point experience",
      "certs": [
        "ccse"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Hyperscale Security Architect",
      "Principal Security Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ccse"
    ]
  },
  {
    "id": "ccsm",
    "code": "CCSM",
    "name": "Check Point Certified Security Master",
    "issuer": "checkpoint",
    "level": "expert",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.checkpoint.com/services/training/certification-program/",
    "description": "CCSM is an expert-level Check Point certification. It needs an active CCSE and two Check Point specialist accreditations.",
    "whoIsItFor": "Senior Check Point engineers and security architects.",
    "topics": [
      "Expert Security Design",
      "Advanced Troubleshooting",
      "Performance Tuning",
      "Complex Architecture"
    ],
    "prerequisites": {
      "experience": "5+ years Check Point",
      "certs": [
        "ccse",
        "ccme"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Security Master",
      "Expert Consultant",
      "Principal Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ccme"
    ]
  },
  {
    "id": "ccvs",
    "code": "CCVS",
    "name": "Check Point Certified VSX Specialist",
    "issuer": "checkpoint",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.checkpoint.com/services/training/certification-program/",
    "description": "CCVS covers implementing and managing Check Point Virtual System Extension (VSX) technology.",
    "whoIsItFor": "Virtualization security engineers, data center security architects.",
    "topics": [
      "VSX Architecture",
      "Virtual Systems",
      "Management",
      "Performance"
    ],
    "prerequisites": {
      "experience": "Check Point administration",
      "certs": [
        "ccsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Virtualization Security Engineer",
      "Data Center Architect"
    ],
    "nextCerts": [
      "ccse"
    ],
    "prevCerts": [
      "ccsa"
    ]
  },
  {
    "id": "cccs",
    "code": "CCCS",
    "name": "Check Point Certified Cloud Specialist",
    "issuer": "checkpoint",
    "level": "intermediate",
    "domains": [
      "cloud",
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.checkpoint.com/services/training/certification-program/",
    "description": "CCCS covers deploying Check Point security solutions in cloud environments including AWS, Azure, and GCP.",
    "whoIsItFor": "Cloud security engineers using Check Point, multi-cloud security architects.",
    "topics": [
      "CloudGuard",
      "Cloud Security Architecture",
      "CSPM",
      "Cloud WAF"
    ],
    "prerequisites": {
      "experience": "Cloud and security experience",
      "certs": [
        "ccsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Cloud Security Engineer",
      "CloudGuard Specialist"
    ],
    "nextCerts": [
      "ccse"
    ],
    "prevCerts": [
      "ccsa"
    ]
  },
  {
    "id": "ccas",
    "code": "CCAS",
    "name": "Check Point Certified Automation Specialist",
    "issuer": "checkpoint",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.checkpoint.com/services/training/certification-program/",
    "description": "CCAS covers automating Check Point security management using APIs, scripts, and orchestration tools.",
    "whoIsItFor": "Security automation engineers, DevSecOps practitioners using Check Point.",
    "topics": [
      "Check Point APIs",
      "Security Automation",
      "Python Scripting",
      "Orchestration"
    ],
    "prerequisites": {
      "experience": "Security engineering and scripting",
      "certs": [
        "ccsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Security Automation Engineer",
      "DevSecOps Engineer"
    ],
    "nextCerts": [
      "ccse"
    ],
    "prevCerts": [
      "ccsa"
    ]
  },
  {
    "id": "cchse",
    "code": "CCES",
    "name": "Check Point Certified Endpoint Specialist",
    "issuer": "checkpoint",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.checkpoint.com/services/training/certification-program/",
    "description": "CCES covers deploying and managing Check Point Harmony Endpoint.",
    "whoIsItFor": "Endpoint security engineers, EDR administrators using Check Point.",
    "topics": [
      "Harmony Endpoint",
      "EDR Operations",
      "Threat Prevention",
      "Forensics"
    ],
    "prerequisites": {
      "experience": "Endpoint security experience",
      "certs": [
        "ccsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Endpoint Security Specialist",
      "EDR Administrator"
    ],
    "nextCerts": [
      "ccse"
    ],
    "prevCerts": [
      "ccsa"
    ]
  },
  {
    "id": "ccfa",
    "code": "CCFA",
    "name": "CrowdStrike Certified Falcon Administrator",
    "issuer": "crowdstrike",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.pearsonvue.com/us/en/crowdstrike.html",
    "description": "CCFA covers administering the CrowdStrike Falcon platform for endpoint security and threat detection.",
    "whoIsItFor": "Security administrators, SOC analysts using CrowdStrike Falcon.",
    "topics": [
      "Falcon Console",
      "Policy Management",
      "Alert Triage",
      "Reporting"
    ],
    "prerequisites": {
      "experience": "Basic security operations experience",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Falcon Administrator",
      "SOC Analyst"
    ],
    "nextCerts": [
      "ccfr"
    ],
    "prevCerts": []
  },
  {
    "id": "ccfr",
    "code": "CCFR",
    "name": "CrowdStrike Certified Falcon Responder",
    "issuer": "crowdstrike",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.pearsonvue.com/us/en/crowdstrike.html",
    "description": "CCFR covers using CrowdStrike Falcon for incident response and threat investigation.",
    "whoIsItFor": "Incident responders, SOC analysts using Falcon for investigations.",
    "topics": [
      "Threat Investigation",
      "Incident Response",
      "Falcon Forensics",
      "Hunting"
    ],
    "prerequisites": {
      "experience": "Incident response experience",
      "certs": [
        "ccfa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Incident Responder",
      "SOC Analyst"
    ],
    "nextCerts": [
      "ccfh"
    ],
    "prevCerts": [
      "ccfa"
    ]
  },
  {
    "id": "ccfh",
    "code": "CCFH",
    "name": "CrowdStrike Certified Falcon Hunter",
    "issuer": "crowdstrike",
    "level": "advanced",
    "domains": [
      "threat-intel",
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.pearsonvue.com/us/en/crowdstrike.html",
    "description": "CCFH covers threat hunting skills using CrowdStrike Falcon and threat intelligence.",
    "whoIsItFor": "Threat hunters, senior SOC analysts using Falcon for proactive hunting.",
    "topics": [
      "Threat Hunting",
      "Adversary Intelligence",
      "Behavioral Detection",
      "Custom Detections"
    ],
    "prerequisites": {
      "experience": "3+ years security with Falcon experience",
      "certs": [
        "ccfr"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Threat Hunter",
      "Senior SOC Analyst"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ccfr"
    ]
  },
  {
    "id": "splunk-core-user",
    "code": "Splunk Core User",
    "name": "Splunk Core Certified User",
    "issuer": "splunk",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.splunk.com/en_us/training/certification.html",
    "description": "Shows you can search and navigate Splunk, create reports and dashboards.",
    "whoIsItFor": "Business analysts, IT professionals using Splunk for basic search and reporting.",
    "topics": [
      "Basic Search",
      "Reports",
      "Dashboards",
      "Alerts"
    ],
    "prerequisites": {
      "experience": "Basic IT experience",
      "certs": []
    },
    "exam": {
      "price": "US$130",
      "questions": "60",
      "duration": "60 minutes"
    },
    "careerRoles": [
      "Junior Analyst",
      "Business Analyst"
    ],
    "nextCerts": [
      "splunk-core-power"
    ],
    "prevCerts": []
  },
  {
    "id": "splunk-core-power",
    "code": "Splunk Power User",
    "name": "Splunk Core Certified Power User",
    "issuer": "splunk",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.splunk.com/en_us/training/certification.html",
    "description": "Shows you can create advanced searches, statistical commands, and knowledge objects in Splunk.",
    "whoIsItFor": "Splunk developers, SOC analysts building search queries.",
    "topics": [
      "Advanced SPL",
      "Knowledge Objects",
      "Data Models",
      "CIM"
    ],
    "prerequisites": {
      "experience": "Splunk experience",
      "certs": [
        "splunk-core-user"
      ]
    },
    "exam": {
      "price": "US$130"
    },
    "careerRoles": [
      "SOC Analyst",
      "Splunk Developer"
    ],
    "nextCerts": [
      "splunk-enterprise-admin"
    ],
    "prevCerts": [
      "splunk-core-user"
    ]
  },
  {
    "id": "splunk-enterprise-admin",
    "code": "Splunk Admin",
    "name": "Splunk Enterprise Certified Admin",
    "issuer": "splunk",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.splunk.com/en_us/training/certification.html",
    "description": "Covers administering Splunk Enterprise including indexer and search head configuration.",
    "whoIsItFor": "Splunk administrators, DevOps engineers managing Splunk.",
    "topics": [
      "Splunk Administration",
      "Indexer Config",
      "Search Head Management",
      "Data Inputs"
    ],
    "prerequisites": {
      "experience": "1+ year Splunk administration",
      "certs": [
        "splunk-core-power"
      ]
    },
    "exam": {
      "price": "US$130"
    },
    "careerRoles": [
      "Splunk Administrator",
      "Platform Engineer"
    ],
    "nextCerts": [
      "splunk-architect"
    ],
    "prevCerts": [
      "splunk-core-power"
    ]
  },
  {
    "id": "splunk-architect",
    "code": "Splunk Architect",
    "name": "Splunk Certified Architect",
    "issuer": "splunk",
    "level": "advanced",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.splunk.com/en_us/training/certification.html",
    "description": "Covers designing and implementing Splunk Enterprise deployments at scale.",
    "whoIsItFor": "Senior Splunk architects, enterprise Splunk deployment specialists.",
    "topics": [
      "Architecture Design",
      "Clustering",
      "Performance",
      "Capacity Planning"
    ],
    "prerequisites": {
      "experience": "3+ years Splunk admin",
      "certs": [
        "splunk-enterprise-admin"
      ]
    },
    "exam": {
      "price": "US$130"
    },
    "careerRoles": [
      "Splunk Architect",
      "Senior Platform Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "splunk-enterprise-admin"
    ]
  },
  {
    "id": "splunk-es-admin",
    "code": "Splunk ES Admin",
    "name": "Splunk Enterprise Security Certified Admin",
    "issuer": "splunk",
    "level": "advanced",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusNote": "Splunk moved this to its legacy list on 1 January 2026.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://www.splunk.com/en_us/training/certification.html",
    "description": "Covers administering Splunk Enterprise Security (SIEM) for security operations.",
    "whoIsItFor": "SIEM administrators, SOC engineers managing Splunk ES.",
    "topics": [
      "ES Administration",
      "Notable Events",
      "Risk Framework",
      "Security Content"
    ],
    "prerequisites": {
      "experience": "Splunk ES experience",
      "certs": [
        "splunk-enterprise-admin"
      ]
    },
    "exam": {},
    "careerRoles": [
      "SIEM Administrator",
      "SOC Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "splunk-enterprise-admin"
    ]
  },
  {
    "id": "splunk-soar-auto",
    "code": "Splunk SOAR Dev",
    "name": "Splunk SOAR Certified Automation Developer",
    "issuer": "splunk",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusNote": "Splunk lists this as a legacy certification.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://www.splunk.com/en_us/training/certification.html",
    "description": "Covers developing automation playbooks and apps for Splunk SOAR (formerly Phantom).",
    "whoIsItFor": "SOAR developers, security automation engineers.",
    "topics": [
      "SOAR Playbooks",
      "Python Integration",
      "App Development",
      "Orchestration"
    ],
    "prerequisites": {
      "experience": "Python and security experience",
      "certs": [
        "splunk-core-power"
      ]
    },
    "exam": {},
    "careerRoles": [
      "SOAR Developer",
      "Security Automation Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "splunk-core-power"
    ]
  },
  {
    "id": "splunk-it-ops",
    "code": "Splunk IT Ops",
    "name": "Splunk IT Service Intelligence Certified Admin",
    "issuer": "splunk",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusNote": "Splunk lists this as a legacy certification.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://www.splunk.com/en_us/training/certification.html",
    "description": "Covers administering Splunk ITSI for IT operations monitoring and service health management.",
    "whoIsItFor": "IT operations engineers, NOC analysts using Splunk ITSI.",
    "topics": [
      "ITSI Administration",
      "KPIs",
      "Service Health",
      "Glass Tables"
    ],
    "prerequisites": {
      "experience": "Splunk and IT operations experience",
      "certs": [
        "splunk-enterprise-admin"
      ]
    },
    "exam": {},
    "careerRoles": [
      "IT Operations Engineer",
      "NOC Analyst"
    ],
    "nextCerts": [],
    "prevCerts": [
      "splunk-enterprise-admin"
    ]
  },
  {
    "id": "splunk-developer",
    "code": "Splunk Dev",
    "name": "Splunk Core Certified Developer",
    "issuer": "splunk",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusNote": "Splunk has retired this certification.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://www.splunk.com/en_us/training/certification.html",
    "description": "Covers developing Splunk apps, custom commands, and integrations using Splunk's development SDKs.",
    "whoIsItFor": "Splunk developers, DevSecOps engineers extending Splunk functionality.",
    "topics": [
      "App Development",
      "Custom Commands",
      "REST API",
      "SDK Usage"
    ],
    "prerequisites": {
      "experience": "Python and Splunk experience",
      "certs": [
        "splunk-core-power"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Splunk Developer",
      "Security Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "splunk-core-power"
    ]
  },
  {
    "id": "splunk-observability",
    "code": "Splunk Obs",
    "name": "Splunk O11y Cloud Certified Metrics User",
    "issuer": "splunk",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.splunk.com/en_us/training/certification.html",
    "description": "Covers using Splunk Observability Cloud for infrastructure monitoring, APM, and log analysis.",
    "whoIsItFor": "DevOps engineers, SREs, cloud operations teams.",
    "topics": [
      "Infrastructure Monitoring",
      "APM",
      "Log Observer",
      "Synthetic Monitoring"
    ],
    "prerequisites": {
      "experience": "DevOps or cloud experience",
      "certs": [
        "splunk-core-user"
      ]
    },
    "exam": {
      "price": "US$130"
    },
    "careerRoles": [
      "SRE",
      "DevOps Engineer",
      "Cloud Operations"
    ],
    "nextCerts": [],
    "prevCerts": [
      "splunk-core-user"
    ]
  },
  {
    "id": "cipp-us",
    "code": "CIPP/US",
    "name": "Certified Information Privacy Professional/United States",
    "issuer": "iapp",
    "level": "intermediate",
    "domains": [
      "privacy",
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://iapp.org/certify/",
    "description": "CIPP/US covers US privacy laws and regulations including CCPA, HIPAA, and federal privacy frameworks.",
    "whoIsItFor": "Privacy professionals, compliance officers, legal counsel.",
    "topics": [
      "US Privacy Law",
      "CCPA/CPRA",
      "HIPAA",
      "Federal Regulations"
    ],
    "prerequisites": {
      "experience": "Legal or compliance background helpful",
      "certs": []
    },
    "exam": {
      "questions": "90",
      "duration": "2.5 hours",
      "price": "US$550"
    },
    "careerRoles": [
      "Privacy Officer",
      "Compliance Manager",
      "Privacy Analyst"
    ],
    "nextCerts": [
      "cipm",
      "cipt"
    ],
    "prevCerts": []
  },
  {
    "id": "cipp-e",
    "code": "CIPP/E",
    "name": "Certified Information Privacy Professional/Europe",
    "issuer": "iapp",
    "level": "intermediate",
    "domains": [
      "privacy",
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://iapp.org/certify/",
    "description": "CIPP/E covers European data protection law including GDPR.",
    "whoIsItFor": "Privacy professionals working in or with European markets.",
    "topics": [
      "GDPR",
      "EU Privacy Law",
      "Data Subject Rights",
      "Cross-Border Transfers"
    ],
    "prerequisites": {
      "experience": "Legal or privacy background helpful",
      "certs": []
    },
    "exam": {
      "questions": "90",
      "duration": "2.5 hours",
      "price": "US$550"
    },
    "careerRoles": [
      "DPO",
      "Privacy Officer",
      "GDPR Consultant"
    ],
    "nextCerts": [
      "cipm",
      "cipt"
    ],
    "prevCerts": []
  },
  {
    "id": "cipm",
    "code": "CIPM",
    "name": "Certified Information Privacy Manager",
    "issuer": "iapp",
    "level": "advanced",
    "domains": [
      "privacy",
      "management"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://iapp.org/certify/",
    "description": "CIPM covers building and managing a privacy program within an organization.",
    "whoIsItFor": "Privacy program managers, DPOs, chief privacy officers.",
    "topics": [
      "Privacy Program Design",
      "Privacy Operations",
      "Data Governance",
      "Privacy Metrics"
    ],
    "prerequisites": {
      "experience": "Privacy management experience",
      "certs": [
        "cipp-us",
        "cipp-e"
      ]
    },
    "exam": {
      "questions": "90",
      "duration": "2.5 hours",
      "price": "US$550"
    },
    "careerRoles": [
      "Chief Privacy Officer",
      "Privacy Program Manager",
      "DPO"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cipp-us"
    ]
  },
  {
    "id": "cipt",
    "code": "CIPT",
    "name": "Certified Information Privacy Technologist",
    "issuer": "iapp",
    "level": "intermediate",
    "domains": [
      "privacy",
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://iapp.org/certify/",
    "description": "CIPT covers implementing privacy by design and privacy-enhancing technologies.",
    "whoIsItFor": "Software engineers, architects implementing privacy-by-design.",
    "topics": [
      "Privacy by Design",
      "PETs",
      "Privacy Engineering",
      "Risk Assessment"
    ],
    "prerequisites": {
      "experience": "Technical background",
      "certs": []
    },
    "exam": {
      "questions": "90",
      "duration": "2.5 hours",
      "price": "US$550"
    },
    "careerRoles": [
      "Privacy Engineer",
      "Security Architect",
      "DPO Technical"
    ],
    "nextCerts": [
      "cipm"
    ],
    "prevCerts": []
  },
  {
    "id": "aigp",
    "code": "AIGP",
    "name": "Artificial Intelligence Governance Professional",
    "issuer": "iapp",
    "level": "intermediate",
    "domains": [
      "ai-security",
      "grc"
    ],
    "isAISecurity": true,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://iapp.org/certify/",
    "description": "AIGP covers AI governance, ethics, regulatory frameworks, and responsible AI deployment practices.",
    "whoIsItFor": "Privacy professionals, compliance officers, AI product managers working with AI systems.",
    "topics": [
      "AI Governance Frameworks",
      "AI Ethics",
      "Regulatory Compliance",
      "Risk Assessment"
    ],
    "prerequisites": {
      "experience": "Privacy or compliance background",
      "certs": [
        "cipp-us",
        "cipp-e"
      ]
    },
    "exam": {
      "questions": "100",
      "duration": "3 hours",
      "price": "US$799, or US$649 for members"
    },
    "careerRoles": [
      "AI Governance Officer",
      "Responsible AI Lead",
      "Privacy Officer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cipp-us"
    ]
  },
  {
    "id": "cipp-ap",
    "code": "CIPP/A",
    "name": "Certified Information Privacy Professional/Asia Pacific",
    "issuer": "iapp",
    "level": "intermediate",
    "domains": [
      "privacy",
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://iapp.org/certify/",
    "description": "CIPP/A covers Asia Pacific privacy laws including Australian Privacy Act, PDPA, and PIPL.",
    "whoIsItFor": "Privacy professionals working in Asia Pacific markets.",
    "topics": [
      "APAC Privacy Laws",
      "PDPA",
      "Australian Privacy Act",
      "PIPL"
    ],
    "prerequisites": {
      "experience": "Legal or privacy background",
      "certs": []
    },
    "exam": {
      "questions": "90",
      "duration": "2.5 hours",
      "price": "US$550"
    },
    "careerRoles": [
      "APAC Privacy Officer",
      "Regional Compliance Manager"
    ],
    "nextCerts": [
      "cipm"
    ],
    "prevCerts": []
  },
  {
    "id": "isa-62443",
    "code": "ISA/IEC 62443",
    "name": "ISA/IEC 62443 Cybersecurity Certificate Program",
    "issuer": "isa",
    "level": "intermediate",
    "domains": [
      "ics-ot",
      "grc"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.isa.org/certification",
    "description": "Covers the ISA/IEC 62443 industrial cybersecurity standards for OT and ICS environments.",
    "whoIsItFor": "ICS engineers, OT security professionals, industrial compliance officers.",
    "topics": [
      "ICS Security Standards",
      "Risk Assessment",
      "Security Zones",
      "Compliance"
    ],
    "prerequisites": {
      "experience": "OT or IT security experience",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "ICS Security Engineer",
      "OT Compliance Officer"
    ],
    "nextCerts": [
      "gicsp",
      "grid"
    ],
    "prevCerts": []
  },
  {
    "id": "ccsk",
    "code": "CCSK",
    "name": "Certificate of Cloud Security Knowledge",
    "issuer": "csa",
    "level": "intermediate",
    "domains": [
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://cloudsecurityalliance.org/education/ccsk",
    "description": "CCSK covers cloud security best practices, cloud architecture, and cloud governance frameworks.",
    "whoIsItFor": "Cloud security professionals, architects, compliance officers.",
    "topics": [
      "Cloud Architecture",
      "Cloud Security Controls",
      "Compliance",
      "Cloud Governance"
    ],
    "prerequisites": {
      "experience": "IT or security background",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Cloud Security Architect",
      "Cloud Security Engineer"
    ],
    "nextCerts": [
      "ccsp",
      "gpcs"
    ],
    "prevCerts": []
  },
  {
    "id": "sc-900",
    "code": "SC-900",
    "name": "Microsoft Security, Compliance, and Identity Fundamentals",
    "issuer": "microsoft",
    "level": "beginner",
    "domains": [
      "blue-team",
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900",
    "description": "SC-900 covers Microsoft security, compliance, and identity capabilities.",
    "whoIsItFor": "IT professionals, students, business stakeholders new to Microsoft security.",
    "topics": [
      {
        "name": "Concepts of security, compliance, and identity",
        "weight": "10 to 15%"
      },
      {
        "name": "Capabilities of Microsoft Entra",
        "weight": "25 to 30%"
      },
      {
        "name": "Capabilities of Microsoft security solutions",
        "weight": "35 to 40%"
      },
      {
        "name": "Capabilities of Microsoft compliance solutions",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "Basic cloud and IT knowledge",
      "certs": []
    },
    "exam": {
      "examCode": "SC-900",
      "price": "US$99",
      "pass": "700 on a 1,000 scale",
      "validity": "Does not expire"
    },
    "careerRoles": [
      "Security Analyst",
      "Cloud Professional"
    ],
    "nextCerts": [
      "sc-200"
    ],
    "prevCerts": []
  },
  {
    "id": "sc-200",
    "code": "SC-200",
    "name": "Microsoft Security Operations Analyst",
    "issuer": "microsoft",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "statusNote": "The skills listed here are the ones measured from 19 January 2027.",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-200",
    "description": "SC-200 covers investigating and responding to threats with Microsoft Sentinel and Microsoft Defender XDR.",
    "whoIsItFor": "SOC analysts using Microsoft security tools, incident responders.",
    "topics": [
      {
        "name": "Manage a security operations environment",
        "weight": "40 to 45%"
      },
      {
        "name": "Respond to security incidents",
        "weight": "35 to 40%"
      },
      {
        "name": "Perform threat hunting",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "Security operations experience",
      "certs": [
        "sc-900"
      ]
    },
    "exam": {
      "examCode": "SC-200",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "SOC Analyst",
      "Security Operations Analyst"
    ],
    "nextCerts": [
      "sc-300",
      "sc-500"
    ],
    "prevCerts": [
      "sc-900"
    ]
  },
  {
    "id": "sc-300",
    "code": "SC-300",
    "name": "Microsoft Identity and Access Administrator",
    "issuer": "microsoft",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-300",
    "description": "SC-300 covers running Microsoft Entra ID: identities, authentication, access management and governance.",
    "whoIsItFor": "Identity administrators, IAM engineers using Microsoft Entra.",
    "topics": [
      {
        "name": "Implement and manage user identities",
        "weight": "20 to 25%"
      },
      {
        "name": "Implement authentication and access management",
        "weight": "25 to 30%"
      },
      {
        "name": "Plan and implement workload identities",
        "weight": "20 to 25%"
      },
      {
        "name": "Plan and automate identity governance",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "Identity and access management experience",
      "certs": [
        "sc-900"
      ]
    },
    "exam": {
      "examCode": "SC-300",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Identity Administrator",
      "IAM Engineer"
    ],
    "nextCerts": [
      "sc-401",
      "sc-500"
    ],
    "prevCerts": [
      "sc-900"
    ]
  },
  {
    "id": "az-500",
    "code": "AZ-500",
    "name": "Microsoft Azure Security Engineer Associate",
    "issuer": "microsoft",
    "level": "intermediate",
    "domains": [
      "cloud",
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "31 Aug 2026",
    "statusNote": "Microsoft retired AZ-500 on 31 August 2026. SC-500 (Cloud and AI Security Engineer Associate) takes its place.",
    "replacedBy": [
      "sc-500"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "AZ-500 covers implementing security controls and threat protection in Azure cloud environments.",
    "whoIsItFor": "Azure security engineers, cloud security architects using Azure.",
    "topics": [
      "Azure Security",
      "Identity & Access",
      "Data Protection",
      "Security Monitoring"
    ],
    "prerequisites": {
      "experience": "Azure administration experience",
      "certs": [
        "sc-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Azure Security Engineer",
      "Cloud Security Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "sc-900"
    ]
  },
  {
    "id": "sc-400",
    "code": "SC-400",
    "name": "Microsoft Information Protection and Compliance Administrator",
    "issuer": "microsoft",
    "level": "intermediate",
    "domains": [
      "grc",
      "cloud"
    ],
    "isAISecurity": false,
    "status": "retired",
    "statusDate": "31 May 2025",
    "statusNote": "Microsoft retired SC-400 on 31 May 2025. SC-401 takes its place.",
    "replacedBy": [
      "sc-401"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "SC-400 covers implementing Microsoft Purview data governance, information protection, and compliance solutions.",
    "whoIsItFor": "Compliance administrators, data governance professionals, privacy officers.",
    "topics": [
      "Microsoft Purview",
      "DLP Policies",
      "Information Protection",
      "Compliance"
    ],
    "prerequisites": {
      "experience": "Compliance or data governance experience",
      "certs": [
        "sc-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Compliance Administrator",
      "Information Protection Admin"
    ],
    "nextCerts": [],
    "prevCerts": [
      "sc-900"
    ]
  },
  {
    "id": "sc-100",
    "code": "SC-100",
    "name": "Microsoft Cybersecurity Architect",
    "issuer": "microsoft",
    "level": "expert",
    "domains": [
      "cloud",
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-100",
    "description": "SC-100 covers designing cybersecurity architecture for Microsoft cloud and hybrid environments.",
    "whoIsItFor": "Cybersecurity architects, senior security engineers with Microsoft expertise.",
    "topics": [
      {
        "name": "Design solutions that align with security best practices and priorities",
        "weight": "20 to 25%"
      },
      {
        "name": "Design security operations, identity, and compliance capabilities",
        "weight": "25 to 30%"
      },
      {
        "name": "Design security solutions for infrastructure",
        "weight": "25 to 30%"
      },
      {
        "name": "Design security solutions for applications and data",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "5+ years security architecture",
      "certs": [
        "az-500",
        "sc-200",
        "sc-300"
      ]
    },
    "exam": {
      "examCode": "SC-100",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Cybersecurity Architect",
      "Principal Security Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "sc-500"
    ]
  },
  {
    "id": "aws-security",
    "code": "SCS-C03",
    "name": "AWS Certified Security - Specialty",
    "issuer": "aws",
    "level": "advanced",
    "domains": [
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers securing AWS environments including IAM, encryption, logging, and incident response on AWS.",
    "whoIsItFor": "AWS security engineers, cloud security architects using AWS.",
    "topics": [
      {
        "name": "Detection",
        "weight": "16%"
      },
      {
        "name": "Incident Response",
        "weight": "14%"
      },
      {
        "name": "Infrastructure Security",
        "weight": "18%"
      },
      {
        "name": "Identity and Access Management",
        "weight": "20%"
      },
      {
        "name": "Data Protection",
        "weight": "18%"
      },
      {
        "name": "Security Foundations and Governance",
        "weight": "14%"
      }
    ],
    "prerequisites": {
      "experience": "5 years IT, 2 years AWS security",
      "certs": []
    },
    "exam": {
      "examCode": "SCS-C03",
      "questions": "65",
      "price": "US$300",
      "pass": "750 on a 100 to 1,000 scale",
      "validity": "3 years"
    },
    "careerRoles": [
      "AWS Security Engineer",
      "Cloud Security Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ccsp",
      "gpcs"
    ]
  },
  {
    "id": "gcp-security",
    "code": "GCP-PSE",
    "name": "Google Professional Cloud Security Engineer",
    "issuer": "gcp",
    "level": "advanced",
    "domains": [
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers designing and implementing secure infrastructure on Google Cloud Platform.",
    "whoIsItFor": "GCP security engineers, cloud architects using Google Cloud.",
    "topics": [
      "GCP IAM",
      "VPC Security",
      "Data Protection",
      "Security Monitoring",
      "Compliance"
    ],
    "prerequisites": {
      "experience": "3+ years cloud security, GCP experience",
      "certs": []
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "2 years"
    },
    "careerRoles": [
      "GCP Security Engineer",
      "Cloud Security Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ccsk",
      "ccsp"
    ]
  },
  {
    "id": "caisp",
    "code": "CAISP",
    "name": "Certified AI Security Professional",
    "issuer": "caisp",
    "level": "advanced",
    "domains": [
      "ai-security"
    ],
    "isAISecurity": true,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.practical-devsecops.com/",
    "description": "CAISP covers securing AI systems across the full lifecycle including design, training, deployment, and monitoring.",
    "whoIsItFor": "Security professionals specializing in AI, ML engineers adding security skills.",
    "topics": [
      "AI System Security",
      "Model Security",
      "AI Infrastructure",
      "AI Governance",
      "Adversarial ML"
    ],
    "prerequisites": {
      "experience": "3+ years security with ML/AI knowledge",
      "certs": []
    },
    "exam": {
      "questions": "5 challenges and a report",
      "duration": "6 hours, practical",
      "price": "US$1,099 with the course"
    },
    "careerRoles": [
      "AI Security Engineer",
      "ML Security Architect",
      "Chief AI Security Officer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "cissp",
      "gaipt"
    ]
  },
  {
    "id": "omcp",
    "code": "OMCP",
    "name": "OPSWAT Certified MetaDefender Professional",
    "issuer": "opswat",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "ics-ot"
    ],
    "isAISecurity": false,
    "status": "current",
    "officialUrl": "https://www.opswat.com/academy",
    "description": "OMCP covers deploying and managing OPSWAT MetaDefender solutions for critical infrastructure protection.",
    "whoIsItFor": "Security engineers protecting critical infrastructure, OT security professionals.",
    "topics": [
      "MetaDefender",
      "Content Disarm",
      "OT Security",
      "Multi-scanning"
    ],
    "prerequisites": {
      "experience": "Security engineering experience",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Critical Infrastructure Security Engineer",
      "OT Security Specialist"
    ],
    "nextCerts": [
      "gicsp"
    ],
    "prevCerts": []
  },
  {
    "id": "crest-crt",
    "code": "CRT",
    "name": "CREST Registered Penetration Tester",
    "issuer": "crest",
    "level": "intermediate",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.crest-approved.org/certification-careers/crest-certifications/",
    "description": "CRT covers technical knowledge required to conduct penetration testing of networked systems and applications.",
    "whoIsItFor": "Penetration testers working in the UK and European markets.",
    "topics": [
      "Network Pentesting",
      "Web App Testing",
      "Exploitation",
      "Reporting"
    ],
    "prerequisites": {
      "experience": "2+ years pentesting",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Penetration Tester",
      "Security Consultant"
    ],
    "nextCerts": [
      "crest-cct-inf"
    ],
    "prevCerts": [
      "oscp"
    ]
  },
  {
    "id": "crest-cct-inf",
    "code": "CCT-Inf",
    "name": "CREST Certified Tester, Infrastructure",
    "issuer": "crest",
    "level": "advanced",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.crest-approved.org/certification-careers/crest-certifications/",
    "description": "CCT Infrastructure covers infrastructure penetration testing including network and system attacks.",
    "whoIsItFor": "Senior infrastructure penetration testers.",
    "topics": [
      "Infrastructure Testing",
      "Advanced Exploitation",
      "Network Attacks",
      "AD Attacks"
    ],
    "prerequisites": {
      "experience": "3+ years infrastructure pentesting",
      "certs": [
        "crest-crt"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Pentester",
      "CHECK Team Leader"
    ],
    "nextCerts": [],
    "prevCerts": [
      "crest-crt"
    ]
  },
  {
    "id": "crest-cct-app",
    "code": "CCT-App",
    "name": "CREST Certified Tester, Application",
    "issuer": "crest",
    "level": "advanced",
    "domains": [
      "red-team",
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.crest-approved.org/certification-careers/crest-certifications/",
    "description": "CCT Web Application covers web application penetration testing including advanced vulnerability exploitation.",
    "whoIsItFor": "Senior web application penetration testers.",
    "topics": [
      "Advanced Web Testing",
      "Complex Exploitation",
      "Logic Flaws",
      "Reporting"
    ],
    "prerequisites": {
      "experience": "3+ years web application pentesting",
      "certs": [
        "crest-crt"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Web App Tester",
      "Application Security Lead"
    ],
    "nextCerts": [],
    "prevCerts": [
      "crest-crt"
    ]
  },
  {
    "id": "crest-cpsa",
    "code": "CPSA",
    "name": "CREST Practitioner Security Analyst",
    "issuer": "crest",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.crest-approved.org/certification-careers/crest-certifications/",
    "description": "CPSA covers security analysis and a foundational understanding of security assessment methodologies.",
    "whoIsItFor": "Entry-level security analysts, graduates entering the security profession.",
    "topics": [
      "Security Analysis",
      "Vulnerability Concepts",
      "Basic Networking",
      "Security Tools"
    ],
    "prerequisites": {
      "experience": "Basic IT and networking",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Security Analyst",
      "Junior Penetration Tester"
    ],
    "nextCerts": [
      "crest-crt"
    ],
    "prevCerts": []
  },
  {
    "id": "crest-cpia",
    "code": "CPIA",
    "name": "CREST Practitioner Intrusion Analyst",
    "issuer": "crest",
    "level": "intermediate",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.crest-approved.org/certification-careers/crest-certifications/",
    "description": "CPIA covers monitoring, detection, and analysis of network intrusions and security incidents.",
    "whoIsItFor": "SOC analysts, network intrusion detection specialists.",
    "topics": [
      "Intrusion Analysis",
      "Network Monitoring",
      "Alert Triage",
      "SIEM Usage"
    ],
    "prerequisites": {
      "experience": "SOC experience",
      "certs": [
        "crest-cpsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Intrusion Analyst",
      "SOC Analyst"
    ],
    "nextCerts": [],
    "prevCerts": [
      "crest-cpsa"
    ]
  },
  {
    "id": "crest-cptia",
    "code": "CPTIA",
    "name": "CREST Practitioner Threat Intelligence Analyst",
    "issuer": "crest",
    "level": "intermediate",
    "domains": [
      "threat-intel"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.crest-approved.org/certification-careers/crest-certifications/",
    "description": "CPTIA covers threat intelligence analysis, production, and operational use within security operations.",
    "whoIsItFor": "Threat intelligence analysts, CTI team members.",
    "topics": [
      "Intelligence Collection",
      "Analysis Techniques",
      "TTP Analysis",
      "Reporting"
    ],
    "prerequisites": {
      "experience": "Security or intelligence background",
      "certs": [
        "crest-cpsa"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Threat Intelligence Analyst",
      "CTI Analyst"
    ],
    "nextCerts": [
      "gcti"
    ],
    "prevCerts": [
      "crest-cpsa"
    ]
  },
  {
    "id": "sc-500",
    "code": "SC-500",
    "name": "Microsoft Cloud and AI Security Engineer Associate",
    "issuer": "microsoft",
    "level": "intermediate",
    "domains": [
      "cloud",
      "ai-security",
      "blue-team"
    ],
    "isAISecurity": true,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-500",
    "description": "SC-500 is the exam that took over from AZ-500. It covers securing Azure identity, storage, databases, networking and compute, and it adds the security of AI workloads.",
    "whoIsItFor": "Azure security engineers, and anyone who was working towards AZ-500 before it retired.",
    "topics": [
      {
        "name": "Manage identity, access, and governance",
        "weight": "20 to 25%"
      },
      {
        "name": "Secure storage, databases, and networking",
        "weight": "25 to 30%"
      },
      {
        "name": "Secure compute",
        "weight": "20 to 25%"
      },
      {
        "name": "Manage and monitor security posture",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "examCode": "SC-500",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Cloud Security Engineer",
      "Azure Security Engineer",
      "Security Engineer"
    ],
    "nextCerts": [
      "sc-100",
      "ccsp"
    ],
    "prevCerts": [
      "sc-900"
    ]
  },
  {
    "id": "sc-401",
    "code": "SC-401",
    "name": "Microsoft Information Security Administrator Associate",
    "issuer": "microsoft",
    "level": "intermediate",
    "domains": [
      "grc",
      "cloud"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-401",
    "description": "SC-401 covers protecting sensitive data in Microsoft 365 with Microsoft Purview: information protection, data loss prevention, retention, and insider risk. It took over from SC-400.",
    "whoIsItFor": "Information protection and compliance administrators who run Microsoft Purview.",
    "topics": [
      {
        "name": "Implement information protection",
        "weight": "30 to 35%"
      },
      {
        "name": "Implement data loss prevention and retention",
        "weight": "30 to 35%"
      },
      {
        "name": "Manage risks, alerts, and activities",
        "weight": "30 to 35%"
      }
    ],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "examCode": "SC-401",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Information Security Administrator",
      "Compliance Administrator",
      "Data Protection Specialist"
    ],
    "nextCerts": [
      "sc-100"
    ],
    "prevCerts": [
      "sc-900"
    ]
  },
  {
    "id": "aaia",
    "code": "AAIA",
    "name": "Advanced in AI Audit",
    "issuer": "isaca",
    "level": "advanced",
    "domains": [
      "ai-security",
      "grc"
    ],
    "isAISecurity": true,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isaca.org/credentialing",
    "description": "Advanced in AI Audit (AAIA) is an ISACA credential for auditing AI systems: AI governance and risk, AI operations, and AI audit tools and techniques.",
    "whoIsItFor": "Experienced IT auditors who now have to audit AI systems.",
    "topics": [],
    "prerequisites": {
      "experience": "Requires a qualifying active certification. Check ISACA for the accepted list.",
      "certs": []
    },
    "exam": {
      "questions": "90",
      "duration": "150 minutes",
      "pass": "450 on a 200 to 800 scale",
      "price": "US$459 for members, US$599 for non-members"
    },
    "careerRoles": [
      "IT Auditor",
      "AI Auditor"
    ],
    "nextCerts": [
      "aaism"
    ],
    "prevCerts": [
      "cisa"
    ]
  },
  {
    "id": "aair",
    "code": "AAIR",
    "name": "Advanced in AI Risk",
    "issuer": "isaca",
    "level": "advanced",
    "domains": [
      "ai-security",
      "grc"
    ],
    "isAISecurity": true,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.isaca.org/credentialing",
    "description": "Advanced in AI Risk (AAIR) is an ISACA credential for managing risk across the AI life cycle. ISACA launched it on 15 April 2026.",
    "whoIsItFor": "Risk practitioners who now have to assess AI systems.",
    "topics": [],
    "prerequisites": {
      "experience": "Requires a qualifying active certification. Check ISACA for the accepted list.",
      "certs": []
    },
    "exam": {
      "questions": "90",
      "duration": "150 minutes",
      "pass": "450 on a 200 to 800 scale",
      "price": "US$459 for members, US$599 for non-members"
    },
    "careerRoles": [
      "IT Risk Manager",
      "AI Risk Manager"
    ],
    "nextCerts": [
      "aaism"
    ],
    "prevCerts": [
      "crisc"
    ]
  },
  {
    "id": "gaipt",
    "code": "GAIPT",
    "name": "GIAC AI Penetration Tester",
    "issuer": "giac",
    "level": "advanced",
    "domains": [
      "ai-security",
      "red-team"
    ],
    "isAISecurity": true,
    "status": "current",
    "statusNote": "In presale: sold only with an affiliated course until general sale opens on 9 February 2027.",
    "checked": "2026-12",
    "officialUrl": "https://www.giac.org/certifications/offensive-ai-penetration-tester-gaipt",
    "description": "GAIPT is a GIAC credential for testing the security of AI systems and applications.",
    "whoIsItFor": "Penetration testers who assess applications built on AI models.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Penetration Tester",
      "AI Red Teamer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gpen",
      "goaa"
    ]
  },
  {
    "id": "osai",
    "code": "OSAI",
    "name": "OffSec AI Red Teamer",
    "issuer": "offsec",
    "level": "advanced",
    "domains": [
      "ai-security",
      "red-team"
    ],
    "isAISecurity": true,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSAI is the OffSec credential for attacking AI systems. It goes with the AI-300 course.",
    "whoIsItFor": "Penetration testers and red teamers who test AI-enabled systems.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "course": "AI-300"
    },
    "careerRoles": [
      "AI Red Teamer",
      "Penetration Tester"
    ],
    "nextCerts": [],
    "prevCerts": [
      "oscp"
    ]
  },
  {
    "id": "oswa",
    "code": "OSWA",
    "name": "OffSec Web Assessor",
    "issuer": "offsec",
    "level": "intermediate",
    "domains": [
      "red-team",
      "appsec"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSWA is the OffSec credential for black-box web application testing. It goes with the WEB-200 course.",
    "whoIsItFor": "Web application testers who want a hands-on exam before OSWE.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "course": "WEB-200"
    },
    "careerRoles": [
      "Web Application Tester",
      "Penetration Tester"
    ],
    "nextCerts": [
      "oswe"
    ],
    "prevCerts": []
  },
  {
    "id": "osth",
    "code": "OSTH",
    "name": "OffSec Threat Hunter",
    "issuer": "offsec",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "threat-intel"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSTH is the OffSec credential for threat hunting. It goes with the TH-200 course.",
    "whoIsItFor": "SOC analysts moving into threat hunting.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "course": "TH-200"
    },
    "careerRoles": [
      "Threat Hunter",
      "SOC Analyst"
    ],
    "nextCerts": [],
    "prevCerts": [
      "osda"
    ]
  },
  {
    "id": "osir",
    "code": "OSIR",
    "name": "OffSec Incident Responder",
    "issuer": "offsec",
    "level": "intermediate",
    "domains": [
      "dfir",
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSIR is the OffSec credential for incident response. It goes with the IR-200 course.",
    "whoIsItFor": "Incident responders and SOC analysts.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "course": "IR-200"
    },
    "careerRoles": [
      "Incident Responder",
      "SOC Analyst"
    ],
    "nextCerts": [],
    "prevCerts": [
      "osda"
    ]
  },
  {
    "id": "osee",
    "code": "OSEE",
    "name": "OffSec Exploitation Expert",
    "issuer": "offsec",
    "level": "expert",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.offsec.com/certifications/",
    "description": "OSEE is the OffSec expert credential for advanced Windows exploitation. It goes with the EXP-401 course.",
    "whoIsItFor": "Experienced exploit developers who already hold OSED or have equal skill.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "course": "EXP-401"
    },
    "careerRoles": [
      "Exploit Developer",
      "Vulnerability Researcher"
    ],
    "nextCerts": [],
    "prevCerts": [
      "osed"
    ]
  },
  {
    "id": "pjpt",
    "code": "PJPT",
    "name": "Practical Junior Penetration Tester",
    "issuer": "tcm",
    "level": "beginner",
    "domains": [
      "red-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://certifications.tcm-sec.com/",
    "description": "PJPT is the TCM Security entry credential for internal network penetration testing. It leads to PNPT.",
    "whoIsItFor": "Learners who prefer practical exams with a written report.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Junior Penetration Tester"
    ],
    "nextCerts": [
      "pnpt"
    ],
    "prevCerts": []
  },
  {
    "id": "pmrp",
    "code": "PMRP",
    "name": "Practical Malware Research Professional",
    "formerly": "Practical Junior Malware Researcher (PJMR)",
    "issuer": "tcm",
    "level": "intermediate",
    "domains": [
      "malware",
      "dfir"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://certifications.tcm-sec.com/",
    "description": "PMRP is the TCM Security credential for malware analysis. It was called PJMR until November 2024.",
    "whoIsItFor": "Learners who prefer practical exams with a written report.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Malware Analyst",
      "Incident Responder"
    ],
    "nextCerts": [
      "grem"
    ],
    "prevCerts": []
  },
  {
    "id": "psaa",
    "code": "PSAA",
    "name": "Practical SOC Analyst Associate",
    "issuer": "tcm",
    "level": "beginner",
    "domains": [
      "blue-team"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://certifications.tcm-sec.com/",
    "description": "PSAA is the TCM Security associate credential for security operations work.",
    "whoIsItFor": "Learners who prefer practical exams with a written report.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "SOC Analyst"
    ],
    "nextCerts": [],
    "prevCerts": []
  },
  {
    "id": "papa",
    "code": "PAPA",
    "name": "Practical AI Pentest Associate",
    "issuer": "tcm",
    "level": "intermediate",
    "domains": [
      "ai-security",
      "red-team"
    ],
    "isAISecurity": true,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://certifications.tcm-sec.com/",
    "description": "PAPA is the TCM Security associate credential for testing AI applications.",
    "whoIsItFor": "Learners who prefer practical exams with a written report.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Penetration Tester",
      "AI Red Teamer"
    ],
    "nextCerts": [],
    "prevCerts": []
  },
  {
    "id": "ccis",
    "code": "CCIS",
    "name": "CrowdStrike Certified Identity Specialist",
    "issuer": "crowdstrike",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "vendor"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.pearsonvue.com/us/en/crowdstrike.html",
    "description": "CCIS covers identity protection with the CrowdStrike Falcon platform.",
    "whoIsItFor": "Teams that run the CrowdStrike Falcon platform.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Security Engineer",
      "SOC Analyst"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ccfa"
    ]
  },
  {
    "id": "crowdstrike-cloud",
    "code": "CCCS",
    "name": "CrowdStrike Certified Cloud Specialist",
    "issuer": "crowdstrike",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "vendor"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.pearsonvue.com/us/en/crowdstrike.html",
    "description": "CCCS covers cloud security with the CrowdStrike Falcon platform.",
    "whoIsItFor": "Teams that run the CrowdStrike Falcon platform.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Security Engineer",
      "SOC Analyst"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ccfa"
    ]
  },
  {
    "id": "crowdstrike-siem-engineer",
    "code": "CCSE",
    "name": "CrowdStrike Certified SIEM Engineer",
    "issuer": "crowdstrike",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "vendor"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.pearsonvue.com/us/en/crowdstrike.html",
    "description": "CrowdStrike CCSE covers building and running CrowdStrike's SIEM. It is not the Check Point certification with the same letters.",
    "whoIsItFor": "Teams that run the CrowdStrike Falcon platform.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "Security Engineer",
      "SOC Analyst"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ccfa"
    ]
  },
  {
    "id": "pan-cyber-practitioner",
    "code": "Cybersecurity Practitioner",
    "name": "Palo Alto Networks Cybersecurity Practitioner",
    "issuer": "paloalto",
    "level": "beginner",
    "domains": [
      "blue-team",
      "vendor"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "Entry step of the current Palo Alto Networks program, one level above Cybersecurity Apprentice.",
    "whoIsItFor": "Engineers and analysts who work with Palo Alto Networks products.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "price": "US$150"
    },
    "careerRoles": [
      "Junior SOC Analyst"
    ],
    "nextCerts": [],
    "prevCerts": []
  },
  {
    "id": "pan-netsec-pro",
    "code": "Network Security Professional",
    "name": "Palo Alto Networks Network Security Professional",
    "issuer": "paloalto",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "vendor"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "Covers network security across the Palo Alto Networks portfolio, including next-generation firewalls. Specialist exams follow it.",
    "whoIsItFor": "Engineers and analysts who work with Palo Alto Networks products.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "price": "US$200"
    },
    "careerRoles": [
      "Network Security Engineer"
    ],
    "nextCerts": [],
    "prevCerts": []
  },
  {
    "id": "pan-secops-pro",
    "code": "Security Operations Professional",
    "name": "Palo Alto Networks Security Operations Professional",
    "issuer": "paloalto",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "vendor"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "Covers security operations with the Cortex product family. XDR, XSIAM and XSOAR specialist exams follow it.",
    "whoIsItFor": "Engineers and analysts who work with Palo Alto Networks products.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "price": "US$200"
    },
    "careerRoles": [
      "SOC Analyst",
      "SOC Engineer"
    ],
    "nextCerts": [],
    "prevCerts": []
  },
  {
    "id": "pan-cloud-pro",
    "code": "Cloud Security Professional",
    "name": "Palo Alto Networks Cloud Security Professional",
    "issuer": "paloalto",
    "level": "intermediate",
    "domains": [
      "cloud",
      "vendor"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://www.paloaltonetworks.com/services/education/certification",
    "description": "Covers securing cloud environments with Palo Alto Networks tools.",
    "whoIsItFor": "Engineers and analysts who work with Palo Alto Networks products.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "price": "US$200"
    },
    "careerRoles": [
      "Cloud Security Engineer"
    ],
    "nextCerts": [],
    "prevCerts": []
  },
  {
    "id": "fortinet-nse",
    "code": "NSE 1 to 8",
    "name": "Fortinet Network Security Expert program",
    "issuer": "fortinet",
    "level": "intermediate",
    "domains": [
      "blue-team",
      "vendor"
    ],
    "isAISecurity": false,
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://training.fortinet.com/",
    "description": "Since 15 July 2026, Fortinet certifications use numbered NSE levels again. NSE 1 to 3 cover fundamentals, NSE 4 covers FortiOS administration, NSE 5 to 7 cover products and design, and NSE 8 is the expert level.",
    "whoIsItFor": "Engineers who run Fortinet firewalls and related products.",
    "topics": [],
    "prerequisites": {
      "experience": "Check the issuer page for current requirements.",
      "certs": []
    },
    "exam": {
      "price": "US$200 to US$400 per exam, depending on the level. The NSE 8 practical is US$1,600."
    },
    "careerRoles": [
      "Network Security Engineer",
      "Firewall Administrator"
    ],
    "nextCerts": [],
    "prevCerts": []
  }
];
if (typeof module !== 'undefined') module.exports = { CERTS: CERTS };
