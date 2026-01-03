"use client"
import SessionCourses from "@/app/components/views/AcademicViews/curriculum/SessionCourses";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import { IconBook } from "@tabler/icons-react";
import { useSearchParams } from 'next/navigation';
const Curriculum=async()=>{
    const searchParams = useSearchParams();
    const course = searchParams.get('course');
return(<div>
    <PageTitleAndNavigationTopBar icon={<IconBook width={27} height={27} />} title="Curriculum" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
    <SessionCourses course={course?course:undefined}/></div>
)
}
export default Curriculum;