"use server"
import CourseOutcomeFeedback from '@/app/components/views/AcademicViews/courseOutcomeFeedback/CourseOutcomeFeedback';
import PageTitleAndNavigationTopBar from '@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar';
import { IconMessageReply } from '@tabler/icons-react';
const CourseOutcomeFeedbackPage = async() => {
    return (
        <div>        
        <PageTitleAndNavigationTopBar title="Course Outcome FeedBack" icon={<IconMessageReply width={27} height={27} />} navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
        <br/>
        <CourseOutcomeFeedback/>
        </div>
    )
}
export default CourseOutcomeFeedbackPage;