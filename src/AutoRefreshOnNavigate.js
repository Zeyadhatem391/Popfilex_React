import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function AutoRefreshOnNavigate() {
  const location = useLocation();

  useEffect(() => {
    window.location.reload();
  }, [location.pathname]);

  return null;
}

export default AutoRefreshOnNavigate;
