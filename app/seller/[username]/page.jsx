import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import SellerGigs from "@/components/sellerProfile/SellerGigs";
export default function SellerProfilePage() {
  return (
    <>
      <Navbar />

      <section className="bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left */}

            <div className="lg:col-span-2 space-y-8">
              <SellerGigs />
            </div>

            {/* Right */}

            <div></div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
