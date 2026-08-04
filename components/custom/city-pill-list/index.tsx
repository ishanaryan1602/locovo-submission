import { CITY_OPTIONS } from "@/components/constants";
import { CityPill } from "@/components/custom/city-pill";

export function CityPillList() {
  return (
    <div className="flex flex-wrap gap-2 mt-6 max-w-137.5">
      {CITY_OPTIONS.map((city) => (
        <CityPill key={city.label} label={city.label} active={city.active} />
      ))}
    </div>
  );
}
