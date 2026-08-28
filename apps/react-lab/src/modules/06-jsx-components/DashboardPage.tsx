import { Footer } from "./Footer";
import { Header } from "./Header";
import { RecentActivity } from "./RecentActivity";
import { SideBar } from "./Sidebar";
import { SummaryCard } from "./SummaryCards";

export const DashboardPage = () => {
  return (
    <div className="dashboard-layout">
      <Header />

      <main className="dashboard-main">
        <SideBar />
        <div className="dashboard-content">
          <SummaryCard />
          <RecentActivity />
        </div>
      </main>

      <Footer />
    </div>
  );
};
