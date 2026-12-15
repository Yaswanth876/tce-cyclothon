import { eventConfig } from "@/data/eventConfig";

export function getRegistration() {
  return eventConfig.isOfficialDetailsConfirmed
    ? { label: "Register now", href: eventConfig.event.registrationUrl }
    : { label: "Get event updates", href: "#contact-maps" };
}
