import { eventConfig } from "@/data/eventConfig";

export function getRegistration() {
  return {
    label: "Register now",
    href: eventConfig.event.registrationUrl,
  };
}
