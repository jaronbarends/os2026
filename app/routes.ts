import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  // the basename will be prefixed automatically
  index("routes/home.tsx"),
  route("sport/:id", "routes/sport-detail.tsx"),
] satisfies RouteConfig;
