import { RouteMap, type RouteMapProps } from "./RouteMap";

export type RouteMap21KmProps = Omit<RouteMapProps, "category">;

/**
 * 21 KM Men's route map wrapper around the shared RouteMap component.
 */
export function RouteMap21Km(props: RouteMap21KmProps) {
  return <RouteMap category="21 KM" {...props} />;
}

export default RouteMap21Km;
