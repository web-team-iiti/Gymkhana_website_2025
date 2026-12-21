// Re-mounts on every dashboard navigation, so each page fades up into place.
export default function DashboardTemplate({ children }) {
  return <div className="dash-page">{children}</div>;
}
