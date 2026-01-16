import { useSettings } from "./contexts/SettingsProvider";
import Header from "./components/Header";
import SettingsPanel from "./components/SettingsPanel";
import PreviewCard from "./components/PreviewCard";
import "./App.css";

export default function App() {
  const { theme } = useSettings();

  return (
    <div className={`app ${theme}`}>
      <Header />
      <div className="content">
        <SettingsPanel />
        <PreviewCard />
      </div>
    </div>
  );
}