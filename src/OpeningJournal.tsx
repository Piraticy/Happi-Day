import { Brand } from './Icons'
import JournalCover from './JournalCover'
export default function OpeningJournal() {
  return <div className="opening-page"><header><Brand /></header><main className="opening-content"><JournalCover /><h1>A little space.<br /><em>Just for you.</em></h1><p role="status"><span className="opening-pulse" aria-hidden="true" />Opening your journal…</p></main><footer>Your feelings. Your own pace.</footer></div>
}
