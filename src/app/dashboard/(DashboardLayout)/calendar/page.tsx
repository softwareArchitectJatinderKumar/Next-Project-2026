
import PageContainer from "@/app/components/container/PageContainer"
import BigCalendar from "@/app/components/views/Calendar/page"
const Calendar = async() => {
  return (
    <PageContainer title="Digital Library" description="Seating Plan" >
      <BigCalendar />
    </PageContainer>
  )
}
export default Calendar
