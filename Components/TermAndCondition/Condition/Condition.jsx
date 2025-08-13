const Condition = () => {
  const termsData = [
    {
      id: "introduction",
      title: "Introduction",
      content:
        "These Terms & Conditions ('Terms') govern your use of our website and services. By accessing or using our website and services, you agree to comply with and be bound by these Terms.",
    },
    {
      id: "servicesProvided",
      title: "Services Provided",
      content:
        "We offer custom mobile and web application development services, including app design, development, maintenance, and support. Details of specific services can be found on our Services Page.",
    },
    {
      id: "userResponsibilities",
      title: "User Responsibilities",
      content: [
        "You agree not to:",
        "Use our website or services for any illegal or unauthorized purposes.",
        "Upload or transmit viruses, malware, or any other harmful code.",
        "Interfere with or disrupt the functionality of the website.",
      ],
    },
    {
      id: "intellectualProperty",
      title: "Intellectual Property",
      content:
        "All content, designs, logos, and trademarks on the website are owned by [Company Name] and are protected by copyright, trademark, and other intellectual property laws. You are not permitted to copy, modify, or distribute any content without permission.",
    },
    {
      id: "limitationOfLiability",
      title: "Limitation of Liability",
      content:
        "We are not liable for any direct, indirect, incidental, or consequential damages arising from the use of our services. We make no warranties or representations regarding the accuracy or completeness of information provided on our website.",
    },
    {
      id: "governingLaw",
      title: "Governing Law",
      content:
        "These Terms are governed by and construed in accordance with the laws of Bangladesh. Any disputes will be resolved in the courts of law.",
    },
  ];
  return (
    <div className="container py-16">
      {termsData.map((section, i) => (
        <div key={i} className="mb-6">
          {/* Section Title */}
          <h6 className="text-2xl font-semibold text-blue-900 mb-3">
            {section.title}
          </h6>

          {/* Section Content */}
          <div className="text-gray-800">
            {Array.isArray(section?.content) ? (
              <ul className="list-disc pl-5">
                {section.content.map((item, index) => (
                  <li key={index} className="mb-1">
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p>{section?.content}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Condition;
