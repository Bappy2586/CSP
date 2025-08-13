import CardImage from "@/assets/images/Service/CardImage.png";
import bg from "@/assets/images/Service/CardImages/Background.png";
import CardImage2 from "@/assets/images/Service/CardImages/CardImage2.png";
import CardImage3 from "@/assets/images/Service/CardImages/CardImage3.png";
import CardImage4 from "@/assets/images/Service/CardImages/CardImage4.png";
import CardImage5 from "@/assets/images/Service/CardImages/CardImage5.png";
import CardImage6 from "@/assets/images/Service/CardImages/CardImage6.png";
import CardImage7 from "@/assets/images/Service/CardImages/CardImage7.png";
import CardImage8 from "@/assets/images/Service/CardImages/CardImage8.png";
import CardImage9 from "@/assets/images/Service/CardImages/CardImage9.png";
import ServiceCard from "@/Components/Ui/ServiceCard/ServiceCard";
import Image from "next/image";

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

const CardSection = () => {
  const imageBgColors = [
    "bg-[#377dff]",
    "bg-[#ed4c78]",
    "bg-[#f5c998]",
    "bg-[#00c9a7]",
  ];

  // card data
  const CardDatas = [
    {
      id: 1,
      cardIcon: CardImage,
      bannerImage: computeBanner,
      title: "Compute & AI",
      slug: "compute-ai",
      description: "Fast and smart computing with AI to boost performance.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Limitless Scalability",
          description:
            "Store data with ease and affordability, using highly scalable Object Storage solutions and experience limitless scalability with a flexible pricing model.",
        },
        {
          id: 2,
          img: database,
          title: "Ideal for databases",
          description:
            "Ideal for databases, virtual machines, disaster recovery, high-performance computing, media, AI/ML, e-commerce, finance, and healthcare and more.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Optimized Data Experience",
            description:
              "Object storage solutions that optimize your data experience, delivering high performance and scalability for your business needs.",
          },
          {
            id: 2,
            img: automatic,
            title: "Automatic Backup",
            description:
              "Protect your valuable data from loss and leverage object storage backup solutions integrated with popular platforms like cPanel, WordPress, and more",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "High-Performance",
            description:
              "With state-of-the-art security measures, you get reliable and secure object storage solutions that offer high performance and scalability for your business.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Data Durability",
            description:
              "Ensure data durability in the event of hardware failures, power outages, or other problems, guaranteeing data integrity and availability.",
          },
        ],
      },
      services: {
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Reliability",
            description:
              "Highly scalable and durable object storage for unstructured data.",
          },
          {
            id: 2,
            img: relibility,
            title: "Customizable Data Management",
            description:
              "High-performance block storage for databases and applications.",
          },
        ],
      },
    },
    {
      id: 2,
      cardIcon: CardImage2,
      bannerImage: Storage,
      title: "Storage & Databases",
      slug: "storage-databases",
      description: "Safe and scalable storage for all your data needs.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Limitless Scalability",
          description:
            "Store data with ease and affordability, using highly scalable Object Storage solutions and experience limitless scalability with a flexible pricing model.",
        },
        {
          id: 2,
          img: database,
          title: "Ideal for databases",
          description:
            "Ideal for databases, virtual machines, disaster recovery, high-performance computing, media, AI/ML, e-commerce, finance, and healthcare and more.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Optimized Data Experience",
            description:
              "Object storage solutions that optimize your data experience, delivering high performance and scalability for your business needs.",
          },
          {
            id: 2,
            img: automatic,
            title: "Automatic Backup",
            description:
              "Protect your valuable data from loss and leverage object storage backup solutions integrated with popular platforms like cPanel, WordPress, and more",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "High-Performance",
            description:
              "With state-of-the-art security measures, you get reliable and secure object storage solutions that offer high performance and scalability for your business.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Data Durability",
            description:
              "Ensure data durability in the event of hardware failures, power outages, or other problems, guaranteeing data integrity and availability.",
          },
        ],
      },
      services: {
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Reliability",
            description:
              "Highly scalable and durable object storage for unstructured data.",
          },
          {
            id: 2,
            img: relibility,
            title: "Customizable Data Management",
            description:
              "High-performance block storage for databases and applications.",
          },
        ],
      },
    },
    {
      id: 3,
      bannerImage: Networking,
      cardIcon: CardImage3,
      title: "Networking & Infrastructure",
      slug: "networking-infrastructure",
      description:
        "Strong and reliable network solutions for smooth operations.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Limitless Scalability",
          description:
            "Store data with ease and affordability, using highly scalable Object Storage solutions and experience limitless scalability with a flexible pricing model.",
        },
        {
          id: 2,
          img: database,
          title: "Ideal for databases",
          description:
            "Ideal for databases, virtual machines, disaster recovery, high-performance computing, media, AI/ML, e-commerce, finance, and healthcare and more.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Optimized Data Experience",
            description:
              "Object storage solutions that optimize your data experience, delivering high performance and scalability for your business needs.",
          },
          {
            id: 2,
            img: automatic,
            title: "Automatic Backup",
            description:
              "Protect your valuable data from loss and leverage object storage backup solutions integrated with popular platforms like cPanel, WordPress, and more",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "High-Performance",
            description:
              "With state-of-the-art security measures, you get reliable and secure object storage solutions that offer high performance and scalability for your business.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Data Durability",
            description:
              "Ensure data durability in the event of hardware failures, power outages, or other problems, guaranteeing data integrity and availability.",
          },
        ],
      },
      services: {
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Reliability",
            description:
              "Highly scalable and durable object storage for unstructured data.",
          },
          {
            id: 2,
            img: relibility,
            title: "Customizable Data Management",
            description:
              "High-performance block storage for databases and applications.",
          },
        ],
      },
    },
    {
      id: 4,
      bannerImage: ApplicationManagement,
      cardIcon: CardImage4,
      title: "API & Application Management",
      slug: "api-application-management",
      description: "Easy tools to build, manage, and secure your apps.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Limitless Scalability",
          description:
            "Store data with ease and affordability, using highly scalable Object Storage solutions and experience limitless scalability with a flexible pricing model.",
        },
        {
          id: 2,
          img: database,
          title: "Ideal for databases",
          description:
            "Ideal for databases, virtual machines, disaster recovery, high-performance computing, media, AI/ML, e-commerce, finance, and healthcare and more.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Optimized Data Experience",
            description:
              "Object storage solutions that optimize your data experience, delivering high performance and scalability for your business needs.",
          },
          {
            id: 2,
            img: automatic,
            title: "Automatic Backup",
            description:
              "Protect your valuable data from loss and leverage object storage backup solutions integrated with popular platforms like cPanel, WordPress, and more",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "High-Performance",
            description:
              "With state-of-the-art security measures, you get reliable and secure object storage solutions that offer high performance and scalability for your business.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Data Durability",
            description:
              "Ensure data durability in the event of hardware failures, power outages, or other problems, guaranteeing data integrity and availability.",
          },
        ],
      },
      services: {
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Reliability",
            description:
              "Highly scalable and durable object storage for unstructured data.",
          },
          {
            id: 2,
            img: relibility,
            title: "Customizable Data Management",
            description:
              "High-performance block storage for databases and applications.",
          },
        ],
      },
    },
    {
      id: 5,
      bannerImage: Environmental,
      cardIcon: CardImage5,
      title: "Environmental & ESG Solutions",
      slug: "environmental-esg-solutions",
      description:
        "Tech solutions to support sustainability and business goals.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Limitless Scalability",
          description:
            "Store data with ease and affordability, using highly scalable Object Storage solutions and experience limitless scalability with a flexible pricing model.",
        },
        {
          id: 2,
          img: database,
          title: "Ideal for databases",
          description:
            "Ideal for databases, virtual machines, disaster recovery, high-performance computing, media, AI/ML, e-commerce, finance, and healthcare and more.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Optimized Data Experience",
            description:
              "Object storage solutions that optimize your data experience, delivering high performance and scalability for your business needs.",
          },
          {
            id: 2,
            img: automatic,
            title: "Automatic Backup",
            description:
              "Protect your valuable data from loss and leverage object storage backup solutions integrated with popular platforms like cPanel, WordPress, and more",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "High-Performance",
            description:
              "With state-of-the-art security measures, you get reliable and secure object storage solutions that offer high performance and scalability for your business.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Data Durability",
            description:
              "Ensure data durability in the event of hardware failures, power outages, or other problems, guaranteeing data integrity and availability.",
          },
        ],
      },
      services: {
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Reliability",
            description:
              "Highly scalable and durable object storage for unstructured data.",
          },
          {
            id: 2,
            img: relibility,
            title: "Customizable Data Management",
            description:
              "High-performance block storage for databases and applications.",
          },
        ],
      },
    },
    {
      id: 6,
      bannerImage: StorageInfrastructure,
      cardIcon: CardImage6,
      title: "Storage & Infrastructure",
      slug: "storage-infrastructure",
      description:
        "Flexible storage and infrastructure to grow with your business.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Limitless Scalability",
          description:
            "Store data with ease and affordability, using highly scalable Object Storage solutions and experience limitless scalability with a flexible pricing model.",
        },
        {
          id: 2,
          img: database,
          title: "Ideal for databases",
          description:
            "Ideal for databases, virtual machines, disaster recovery, high-performance computing, media, AI/ML, e-commerce, finance, and healthcare and more.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Optimized Data Experience",
            description:
              "Object storage solutions that optimize your data experience, delivering high performance and scalability for your business needs.",
          },
          {
            id: 2,
            img: automatic,
            title: "Automatic Backup",
            description:
              "Protect your valuable data from loss and leverage object storage backup solutions integrated with popular platforms like cPanel, WordPress, and more",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "High-Performance",
            description:
              "With state-of-the-art security measures, you get reliable and secure object storage solutions that offer high performance and scalability for your business.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Data Durability",
            description:
              "Ensure data durability in the event of hardware failures, power outages, or other problems, guaranteeing data integrity and availability.",
          },
        ],
      },
      services: {
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Reliability",
            description:
              "Highly scalable and durable object storage for unstructured data.",
          },
          {
            id: 2,
            img: relibility,
            title: "Customizable Data Management",
            description:
              "High-performance block storage for databases and applications.",
          },
        ],
      },
    },
    {
      id: 7,
      bannerImage: Cloud,
      cardIcon: CardImage7,
      title: "Cloud & Hybrid Solutions",
      slug: "cloud-hybrid-solutions",
      description: "Seamless cloud solutions for a connected business.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Limitless Scalability",
          description:
            "Store data with ease and affordability, using highly scalable Object Storage solutions and experience limitless scalability with a flexible pricing model.",
        },
        {
          id: 2,
          img: database,
          title: "Ideal for databases",
          description:
            "Ideal for databases, virtual machines, disaster recovery, high-performance computing, media, AI/ML, e-commerce, finance, and healthcare and more.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Optimized Data Experience",
            description:
              "Object storage solutions that optimize your data experience, delivering high performance and scalability for your business needs.",
          },
          {
            id: 2,
            img: automatic,
            title: "Automatic Backup",
            description:
              "Protect your valuable data from loss and leverage object storage backup solutions integrated with popular platforms like cPanel, WordPress, and more",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "High-Performance",
            description:
              "With state-of-the-art security measures, you get reliable and secure object storage solutions that offer high performance and scalability for your business.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Data Durability",
            description:
              "Ensure data durability in the event of hardware failures, power outages, or other problems, guaranteeing data integrity and availability.",
          },
        ],
      },
      services: {
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Reliability",
            description:
              "Highly scalable and durable object storage for unstructured data.",
          },
          {
            id: 2,
            img: relibility,
            title: "Customizable Data Management",
            description:
              "High-performance block storage for databases and applications.",
          },
        ],
      },
    },
    {
      id: 8,
      bannerImage: Monitoring,
      cardIcon: CardImage8,
      title: "Monitoring & Security",
      slug: "monitoring-security",
      description:
        "Advanced security and monitoring solutions to protect and optimize IT operations.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Limitless Scalability",
          description:
            "Store data with ease and affordability, using highly scalable Object Storage solutions and experience limitless scalability with a flexible pricing model.",
        },
        {
          id: 2,
          img: database,
          title: "Ideal for databases",
          description:
            "Ideal for databases, virtual machines, disaster recovery, high-performance computing, media, AI/ML, e-commerce, finance, and healthcare and more.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Optimized Data Experience",
            description:
              "Object storage solutions that optimize your data experience, delivering high performance and scalability for your business needs.",
          },
          {
            id: 2,
            img: automatic,
            title: "Automatic Backup",
            description:
              "Protect your valuable data from loss and leverage object storage backup solutions integrated with popular platforms like cPanel, WordPress, and more",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "High-Performance",
            description:
              "With state-of-the-art security measures, you get reliable and secure object storage solutions that offer high performance and scalability for your business.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Data Durability",
            description:
              "Ensure data durability in the event of hardware failures, power outages, or other problems, guaranteeing data integrity and availability.",
          },
        ],
      },
      services: {
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Reliability",
            description:
              "Highly scalable and durable object storage for unstructured data.",
          },
          {
            id: 2,
            img: relibility,
            title: "Customizable Data Management",
            description:
              "High-performance block storage for databases and applications.",
          },
        ],
      },
    },
    {
      id: 9,
      bannerImage: Enterprise,
      cardIcon: CardImage9,
      title: "Enterprise Asset & Workflow Management",
      slug: "enterprise-asset-workflow-management",
      description: "Simplify business processes and manage assets easily.",
      overview: [
        {
          id: 1,
          img: scalability,
          title: "Limitless Scalability",
          description:
            "Store data with ease and affordability, using highly scalable Object Storage solutions and experience limitless scalability with a flexible pricing model.",
        },
        {
          id: 2,
          img: database,
          title: "Ideal for databases",
          description:
            "Ideal for databases, virtual machines, disaster recovery, high-performance computing, media, AI/ML, e-commerce, finance, and healthcare and more.",
        },
      ],
      ProductDetails: {
        subTitle:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        detailsOptions: [
          {
            id: 1,
            img: optimize,
            title: "Optimized Data Experience",
            description:
              "Object storage solutions that optimize your data experience, delivering high performance and scalability for your business needs.",
          },
          {
            id: 2,
            img: automatic,
            title: "Automatic Backup",
            description:
              "Protect your valuable data from loss and leverage object storage solutions integrated with popular platforms like cPanel, WordPress, and more.",
          },
          {
            id: 3,
            img: HighPerformance,
            title: "High-Performance",
            description:
              "With state-of-the-art security measures, you get reliable and secure object storage solutions that offer high performance and scalability for your business.",
          },
          {
            id: 4,
            img: DataDurability,
            title: "Data Durability",
            description:
              "Ensure data durability in the event of hardware failures, power outages, or other problems, guaranteeing data integrity and availability.",
          },
        ],
      },
      services: {
        bgImage: serviceBg,
        serviceList: [
          {
            id: 1,
            img: relibility,
            title: "Reliability",
            description:
              "Highly scalable and durable object storage for unstructured data.",
          },
          {
            id: 2,
            img: relibility,
            title: "Customizable Data Management",
            description:
              "High-performance block storage for databases and applications.",
          },
        ],
      },
    },
  ];

  return (
    <section className="py-10 lg:py-20 relative w-full  overflow-hidden ">
      <Image
        src={bg}
        alt="Background"
        fill
        className="object-cover object-center -z-10"
      />

      {/*  Overlay */}
      <div className="absolute inset-0  -z-10"></div>

      <div className=" flex flex-col gap-3 mx-auto  py-10 lg:py-20  text-center lg:w-5xl">
        <h2>Easy and Fast Cloud Deployments</h2>
        <p className="">
          Explore our top cloud services for better security and business //
          efficiency.
        </p>
      </div>
      {/* <div className="container justify-center mx-auto grid  gap-3 md:gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 my-8 px-2 lg:px-0">
        {CardDatas.map((cardData, i) => (
          <ServiceCard
            key={i}
            data={cardData}
            imageBgColors={imageBgColors[i % imageBgColors.length]}
          />
        ))}
      </div> */}

      <div className="container px-2 lg:px-0 flex justify-center">
        <div className="grid gap-3 md:gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-items-center">
          {CardDatas.map((cardData, i) => (
            <ServiceCard
              key={i}
              data={cardData}
              imageBgColors={imageBgColors[i % imageBgColors.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardSection;
