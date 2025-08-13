"use client";

import ReliableSectionCard from "@/Components/Ui/ReliableSectionCard/ReliableSectionCard";
import ai from "../../../assets/images/Products/Reliable/ai.png";
import cloud from "../../../assets/images/Products/Reliable/cloud.png";
import compute from "../../../assets/images/Products/Reliable/compute.png";
import database from "../../../assets/images/Products/Reliable/database.png";
import developer from "../../../assets/images/Products/Reliable/developer.png";
import networking from "../../../assets/images/Products/Reliable/networking.png";
import security from "../../../assets/images/Products/Reliable/security.png";
import storage from "../../../assets/images/Products/Reliable/storage.png";

const ReliableSection = () => {
  const cloudProductData = [
    {
      id: 1,
      title: "Compute",
      img: compute,
      points: [
        "Virtual Servers: Scalable cloud VMs for different workloads.",
        "Serverless Functions: Run code without managing infrastructure.",
        "Managed Kubernetes: Simplify container orchestration and scaling.",
      ],
      description:
        "Fast, reliable cloud computing for any task. Easily run and manage your applications with high performance.",
    },
    {
      id: 2,
      title: "Storage ",
      img: storage,
      points: [
        "Object Storage: Scalable, secure data storage for all file types.",
        "Block Storage: High-performance, low-latency storage for critical applications.",
        "Backup & Recovery: Automated cloud backup and disaster recovery solutions.",
      ],
      description:
        "Secure, scalable cloud storage for all your data needs. Easily store, access, and manage your files in the cloud.",
    },
    {
      id: 3,
      title: "AI & Machine Learning",
      img: ai,
      points: [
        "AI Model Training: Tools to build and deploy machine learning models.",
        "Predictive Analytics: Data insights to drive informed decisions.",
      ],
      description:
        "Powerful AI tools to build and deploy machine learning models. Extract valuable insights from your data.",
    },
    {
      id: 4,
      title: "Database",
      img: database,
      points: [
        "Relational Databases: Managed databases for SQL workloads.",
        "NoSQL Databases: Scalable solutions for unstructured data.",
        "Data Lakes & Analytics: Store and analyze large volumes of data.",
      ],
      description:
        "Managed, scalable databases for all your structured and unstructured data. Ensure high availability and performance.",
    },
    {
      id: 5,
      title: "Networking",
      img: networking,
      points: [
        "Virtual Private Cloud (VPC): Secure and isolated cloud networks.",
        "Content Delivery Network (CDN): Fast, global content delivery with low latency.",
      ],
      description:
        "Secure, high-performance cloud networking to connect your applications and data. Enable global reach with minimal latency.",
    },
    {
      id: 6,
      title: "Security & Identity",
      img: security,
      points: [
        "IAM (Identity Access Management): Manage and secure user access.",
        "DDoS Protection: Safeguard your infrastructure from attacks.",
        "Encryption: Protect data with end-to-end encryption.",
      ],
      description:
        "Robust security solutions to protect your data and manage access across your cloud infrastructure.",
    },
    {
      id: 7,
      title: "Cloud Migration",
      img: cloud,
      points: [
        "Migration Toolkit: Tools to move apps and data to the cloud with minimal downtime.",
        "Hybrid Cloud: Combine on-premises and cloud infrastructure seamlessly.",
      ],
      description:
        "Seamlessly move your workloads to the cloud with minimal disruption. Hybrid solutions for flexible infrastructure.",
    },
    {
      id: 8,
      title: "Developer Tools",
      img: developer,
      points: [
        "DevOps Automation: CI/CD pipelines for efficient development.",
        "API Management: Securely manage and scale your APIs",
      ],
      description:
        "Accelerate development and deployment with powerful tools for automation, API management, and more.",
    },
    {
      id: 9,
      title: "Developer Tools",
      img: developer,
      points: [
        "DevOps Automation: CI/CD pipelines for efficient development.",
        "API Management: Securely manage and scale your APIs",
      ],
      description:
        "Accelerate development and deployment with powerful tools for automation, API management, and more.",
    },
  ];
  return (
    <section className=" py-10 lg:py-20 bg-white ">
      <div className=" flex flex-col gap-3 mx-auto  py-10 lg:py-12  text-center lg:w-5xl">
        <h2>Reliable and Fast Cloud Dedicated Server</h2>
        <p>
          Experience the advantages of Utho's cloud dedicated servers—ideal for
          businesses that require the best performance and secure data storage.
        </p>
      </div>
      <div className="container grid justify-center gap-4 md:gap-10 sm:grid-cols-1 md:grid-cols-2 my-10 px-2 lg:px-0">
        {cloudProductData.map((data, index) => (
          <div key={index}>
            <ReliableSectionCard data={data} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReliableSection;
