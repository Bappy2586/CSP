"use client";
import borderImage from "@/assets/images/Footer/border-top.png";
import logo from "@/assets/images/Footer/logo.png";
import map from "@/assets/images/Footer/map.png";
import img2 from "@/assets/images/Home/Server/image (1).png";
import img6 from "@/assets/images/Home/Server/image (2).png";
import img5 from "@/assets/images/Home/Server/image (3).png";
import img4 from "@/assets/images/Home/Server/image (4).png";
import img3 from "@/assets/images/Home/Server/image (5).png";
import img7 from "@/assets/images/Home/Server/image (6).png";
import { default as img8 } from "@/assets/images/Home/Server/image (7).png";
import img1 from "@/assets/images/Home/Server/image.png";
import CardImage from "@/assets/images/Service/CardImage.png";
import CardImage2 from "@/assets/images/Service/CardImages/CardImage2.png";
import CardImage3 from "@/assets/images/Service/CardImages/CardImage3.png";
import CardImage4 from "@/assets/images/Service/CardImages/CardImage4.png";
import CardImage5 from "@/assets/images/Service/CardImages/CardImage5.png";
import CardImage6 from "@/assets/images/Service/CardImages/CardImage6.png";
import CardImage7 from "@/assets/images/Service/CardImages/CardImage7.png";
import CardImage8 from "@/assets/images/Service/CardImages/CardImage8.png";
import CardImage9 from "@/assets/images/Service/CardImages/CardImage9.png";
import ApplicationManagement from "@/assets/images/Service/ServiceDetails/Service Details Banner/API & Application Management.png";
import Cloud from "@/assets/images/Service/ServiceDetails/Service Details Banner/Cloud & Hybrid Solutions.jpg";
import computeBanner from "@/assets/images/Service/ServiceDetails/Service Details Banner/Compute & AI.jpg";
import Enterprise from "@/assets/images/Service/ServiceDetails/Service Details Banner/Enterprise Asset & Workflow Management.png";
import Environmental from "@/assets/images/Service/ServiceDetails/Service Details Banner/Environmental & ESG Solutions.jpg";
import Monitoring from "@/assets/images/Service/ServiceDetails/Service Details Banner/Monitoring & Security.png";
import Networking from "@/assets/images/Service/ServiceDetails/Service Details Banner/Networking & Infrastructure.jpg";
import serviceBg from "@/assets/images/Service/ServiceDetails/Service Details Banner/serviceBg.png";
import Storage from "@/assets/images/Service/ServiceDetails/Service Details Banner/Storage & Databases.jpg";
import StorageInfrastructure from "@/assets/images/Service/ServiceDetails/Service Details Banner/Storage & Infrastructure.png";
import automatic from "@/assets/images/Service/ServiceDetails/service details icon/automatic.png";
import DataDurability from "@/assets/images/Service/ServiceDetails/service details icon/Data Durability.png";
import database from "@/assets/images/Service/ServiceDetails/service details icon/database icon.png";
import HighPerformance from "@/assets/images/Service/ServiceDetails/service details icon/High Performance.png";
import optimize from "@/assets/images/Service/ServiceDetails/service details icon/optimise.png";
import relibility from "@/assets/images/Service/ServiceDetails/service details icon/relibility.png";
import scalability from "@/assets/images/Service/ServiceDetails/service details icon/scalibility.png";
import Image from "next/image";
import Link from "next/link";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { TiSocialSkypeOutline } from "react-icons/ti";
import { FaTelegramPlane } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const services = [
    {
      id: 1,
      img: img1,
      cardIcon: CardImage,
      bannerImage: computeBanner,
      title: "Compute & AI",
      description: "Unlock Limitless Computing Power and AI Innovation",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Fast and Scalable Computing",
          description:
            "Handle any workload, from simple websites to complex AI models, with powerful computing options that grow with your needs.",
        },
        {
          id: 2,
          img: database,
          title: "AI-Ready Infrastructure",
          description:
            "Easily build, train, and deploy AI models with ready-to-use tools and machine learning environments.",
        },
      ],
      ProductDetails: {
        subTitle: "Built to Meet Your Most Demanding Workloads",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Virtual Machines and Container",
            description:
              "Run any application easily with flexible virtual machines and lightweight containers.",
          },
          {
            id: 2,
            img: automatic,
            title: "GPU-Powered AI Machines",
            description:
              "Tap into powerful GPU machines specially made for AI, deep learning, and heavy data processing.",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "Serverless Compute",
            description:
              "Focus on building your app, we take care of the servers, auto-scaling, and backend work for you.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Pre-Built AI Services",
            description:
              "Access ready-made AI services like image recognition, language processing, and chatbots to speed up your development.",
          },
        ],
      },

      services: {
        subTitle: "Powering Innovation Through Compute and Intelligence",
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Custom Cloud Compute Solutions",
            description:
              "Get computing solutions tailored to your business size and needs, small apps to enterprise-level projects.",
          },
          {
            id: 2,
            img: relibility,
            title: "AI Development Support",
            description:
              "From machine learning models to deep learning projects, we support your full AI journey with infrastructure and expert help",
          },
        ],
      },

      faqs: [
        {
          id: 1,
          question: "What types of Compute resources do you offer?",
          answer:
            "We offer virtual machines, containers, serverless computing, and GPU instances for heavy workloads like AI.",
        },
        {
          id: 2,
          question: "Can I upgrade my Compute & AI power anytime?",
          answer:
            "Yes, you can scale up or down based on your needs without any downtime..",
        },
        {
          id: 3,
          question: "Do you offer pre-built AI models?",
          answer:
            "Yes, you can use our ready-to-go AI services like text analysis, vision recognition, and chatbot engines..",
        },
        {
          id: 4,
          question: "Is serverless Compute really maintenance-free?",
          answer:
            "Yes! You focus on coding, and we handle the servers, scaling, and uptime automatically.",
        },
        {
          id: 5,
          question: "Are GPUs available for rent on-demand?",
          answer:
            "Absolutely. You can spin up GPU-powered machines anytime you need them for AI or big data tasks.",
        },
        {
          id: 6,
          question: "How secure is your Compute service?",
          answer:
            "Security is built-in with encryption, firewall protection, and constant monitoring.",
        },
      ],
    },

    {
      id: 2,
      img: img2,
      cardIcon: CardImage2,
      bannerImage: Storage,
      title: "Storage & Databases",
      description: "Store and manage your data safely and easily.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Secure and Scalable Storage",
          description:
            "Store your data safely and scale whenever needed, with automatic backups and high availability.",
        },
        {
          id: 2,
          img: database,
          title: "Flexible Database Options",
          description:
            "Choose from SQL, NoSQL, or fully managed databases to fit your app or business requirements.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Powerful tools to organise, protect, and access your information.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Object and File Storage",
            description:
              "Save and access files, images, and documents anytime with our easy-to-use storage systems.",
          },
          {
            id: 2,
            img: automatic,
            title: "Managed Databases",
            description:
              "Let us handle maintenance, backups, and updates while you focus on building your application",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "High-Speed Data Access",
            description:
              "Get lightning-fast performance for reading and writing data, even at large scales",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Multi-Region Replication",
            description:
              "Keep your data synced across regions for better reliability and speed around the world",
          },
        ],
      },

      services: {
        subTitle:
          "Custom storage and database services for your business growth.",
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Custom Storage Plansy",
            description:
              "Whether you need basic file storage or enterprise-grade data systems, we offer solutions for every need",
          },
          {
            id: 2,
            img: relibility,
            title: "Database Design and Optimisation",
            description:
              "Get help setting up or optimising databases that fit your use case and grow with your data.",
          },
        ],
      },
      faqs: [
        {
          id: 1,
          question: "What types of databases do you support?",
          answer:
            "We support MySQL, PostgreSQL, MongoDB, Redis, and more both SQL and NoSQL.",
        },
        {
          id: 2,
          question: "Is your storage system encrypted?",
          answer: "Yes, all data is encrypted both at rest and during transfer",
        },
        {
          id: 3,
          question: "Can I restore accidentally deleted data?",
          answer:
            "Yes, we offer snapshot and backup recovery for most storage types..",
        },
        {
          id: 4,
          question: "How fast is your file access speed?",
          answer:
            "Very fast! Designed to handle high-performance apps and real-time data processing.",
        },
        {
          id: 5,
          question: "Can I move existing data from another platform?",
          answer:
            "Yes, we provide tools and support for smooth data migration.",
        },
        {
          id: 6,
          question: "Do I need to manage database servers?",
          answer:
            "Not at all. Our managed database service takes care of updates, backups, and scaling.",
        },
      ],
    },

    {
      id: 3,
      img: img3,
      bannerImage: Networking,
      cardIcon: CardImage3,
      title: "Networking & Infrastructure",
      description:
        " Build strong, reliable connections across your cloud systems.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Quick Connections to Count on",
          description:
            "Enjoy high-speed, low-latency connections with global coverage and 99.99% uptime.",
        },
        {
          id: 2,
          img: database,
          title: "Built for Business Growth",
          description:
            "Easily scale your network and infrastructure as your business grows.",
        },
      ],
      ProductDetails: {
        subTitle: " Secure and flexible networking made simple for your needs.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Virtual Private Cloud (VPC)",
            description:
              "Create secure, isolated cloud environments for your apps and data.",
          },
          {
            id: 2,
            img: automatic,
            title: "Load Balancers",
            description:
              "Distribute traffic evenly across your servers to ensure fast and reliable performance.",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "Content Delivery Network (CDN)",
            description:
              "Speed up your website or app for users anywhere in the world.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Direct Connectivity",
            description:
              "Set up dedicated network connections for low-latency and high-security needs.",
          },
        ],
      },

      services: {
        subTitle:
          "Networking solutions designed for performance and stability.",
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Reliable Network Design and Deployment",
            description:
              "We help design custom network setups tailored to your apps, teams, and security needs.",
          },
          {
            id: 2,
            img: relibility,
            title: "Infrastructure as a Service (IaaS)",
            description:
              "Get ready-to-use virtual infrastructure so you can launch fast without hardware headaches.",
          },
        ],
      },
      faqs: [
        {
          id: 1,
          question: "What is a VPC, and why do I need one?",
          answer:
            "A Virtual Private Cloud gives you a secure and private space in the cloud — great for sensitive data.",
        },
        {
          id: 2,
          question: "Can I connect on-premise systems to your cloud?",
          answer:
            "Yes, you can use VPN or direct connect options to link your existing systems to the cloud.",
        },
        {
          id: 3,
          question: " How does load balancing work?",
          answer:
            "It spreads user traffic across your servers to keep things running smoothly and prevent overload.",
        },
        {
          id: 4,
          question: "Is your infrastructure scalable?",
          answer:
            "Yes, you can scale up or down with just a few clicks, anytime",
        },
        {
          id: 5,
          question: "Can I use your services global?",
          answer:
            "Absolutely. We support multiple regions and global networking.",
        },
        {
          id: 6,
          question: "Do I get DDoS protection?",
          answer:
            "Yes, all our network services come with built-in DDoS protection.",
        },
      ],
    },

    {
      id: 4,
      img: img4,
      bannerImage: ApplicationManagement,
      cardIcon: CardImage4,
      title: "API & Application Management",
      description: "Create, manage, and scale APIs and apps with ease.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Smooth API Management",
          description:
            "Design, deploy, and manage APIs easily, with built-in monitoring and control.",
        },
        {
          id: 2,
          img: database,
          title: "Simplified App Deployment",
          description:
            "Deploy your applications faster with integrated tools for scaling and updates.",
        },
      ],
      ProductDetails: {
        subTitle: "Tools that simplify your app development and management.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "API Gateway",
            description:
              "Securely expose and manage your APIs with built-in authentication and traffic control.",
          },
          {
            id: 2,
            img: automatic,
            title: "Version Control and Rollbacks",
            description:
              "Keep your app updates organised and roll back instantly if anything breaks.",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "Application Hosting",
            description:
              "Host your apps in a managed environment with high uptime and auto-scaling",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Real-Time Analytics",
            description:
              "Get live data on usage, errors, and performance to keep things running smoothly.",
          },
        ],
      },

      services: {
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "API Integration & Optimization",
            description:
              "Let us help you connect systems, improve speed, and secure your APIs.",
          },
          {
            id: 2,
            img: relibility,
            title: "Application Lifecycle Support",
            description:
              " From first deployment to continuous updates, we’re with you every step of the way.",
          },
        ],
      },
      faqs: [
        {
          id: 1,
          question: "Can I use your API gateway with any app?",
          answer:
            " Yes, our API gateway works with all modern apps and supports REST, GraphQL, and more.",
        },
        {
          id: 2,
          question: "How do I monitor my APIs?",
          answer:
            "You get real-time dashboards, alerts, and detailed logs for full visibility.",
        },
        {
          id: 3,
          question: "What if my app traffic suddenly spikes?",
          answer:
            "Our auto-scaling features handle it for you, no manual work needed.",
        },
        {
          id: 4,
          question: "Do you support CI/CD integration?",
          answer:
            "Yes, we integrate with popular tools like GitHub, GitLab, and Jenkins.",
        },
        {
          id: 5,
          question: "Is there version control for APIs?",
          answer: "Yes, you can version your APIs and roll back anytime.",
        },
        {
          id: 6,
          question: " How secure are your app hosting tools?",
          answer:
            "We use firewalls, access control, and encryption to keep your apps safe.",
        },
      ],
    },

    {
      id: 5,
      img: img5,
      bannerImage: Environmental,
      cardIcon: CardImage5,
      title: "Environmental & ESG Solutions",
      description: "Track and improve your environmental and social goals.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Build a Greener Future",
          description:
            "Easily track, manage, and reduce your carbon footprint with smart cloud tools.",
        },
        {
          id: 2,
          img: database,
          title: "Meet ESG Goals with Confidence",
          description:
            "Simplify reporting and make better decisions with real-time data on your environmental, social, and governance impact.",
        },
      ],
      ProductDetails: {
        subTitle: "Easy tools for ESG reporting, analysis, and action.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Carbon Tracking and Reporting",
            description:
              "Monitor your emissions and create custom reports to stay aligned with global standards.",
          },
          {
            id: 2,
            img: automatic,
            title: "Sustainable Cloud Infrastructure",
            description:
              "Use energy-efficient cloud services that help you cut down on waste and power usage.",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "ESG Analytics Dashboard",
            description:
              "Get a clear view of your sustainability efforts and track progress with easy-to-read dashboards.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Compliance Made Simple",
            description:
              "Stay ahead of regulations with tools that simplify ESG compliance and documentation.",
          },
        ],
      },

      services: {
        subTitle: "Practical solutions to meet your ESG commitments.",
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "ESG Data Management",
            description:
              "Collect, organise, and report your ESG data without the usual headaches.",
          },
          {
            id: 2,
            img: relibility,
            title: "Sustainability Consulting",
            description:
              "Get expert advice on making your cloud operations greener and meeting your environmental goals.",
          },
        ],
      },

      faqs: [
        {
          id: 1,
          question: "What does ESG stand for?",
          answer:
            "It stands for Environmental, Social, and Governance important areas businesses track to show responsibility and sustainability.",
        },
        {
          id: 2,
          question: "How can I track my carbon footprint?",
          answer:
            "We offer dashboards and tools that automatically monitor and report your emissions data.",
        },
        {
          id: 3,
          question: " Is your cloud service eco-friendly?",
          answer:
            "Yes, our cloud runs on optimised, energy-efficient data centres",
        },
        {
          id: 4,
          question: "Can I create custom ESG reports?",
          answer:
            "Absolutely. You can build custom reports to match your business and industry needs.",
        },
        {
          id: 5,
          question: "Do you help with ESG compliance?",
          answer:
            "Yes, we offer tools and consulting to help meet local and international standards",
        },
        {
          id: 6,
          question: "Can small businesses use these services too?",
          answer:
            "Definitely. Our solutions are built to support companies of all sizes.",
        },
      ],
    },

    {
      id: 6,
      img: img6,
      bannerImage: StorageInfrastructure,
      cardIcon: CardImage6,
      title: "Storage & Infrastructure",
      description: "Reliable storage and cloud infrastructure for every need.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Reliable Storage and Strong Foundations",
          description:
            "Easily store, manage, and protect your data with cloud systems you can trust.",
        },
        {
          id: 2,
          img: database,
          title: " Infrastructure Built for Growth",
          description:
            "Scale your business faster with dependable and flexible infrastructure services.",
        },
      ],
      ProductDetails: {
        subTitle: "Flexible systems to store, manage, and move your data.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "High-Performance Storage",
            description:
              "Access your data quickly and securely anytime, from anywhere",
          },
          {
            id: 2,
            img: automatic,
            title: "Block, File, and Object Storage",
            description:
              "Choose the right type of storage to match your application needs.",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "Scalable Infrastructure",
            description:
              "Growing without limits easily adds more resources as your demands change.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Disaster Recovery and Backup",
            description:
              "Keep your business safe with automatic backups and fast recovery options.",
          },
        ],
      },

      services: {
        subTitle: "End-to-end storage and infrastructure support made simple.",
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Cloud Storage Solutions",
            description:
              "Secure and scalable storage options for businesses of all sizes.",
          },
          {
            id: 2,
            img: relibility,
            title: "Infrastructure Planning and Management",
            description:
              "Expert support to design, build, and maintain your cloud infrastructure.",
          },
        ],
      },
      faqs: [
        {
          id: 1,
          question: "What types of storage do you offer?",
          answer:
            "We offer block storage, file storage, and object storage depending on your needs.",
        },
        {
          id: 2,
          question: "Is my data safe in your storage?",
          answer:
            "Yes, all storage comes with built-in encryption and regular backups.",
        },
        {
          id: 3,
          question: " Can I scale my infrastructure as my business grows?",
          answer: "Of course. You can easily add more resources anytime.",
        },
        {
          id: 4,
          question: " Is there a limit to how much I can store?",
          answer: "No, you can scale your storage as much as you need..",
        },
        {
          id: 5,
          question: "What happens if my system crashes?",
          answer:
            "Our disaster recovery systems will restore your data quickly and safely.",
        },
        {
          id: 6,

          question: "How easy is it to migrate my data to your platform?",
          answer:
            "Very easy. We provide tools and personal support to help you move smoothly.",
        },
      ],
    },

    {
      id: 7,
      img: img7,
      bannerImage: Cloud,
      cardIcon: CardImage7,
      title: "Cloud & Hybrid Solutions",
      description: "Connect your cloud and on-premise systems the smart way",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "The Best of Both Worlds",
          description:
            "Blend public cloud, private cloud, and on-premise systems for maximum flexibility.",
        },
        {
          id: 2,
          img: database,
          title: "Smooth Cloud Journeys",
          description:
            "Easily move, manage, and optimize your apps across different environments.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Tools to help you move, scale, and manage across environments.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Hybrid Cloud Architecture",
            description:
              "Combine cloud and local resources in one seamless setup.",
          },
          {
            id: 2,
            img: automatic,
            title: "Cloud Migration Services",
            description:
              "Move your apps and data safely into the cloud with minimal disruption",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "Unified Management Tools",
            description:
              "Manage all your resources cloud and on-premises from a single dashboard.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Cost Optimization Strategies",
            description:
              "Keep costs under control with smart tools that find and fix inefficiencies.",
          },
        ],
      },

      services: {
        subTitle: "Flexible hybrid solutions built for your success.",
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Hybrid Cloud Setup and Management",
            description:
              "Design and manage a custom cloud environment that fits your exact needs.",
          },
          {
            id: 2,
            img: relibility,
            title: "Cloud Migration Planning and Execution",
            description:
              "Get expert help to move your data and apps into the cloud securely",
          },
        ],
      },

      faqs: [
        {
          id: 1,
          question: " What is a hybrid cloud?",
          answer:
            "It’s a setup that mixes public cloud, private cloud, and on-prem systems for better flexibility.",
        },
        {
          id: 2,
          question: "Can you help move my old systems to the cloud?",
          answer:
            "Yes, we offer full migration services to make the move safe and smooth.",
        },
        {
          id: 3,
          question: "How do I manage both cloud and on-site resources?",
          answer:
            "You’ll get a unified dashboard to easily manage everything in one place.",
        },
        {
          id: 4,
          question: "Is hybrid cloud expensive?",
          answer:
            "Not at all, it often saves money by using the best setup for each workload.",
        },
        {
          id: 5,
          question: "Can I add new cloud resources later??",
          answer: "Yes, easily scale up as your business grows or changes.",
        },
        {
          id: 6,
          question: "How secure is a hybrid setup?",
          answer:
            "Very secure, with end-to-end encryption, firewalls, and strict access control.",
        },
      ],
    },

    {
      id: 8,
      img: img8,
      bannerImage: Monitoring,
      cardIcon: CardImage8,
      title: "Monitoring & Security",
      description: "Stay safe and in control with smart monitoring.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Keep an Eye on Everything",
          description:
            "Get full visibility into your systems with real-time monitoring and alerts.",
        },
        {
          id: 2,
          img: database,
          title: "Security You Can Trust",
          description:
            "Protect your business with built-in security features that keep threats away.",
        },
      ],
      ProductDetails: {
        subTitle: "Real-time security and tracking to protect your systems.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "System and Application Monitoring",
            description:
              "Track performance, uptime, and health across all your cloud systems.",
          },
          {
            id: 2,
            img: automatic,
            title: "Threat Detection and Response",
            description:
              "Get alerts for suspicious activities and respond fast before they cause damage.",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "Vulnerability Scanning",
            description:
              "Spot and fix security issues before they become serious problems.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Compliance and Reporting Tools",
            description:
              "Easily meet industry compliance needs with automated security reporting.",
          },
        ],
      },

      services: {
        subTitle: "Security and monitoring services for peace of mind.",
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Cloud Monitoring Services",
            description:
              "Continuous tracking and alerting to keep your cloud environment healthy.",
          },
          {
            id: 2,
            img: relibility,
            title: "Security Operations Support",
            description:
              "Experts help to strengthen your cloud defences and respond to threats quickly.",
          },
        ],
      },
      faqs: [
        {
          id: 1,
          question: "What systems can you monitor?",
          answer:
            "We can monitor your servers, databases, apps, networks — everything.",
        },
        {
          id: 2,
          question: "How fast do you alert me to problems?",
          answer:
            "Instant alerts through email, SMS, or dashboard notification",
        },
        {
          id: 3,
          question: "What security measures do you offer?",
          answer:
            "Threat detection, firewalls, encryption, vulnerability scanning, and more",
        },
        {
          id: 4,
          question: "Can you help meet compliance requirements?",
          answer:
            "Yes, we offer tools and support for GDPR, HIPAA, PCI DSS, and more",
        },
        {
          id: 5,
          question: " Is there any downtime during monitoring setup?",
          answer:
            "No, the setup is smooth and doesn’t interrupt your services.",
        },
        {
          id: 6,
          question: "Do you offer a security audit service?",
          answer: "Yes, we can perform full audits and suggest improvements.",
        },
      ],
    },

    {
      id: 9,
      img: img1,
      bannerImage: Enterprise,
      cardIcon: CardImage9,
      title: "Enterprise Asset & Workflow Management",
      description: "Manage assets and workflows to run smoother, faster.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Manage Everything in One Place",
          description:
            "Keep track of assets, projects, and workflows with easy-to-use cloud tools.",
        },
        {
          id: 2,
          img: database,
          title: "Boost Team Productivity",
          description:
            "Simplify tasks and improve teamwork with smart, automated workflows.",
        },
      ],
      ProductDetails: {
        subTitle: "Simplify operations and improve productivity at every step.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Asset Tracking and Management",
            description:
              "Stay on top of your hardware, software, and digital assets from anywhere.",
          },
          {
            id: 2,
            img: automatic,
            title: "Workflow Automation",
            description: "Save time by automating routine tasks and approvals.",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "Role-Based Access Controls",
            description:
              "Make sure the right people have the right access to the right resources.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Analytics and Insights",
            description:
              "Get a clear picture of operations, project progress, and resource usage.",
          },
        ],
      },

      services: {
        subTitle: "Smart tools to manage assets and automate work.",
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Enterprise Asset Management Solutions",
            description:
              "Organize, track, and protect all your assets easily with our cloud-based tools.",
          },
          {
            id: 2,
            img: relibility,
            title: "Workflow Design and Optimisation",
            description:
              "Build smarter, faster workflows that save time and cut manual work",
          },
        ],
      },
      faqs: [
        {
          id: 1,
          question: "What types of assets can I manage?",
          answer:
            "You can manage IT equipment, software licenses, cloud resources, and more.",
        },
        {
          id: 2,
          question: "Can workflows be customized for my business?",
          answer:
            "Absolutely, you can create workflows that fit your exact needs.",
        },
        {
          id: 3,
          question: "How does asset tracking work?",
          answer:
            "We provide dashboards and reports that show where your assets are and how they’re used.",
        },
        {
          id: 4,
          question: "Can I automate approvals and tasks?",
          answer:
            "Yes, you can automate routine steps to speed up your processes.",
        },
        {
          id: 5,
          question: "Is this service good for remote teams?",
          answer:
            "Definitely. Teams can collaborate and manage workflows from anywhere",
        },
        {
          id: 6,
          question: "How secure is my asset and workflow data?",
          answer:
            "We use strong encryption and access control to keep everything safe",
        },
      ],
    },
  ];

  return (
    <div className="bg-[#121820] ">
      <div
        style={{ backgroundImage: `url(${map.src})` }}
        className="  text-gray-50 bg-cover bg-center relative container  "
      >
        <div className=" mx-auto space-y-6 md:space-y-12 relative z-10  ">
          <Image src={borderImage} alt="top-border" className="w-full" />
          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-between mt-10">
            {/* Brand and Contact Info */}
            <div className="">
              <div className="flex justify-center space-x-3 md:justify-start items-center mb-4">
                <Image alt="logo" src={logo} />
              </div>
              <div className="my-6">
                <p className="text-[15px] mb-2  md:text-left lg:w-md text-[#C4C4C4]">
                  Mackdo offers world-class cloud services hosted in its own
                  data center in Bangladesh, providing a wide range of services
                  in line with technological advancements.
                </p>
              </div>
              <div className="text-[#C4C4C4] my-10">
                <p className="text-[15px] mb-2  md:text-left">
                  258-262 Romford Road, Forest Gate, E7 9HZ <br />
                  London, United Kingdom.
                </p>
                <p className="text-[15px] mb-2  md:text-left">
                  Email:{" "}
                  <Link href="mailto:info@mackdo.com" className="">
                    info@mackdo.com
                  </Link>
                </p>
                <p className="text-[15px] mb-4  md:text-left">
                  Phone: +880 255 934 949
                </p>
              </div>
              {/* Social Media Icons */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 ">
                <Link
                  rel="noopener noreferrer"
                  href={`https://www.facebook.com/BulipeGlobal`}
                  target="_blank"
                  title="Facebook"
                  className="flex items-center justify-center w-10 h-10 rounded border border-primary "
                >
                  <FaFacebookF className="w-6 h-6" />
                </Link>

                <Link
                  rel="noopener noreferrer"
                  href="https://x.com/BulipeGlobal"
                  target="_blank"
                  title="Twitter"
                  className="flex items-center justify-center w-10 h-10 rounded border border-primary  "
                >
                  <FaXTwitter className="w-6 h-6" />
                </Link>
                <Link
                  rel="noopener noreferrer"
                  href="https://www.instagram.com/bulipeglobal/"
                  target="_blank"
                  title="Instagram"
                  className="flex items-center justify-center w-10 h-10 rounded border border-primary  "
                >
                  <FaInstagram className="w-6 h-6" />
                </Link>
                <Link
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/company/bulipeglobal/posts/?feedView=all"
                  target="_blank"
                  title="LinkedIn"
                  className="flex items-center justify-center w-10 h-10 rounded border border-primary  "
                >
                  <FaLinkedinIn className="w-6 h-6" />
                </Link>
                <Link
                  rel="noopener noreferrer"
                  href="https://wa.me/+8801825004976?text=Hello%20Bulipe%20Tech,%20I%20would%20like%20to%20get%20in%20touch!"
                  target="_blank"
                  title="WhatsApp"
                  className="flex items-center justify-center w-10 h-10 rounded border border-primary  "
                >
                  <FaWhatsapp className="w-6 h-6" />
                </Link>
              </div>
            </div>
            <div className="flex gap-2  justify-between ">
              {/* Services Section */}
              <div className="   md:text-left">
                <p className="pb-1  text-xl font-semibold mb-5 text-[#44C5FF]">
                  Services
                </p>
                <ul className="text-[15px] flex flex-col items-start  space-y-4 text-[#C4C4C4]">
                  {services.map((service, i) => (
                    <li key={i}>
                      <Link
                        rel="noopener noreferrer"
                        href={`/services/${service?.id}`}
                        className="hover:text-primary "
                      >
                        {service?.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Links Section */}
              <div className=" md:text-left">
                <p className="pb-1 text-xl font-semibold mb-5 text-[#44C5FF]">
                  Quick Links
                </p>
                <ul className="text-[15px] flex flex-col items-start  space-y-4 text-[#C4C4C4]">
                  <li>
                    <Link
                      rel="noopener noreferrer"
                      href="/solutions"
                      className="hover:text-primary "
                    >
                      Solutions
                    </Link>
                  </li>
                  <li>
                    <Link
                      rel="noopener noreferrer"
                      href="/products"
                      className="hover:text-primary "
                    >
                      Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      rel="noopener noreferrer"
                      href="/pricing"
                      className="hover:text-primary "
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      rel="noopener noreferrer"
                      href="/resources"
                      className="hover:text-primary "
                    >
                      Resources
                    </Link>
                  </li>
                  <li>
                    <Link
                      rel="noopener noreferrer"
                      href="/find-us"
                      className="hover:text-primary "
                    >
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      rel="noopener noreferrer"
                      href="/pricing/#faq"
                      className="hover:text-primary "
                    >
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t-2 border-[#44C5FF] opacity-50"></div>

          {/* Copyright and Legal Links */}
          <div className="pb-5 ">
            <div className="flex justify-between  text-[15px]">
              <p>© Mackdo 2024. All rights reserved.</p>
              <div className="flex items-center space-x-4 ">
                <Link href={"/terms"} className="hover:text-primary ">
                  Terms & Condition
                </Link>
                <Link href={"#"} className="hover:text-primary ">
                  Privacy Policy{" "}
                </Link>
              </div>
            </div>
            <p className="text-xs text-[#C4C4C4] mt-4">
              By visiting or using our sites, services, or tools, you agree that
              we or our trusted service providers may use cookies to store
              information, enhancing your experience by making it faster, safer,
              and more efficient, as well as for marketing purposes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
