import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainMenu from "./components/MainMenu";
import LevelSelect from "./components/LevelSelect";
import GameScene from "./components/GameScene";
import LevelEditor from "./components/LevelEditor";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainMenu />} />
        <Route path="/levels" element={<LevelSelect />} />
        <Route path="/play/:chapterId/:levelId" element={<GameScene />} />
        <Route path="/editor" element={<LevelEditor />} />
        <Route path="*" element={<MainMenu />} />
      </Routes>
    </Router>
  );
}
