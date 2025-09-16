import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import ImageGenerationForm from '@/components/image-generation-form';
import ToolCards from '@/components/tool-cards';
import FluxModelInfo from '@/components/flux-model-info';
import Gallery from '@/components/gallery';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background font-body">
        <AppSidebar />
        <SidebarInset className="flex flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 md:p-8">
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
              <div className="xl:col-span-3 space-y-8">
                <ImageGenerationForm />
                <Gallery />
              </div>
              <div className="xl:col-span-2 space-y-8">
                <FluxModelInfo />
                <ToolCards />
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
