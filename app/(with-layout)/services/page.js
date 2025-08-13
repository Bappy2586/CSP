import CardSection from "@/Components/Service/CardSection/CardSection";
import CloudManageMent from "@/Components/Service/CloudManagement/CloudManageMent";
import FaqService from "@/Components/Service/FaqService/FaqService";
import ServiceBanner from "@/Components/Service/ServiceBanner/ServiceBanner";
import HappyCustomer from "@/Components/Ui/HappyCustomer/HappyCustomer";
import GetAQuoteModal from "@/Components/Ui/GetAQuoteModal/GetAQuoteModal";
// service main page
const Services = () => {
  return (
    <div>
      <ServiceBanner></ServiceBanner>
      <CardSection></CardSection>
      <CloudManageMent></CloudManageMent>
      <FaqService />
      <HappyCustomer></HappyCustomer>
      <GetAQuoteModal />
    </div>
  );
};

export default Services;
