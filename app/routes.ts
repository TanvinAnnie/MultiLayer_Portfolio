import {
  type RouteConfig,
  route,
  index,
  layout,
  prefix,
} from "@react-router/dev/routes";

export default [
  
  layout("./layouts/MainLayout.tsx", [
    index("./routes/home.tsx"),
    route("about", "./routes/about.tsx"),
    route("contact", "./routes/contact.tsx"),
    route("projects", "./routes/projects.tsx"),
   
  ]),


] satisfies RouteConfig;
