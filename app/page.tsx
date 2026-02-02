import { BlogGrid } from "@/components/main/BlogGrid";

export default function Home() {
  return (
   <div className="flex min-h-screen w-full max-w-6xl flex-col mx-auto">
      <div className="w-full h-[500px] flex flex-col items-center justify-center p-4">
          <h1 className="text-5xl">Flearnaxy Blog</h1>
         
          <p className="w-full text-(--text-secondary) md:w-1/2 text-center mx-auto mt-3">Welcome to the Fleanaxy Blog. Get the latest news and updates 
            from the world of technology and fleanaxy as a whole.</p>
      </div>
      <BlogGrid />
   </div>
  );
}
