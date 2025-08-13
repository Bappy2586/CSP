import CloudCost from "@/Components/Products/CloudCost/CloudCost";
import FaqProducts from "@/Components/Products/FaqProducts/FaqProducts";
import ProductBanner from "@/Components/Products/ProductBanner/ProductBanner";
import ReliableSection from "@/Components/Products/ReliableSection/ReliableSection";
import HappyCustomer from "@/Components/Ui/HappyCustomer/HappyCustomer";
import GetAQuotemodal from "@/Components/Ui/GetAQuoteModal/GetAQuoteModal";

const Products = () => {
  return (
    <div>
      <ProductBanner />
      <ReliableSection />
      <CloudCost />
      <FaqProducts />
      <HappyCustomer />
      <GetAQuotemodal />
    </div>
  );
};

export default Products;
