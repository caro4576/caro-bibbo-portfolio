import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import "./BackHome.css";

function BackHome() {
  return (
    <Link to="/" className="back-home">
      <ArrowLeft size={22} />
      Volver al inicio
    </Link>
  );
}

export default BackHome;
