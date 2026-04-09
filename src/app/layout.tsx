import { ClerkProvider } from '@clerk/nextjs';
import Sidebar from '@/components/Sidebar';
import { TabProvider } from '@/context/TabContext';
import TabHeader from '@/components/TabHeader';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-[#0a0e1a] text-slate-200 antialiased overflow-hidden">
          <TabProvider>
            <div className="flex h-screen w-full">
              <Sidebar />
              <div className="flex-1 flex flex-col min-w-0">
                <TabHeader />
                <main className="flex-1 overflow-y-auto no-scrollbar">
                  {children}
                </main>
              </div>
            </div>
          </TabProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
