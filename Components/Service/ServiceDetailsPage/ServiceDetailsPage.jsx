import Hero from "@/Components/Ui/Hero/Hero";


const ServiceDetailsPage = ({serviceDetails}) => {
    console.log(ServiceDetailsPage)
    return (
        <div>
        <Hero
        BannerImage={serviceDetails?.bannerImage}
        title={serviceDetails?.title}
        paragraph2={serviceDetails?.description}
        button1Text={`Get For Free`}
        // buttonRedirectLink={buttonRedirectLink}
      ></Hero>
            
        </div>
    );
};

export default ServiceDetailsPage;