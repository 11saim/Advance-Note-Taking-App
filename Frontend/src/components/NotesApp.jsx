import SideBar from "./SideBar";
import NotesFolder from "./NotesFolder";
import NoteViewer from "./NoteViewer";
import { useEffect, useState } from "react";
import FolderProvider from "../context/FolderContext";
import NoteProvider from "../context/NoteContext";

export default function NotesApp() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 640);
  const [activePanel, setActivePanel] = useState(null);
  const commonProps = {
    isDesktop,
    activePanel,
    setActivePanel,
  };

  useEffect(() => {
    function handleResize() {
      setIsDesktop(window.innerWidth >= 640);
      if (window.innerHeight >= 640) {
        setActivePanel(null);
      }
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <FolderProvider>
      <NoteProvider>
        <div className="flex flex-col sm:flex-row w-full max-h-screen xl:max-h-full relative">
          <div className="flex flex-col w-full sm:w-[40%] xl:flex-row h-auto relative">
            <SideBar {...commonProps} />
            <NotesFolder {...commonProps} />
          </div>
          <NoteViewer />
        </div>
      </NoteProvider>
    </FolderProvider>
  );
}
