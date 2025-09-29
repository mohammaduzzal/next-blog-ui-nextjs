import BlogCard from "@/components/modules/Blogs/BlogCard";
import Hero from "@/components/modules/Home/Hero";

export default async function HomePage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post`,{
    next:{
      tags : ["BLOGS"]
    }
  })
  const posts = await res.json()
  return (
    <div>
      <Hero />
      <h2 className="text-center my-5 text-4xl">Featured Posts</h2>
      <div className="grid grid-cols-3 gap-5 max-w-6xl mx-auto">
        {
          posts.slice(0,3).map((post : any) => <BlogCard key={post.id} post={post}/>)
        }
      </div>
    </div>
  );
}
