import { createBrowserRouter } from "react-router-dom";

import { AppShell } from "./AppShell";
import { LoginPage } from "../features/auth/LoginPage";
import { MapPage } from "../features/map/MapPage";
import { SourcesPage } from "../features/settings/SourcesPage";
import { DelightPage } from "../features/stats/DelightPage";
import { StatsPage } from "../features/stats/StatsPage";
import { TimelinePage } from "../features/timeline/TimelinePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <MapPage />,
      },
      {
        path: "timeline",
        element: <TimelinePage />,
      },
      {
        path: "stats",
        element: <StatsPage />,
      },
      {
        path: "sources",
        element: <SourcesPage />,
      },
      {
        path: "future",
        element: <DelightPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
    ],
  },
]);
