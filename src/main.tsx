import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import ScrollToTop from "@/components/ScrollToTop";
import MultiStepBookingForm from "./pages/MultiStepBookingForm.tsx";

createRoot(document.getElementById("root")!).render(<ScrollToTop />);
createRoot(document.getElementById("root")!).render(<App />);
