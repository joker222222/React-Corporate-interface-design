import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Profile } from "./pages/Profile";
import { Chat } from "./pages/Chat";
import { Documents } from "./pages/Documents";
import { Company } from "./pages/Company";
import { Login } from "./pages/Login";
import { Team } from "./pages/Team";
import { Salary } from "./pages/Salary";
import { Vacation } from "./pages/Vacation";
import { PlaceholderPage } from "./pages/PlaceholderPage";
import { News } from "./pages/News";
import { Article } from "./pages/Article";
import { Calendar } from "./pages/Calendar";
import { NewEmployees } from "./pages/NewEmployees";
import { EmployeeProfile } from "./pages/EmployeeProfile";

export const router = createBrowserRouter([
  { path: "/login", Component: Login },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      
      { path: "news", Component: News },
      { path: "news/:id", Component: Article },
      { path: "calendar", Component: Calendar },
      { path: "new-employees", Component: NewEmployees },

      { path: "profile", Component: Profile },
      { path: "profile/:id", Component: EmployeeProfile },

      { path: "documents", Component: Documents },
      { path: "chat", Component: Chat },
      { path: "company", Component: Company },
      { path: "team", Component: Team },
      { path: "salary", Component: Salary },
      { path: "vacation", Component: Vacation },
      


      { path: "*", element: <PlaceholderPage title="Страница не найдена" /> },
    ],
  },
]);
