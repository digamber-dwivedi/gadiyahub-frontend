export type SelectProps = {
  label: string;
  options: string[];
  loading: boolean;
};

export type TabButtonProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

export type FormFieldsProps = {
  activeTab: string;
};
