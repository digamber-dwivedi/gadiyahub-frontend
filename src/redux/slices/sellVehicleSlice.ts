import { createSlice, PayloadAction } from "@reduxjs/toolkit";

/* ================= RC FULL TYPE ================= */
export type RcVehicleData = {
  client_id: string | null;
  rc_number: string | null;
  fit_up_to: string | null;
  registration_date: string | null;
  owner_name: string | null;
  father_name: string | null;
  present_address: string | null;
  permanent_address: string | null;
  mobile_number: string | null;
  vehicle_category: string | null;
  vehicle_chasi_number: string | null;
  vehicle_engine_number: string | null;
  maker_description: string | null;
  maker_model: string | null;
  body_type: string | null;
  fuel_type: string | null;
  color: string | null;
  norms_type: string | null;
  financer: string | null;
  insurance_company: string | null;
  insurance_policy_number: string | null;
  insurance_upto: string | null;
  manufacturing_date: string | null;
  manufacturing_date_formatted: string | null;
  registered_at: string | null;
  latest_by: string | null;
  less_info: boolean | null;
  tax_upto: string | null;
  tax_paid_upto: string | null;
  cubic_capacity: string | null;
  vehicle_gross_weight: string | null;
  no_cylinders: string | null;
  seat_capacity: string | null;
  sleeper_capacity: string | null;
  standing_capacity: string | null;
  wheelbase: string | null;
  unladen_weight: string | null;
  vehicle_category_description: string | null;
  pucc_number: string | null;
  pucc_upto: string | null;
  permit_number: string | null;
  permit_type: string | null;
  national_permit_number: string | null;
  national_permit_upto: string | null;
  national_permit_issued_by: string | null;
  non_use_status: string | null;
  blacklist_status: string | null;
  noc_details: string | null;
  owner_number: string | null;
  rc_status: string | null;
  challan_details: any | null;
  variant: string | null;
  rto_code: string | null;
  permit_issue_date: string | null;
  permit_valid_from: string | null;
  permit_valid_upto: string | null;
  non_use_from: string | null;
  non_use_to: string | null;
  masked_name: boolean | null;
  financed: boolean | null;
};

/* ================= FORM ONLY FIELDS ================= */
export type FormOnlyFields = {
  homeStateId: number;
  districtId: number;
  city: {
    id: number;
    name: string;
  };
  category: {
    id: string;
    name: string;
  };
  description: string;
  videoUrl: string;

  brand: {
    id: string;
    name: string;
  };
  model: {
    id: string;
    name: string;
  };
  year: number;

  fuel: string;
  owner: string;

  kmDriven: number;
  currentPrice: number;
  latitude: number;
  longitude: number;

  images: {
    previewUrl: string;
    sortOrder: number;
  }[];
};

/* ================= STATE ================= */
export type SellVehicleState = {
  step: number;
  rcStatus: "idle" | "loading" | "success" | "failed";
  rcRaw: RcVehicleData;
  formFields: Partial<FormOnlyFields>;
  isSubmitSuccess: boolean;
};

/* ================= EMPTY RC TEMPLATE ================= */
const emptyRcRaw: RcVehicleData = {
  client_id: null,
  rc_number: null,
  fit_up_to: null,
  registration_date: null,
  owner_name: null,
  father_name: null,
  present_address: null,
  permanent_address: null,
  mobile_number: null,
  vehicle_category: null,
  vehicle_chasi_number: null,
  vehicle_engine_number: null,
  maker_description: null,
  maker_model: null,
  body_type: null,
  fuel_type: null,
  color: null,
  norms_type: null,
  financer: null,
  insurance_company: null,
  insurance_policy_number: null,
  insurance_upto: null,
  manufacturing_date: null,
  manufacturing_date_formatted: null,
  registered_at: null,
  latest_by: null,
  less_info: null,
  tax_upto: null,
  tax_paid_upto: null,
  cubic_capacity: null,
  vehicle_gross_weight: null,
  no_cylinders: null,
  seat_capacity: null,
  sleeper_capacity: null,
  standing_capacity: null,
  wheelbase: null,
  unladen_weight: null,
  vehicle_category_description: null,
  pucc_number: null,
  pucc_upto: null,
  permit_number: null,
  permit_type: null,
  national_permit_number: null,
  national_permit_upto: null,
  national_permit_issued_by: null,
  non_use_status: null,
  blacklist_status: null,
  noc_details: null,
  owner_number: null,
  rc_status: null,
  challan_details: null,
  variant: null,
  rto_code: null,
  permit_issue_date: null,
  permit_valid_from: null,
  permit_valid_upto: null,
  non_use_from: null,
  non_use_to: null,
  masked_name: null,
  financed: null,
};

/* ================= EMPTY FORM TEMPLATE ================= */
const emptyFormFields: Partial<FormOnlyFields> = {
  homeStateId: 0,
  districtId: 0,
  city: undefined,
  category: undefined,
  description: "",
  videoUrl: "",
  brand: undefined,
  model: undefined,
  year: undefined,
  fuel: "",
  owner: "",
  kmDriven: 0,
  currentPrice: 0,
  latitude: 0,
  longitude: 0,
  images: [],
};

/* ================= INITIAL ================= */
const initialState: SellVehicleState = {
  step:1,
  rcStatus: "idle",
  rcRaw: emptyRcRaw,
  formFields: { owner: "1" },
  isSubmitSuccess: false,
};

/* ================= SLICE ================= */
const sellVehicleSlice = createSlice({
  name: "sellVehicle",
  initialState,
  reducers: {
    /* STEP */
    setStep: (s, a: PayloadAction<number>) => {
      if (s.isSubmitSuccess) return;
      s.step = a.payload;
    },

    nextStep: (s) => {
      if (s.isSubmitSuccess) return;
      s.step += 1;
    },

    prevStep: (s) => {
      if (s.isSubmitSuccess) return;
      if (s.step > 1) s.step -= 1;
    },

    /* FORM UPDATE */
    updateFormFields: (s, a: PayloadAction<Partial<FormOnlyFields>>) => {
      if (s.isSubmitSuccess) return;

      if ("category" in a.payload) {
        s.formFields = {
          ...emptyFormFields,
          category: a.payload.category!,
          owner: "1",
        };
        s.rcRaw = emptyRcRaw;
        s.rcStatus = "idle";
        s.step = 1;
        return;
      }

      s.formFields = { ...s.formFields, ...a.payload };
    },

    /* RC FLOW */
    setRcLoading: (s) => {
      if (s.isSubmitSuccess) return;
      s.rcStatus = "loading";
    },

    setRcSuccess: (s, a: PayloadAction<{ raw: RcVehicleData }>) => {
      if (s.isSubmitSuccess) return;
      s.rcStatus = "success";
      s.rcRaw = a.payload.raw;
      s.formFields = {
        category: s.formFields.category!,
        owner: "1",
      };
    },

    // 🔵 RC CHANGE → RESET ALL EXCEPT CATEGORY
    setRcFailed: (s, a: PayloadAction<{ rc_number: string }>) => {
      if (s.isSubmitSuccess) return;

      s.rcStatus = "failed";
      s.rcRaw = {
        ...emptyRcRaw,
        rc_number: a.payload.rc_number || null,
      };

      s.formFields = {
        category: s.formFields.category!,
        owner: "1",
      };
    },

    /* SUBMIT SUCCESS */
    setFormSubmitSuccess: (s) => {
      s.isSubmitSuccess = true;
    },

    resetSellVehicle: () => initialState,
  },
});

/* ================= EXPORT ================= */
export const {
  setStep,
  nextStep,
  prevStep,
  updateFormFields,
  setRcLoading,
  setRcSuccess,
  setRcFailed,
  setFormSubmitSuccess,
  resetSellVehicle,
} = sellVehicleSlice.actions;

export default sellVehicleSlice.reducer;
