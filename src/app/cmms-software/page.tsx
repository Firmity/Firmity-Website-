// Footer page. The Marketing Studio can replace this URL's content: when a PUBLISHED studio page exists for
// "cmms-software" it renders, otherwise the original hand-coded page (legacy-page.tsx) does.
import { renderFooterPage } from "@/src/lib/footer-page-route"
import Legacy from "./legacy-page"

export default async function CmmsSoftwareRoute() {
  return renderFooterPage("cmms-software", <Legacy />)
}
