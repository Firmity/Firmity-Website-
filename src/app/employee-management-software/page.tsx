// Footer page. The Marketing Studio can replace this URL's content: when a PUBLISHED studio page exists for
// "employee-management-software" it renders, otherwise the original hand-coded page (legacy-page.tsx) does.
import { renderFooterPage } from "@/src/lib/footer-page-route"
import Legacy from "./legacy-page"

export default async function EmployeeManagementSoftwareRoute() {
  return renderFooterPage("employee-management-software", <Legacy />)
}
