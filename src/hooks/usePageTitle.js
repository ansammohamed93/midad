import { useEffect } from "react";
import { useLang } from "./useLang.jsx";

// عنوان التاب للصفحة الداخلية، وبيرجع لعنوان الموقع لما تقفل.
export function usePageTitle(title) {
  const { setPageTitle } = useLang();
  useEffect(() => {
    setPageTitle(title);
    return () => setPageTitle(null);
  }, [title, setPageTitle]);
}
