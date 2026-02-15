import Header from "@/components/Header";
import PhaseCard from "@/components/PhaseCard";
import QuickLog from "@/components/QuickLog";
import SmartAlerts from "@/components/SmartAlerts";
import FeatureGrid from "@/components/FeatureGrid";
import AICompanion from "@/components/AICompanion";
import MedicalDisclaimer from "@/components/MedicalDisclaimer";
import BottomNav from "@/components/BottomNav";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto pb-24">
        <Header />

        <main className="px-4 space-y-5">
          <PhaseCard />
          <QuickLog />
          <SmartAlerts />
          <FeatureGrid />
          <MedicalDisclaimer />
        </main>
      </div>

      <AICompanion />
      <BottomNav />
    </div>
  );
};

export default Index;
