import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ProfileHeader from "@/components/dashboard/ProfileHeader";
import AboutCard from "@/components/dashboard/AboutCard";
import SkillsCard from "@/components/dashboard/SkillsCard";
import PortfolioCard from "@/components/dashboard/PortfolioCard";
import SellerProfile from "@/components/dashboard/SellerProfile";


export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        
        <SellerProfile />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <AboutCard />
            <PortfolioCard />
          </div>

          <div>
            <SkillsCard />
          </div>
        </div>
  
      </div>
    </DashboardLayout>
  );
}