import { useEffect, useState } from "react";
import PublicSite from "./PublicSite";
import AdminApp from "./AdminApp";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return hash === "#admin" ? <AdminApp /> : <PublicSite />;
}
