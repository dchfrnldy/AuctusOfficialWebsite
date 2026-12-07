import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Archive from "./pages/Archive";
import Journal from "./pages/Journal";
import ArchiveDetail from "./pages/ArchiveDetail";
import JournalDetail from "./pages/JournalDetail";
import Engines from "./pages/Engines";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "engines", Component: Engines },
      { path: "archive", Component: Archive },
      { path: "archive/:slug", Component: ArchiveDetail },
      { path: "journal", Component: Journal },
      { path: "journal/:slug", Component: JournalDetail },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "*", Component: Home },
    ],
  },
]);
