import StatCards from '../components/dashboard/StatCards';
import PropertyShowcase from '../components/dashboard/PropertyShowcase';
import RentOverview from '../components/dashboard/RentOverview';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <StatCards />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <PropertyShowcase />
        </div>
        <div>
          <RentOverview />
        </div>
      </div>
    </div>
  );
}