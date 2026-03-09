import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#07080d]">
      <Sidebar />
      <main className="md:ml-[260px] p-4 md:p-6 lg:p-8 pt-16 md:pt-6 lg:pt-8">
        {children}
      </main>
    </div>
  );
}
