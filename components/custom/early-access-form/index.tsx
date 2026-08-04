"use client";

import { CtaButton } from "../reusable-cta";
import { useState } from "react";
import { FormField, FormInput, FormSelect } from "@/components/custom/form-field";

const PROVINCES = ["Ontario", "British Columbia", "Alberta", "Quebec", "Nova Scotia"];
const SERVICES = ["Massage Therapy", "Beauty Services", "Hair Styling", "Skincare", "Nails"];

export function EarlyAccessForm() {
  const [agreed, setAgreed] = useState(false);

  return (
    <div
      className="w-full max-w-[530px] bg-white rounded-[26px] border border-[#1C3B3A1A] px-8 py-9 sm:px-11 sm:py-10"
      style={{ boxShadow: "0px 24px 56px 0px #1C3B3A1A" }}
    >
      <form className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField label="Province">
            <FormSelect defaultValue="">
              <option value="" disabled>
                Select province
              </option>
              {PROVINCES.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </FormSelect>
          </FormField>

          <FormField label="City">
            <FormInput type="text" placeholder="e.g. Toronto" />
          </FormField>
        </div>

        <FormField label="Service interest">
          <FormSelect defaultValue="">
            <option value="" disabled>
              Choose a service
            </option>
            {SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </FormSelect>
        </FormField>

        <FormField label="Email">
          <FormInput type="email" placeholder="you@email.com" />
        </FormField>

        <label className="flex items-center justify-center gap-3 mt-1 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-4 h-4 shrink-0 rounded-md border border-[#1C3B3A33] accent-[#2F7D7A] mt-0.5"
          />
          <span className="font-outfit text-xs leading-[19.2px] text-[#1C3B3A]">
            I agree to receive updates about launch, availability, and early access.
          </span>
        </label>

        <CtaButton
          type="submit"
          disabled={!agreed}
          className="w-full h-[49px] mt-2 bg-[#2F7D7A] hover:bg-[#276863] disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ boxShadow: "0px 8px 24px 0px #2F7D7A47" }}
        >
          Join early access
        </CtaButton>

        <p className="text-center font-outfit text-xs leading-[19.2px] text-[#1C3B3A80] mt-1">
          Free to join. No spam — just a launch notification for your city.
        </p>
      </form>
    </div>
  );
}
