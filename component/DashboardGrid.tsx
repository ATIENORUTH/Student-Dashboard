import { createClient } from '@/lib/supabase/server';
import CourseCard from './CourseCard';
import { Course } from '@/lib/supabase/types';

export default async function DashboardGrid() {
  const supabase = await createClient();
  
  // Fetch courses from Supabase
  const { data: courses, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(`Data acquisition failure: ${error.message}`);
  }

  if (!courses || courses.length === 0) {
    return (
      <div className="text-zinc-500 py-12 text-center font-mono border border-white/5 rounded-2xl glass-panel bg-slate-950/20">
        No dynamic course modules detected. Execute `seed.sql` inside your Supabase console to load initial parameters.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      {courses.map((course: Course, index: number) => (
        <CourseCard key={course.id} course={course} index={index} />
      ))}
    </div>
  );
}
