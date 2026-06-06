import Sidebar from "@/components/Sidebar";
import HeroCard from "@/components/HeroCard";
import ActivityCard from "@/components/ActivityCard";
import CourseCard from "@/components/CourseCard";
import { supabase } from "@/lib/supabase/client";

async function getCourses() {
  const { data, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}

export default async function Home() {
  const courses = await getCourses();

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <HeroCard />
          </div>

          <ActivityCard />

          {courses.map((course: any) => (
            <CourseCard
              key={course.id}
              title={course.title}
              progress={course.progress}
              icon_name={course.icon_name}
            />
          ))}
        </section>
      </main>
    </div>
  );
}