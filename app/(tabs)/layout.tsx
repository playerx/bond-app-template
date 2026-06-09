import TabBar from "@/app/components/tab-bar";

export default function TabsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col flex-1 pb-[calc(4rem+env(safe-area-inset-bottom))]">
      {children}
      <TabBar />
    </div>
  );
}
