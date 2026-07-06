// src/components/ui/SectionCard.tsx
import { ReactNode } from "react";

interface SectionCardProps {
  title?: string;
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export const SectionCard = ({
  title,
  headerRight,
  children,
  className = "",
  bodyClassName = "",
}: SectionCardProps) => {
  return (
    <div className={`bg-white rounded-lg border border-gray-200 ${className}`}>
      {/* Header (Optional) */}
      {title && (
        <div className="flex items-center justify-between px-3 sm:px-5 py-3 sm:py-4 border-b border-gray-200">
          <h3 className="text-base font-bold text-gray-800">{title}</h3>

          {/* Right Slot */}
          {headerRight && <>{headerRight}</>}
        </div>
      )}

      {/* Body */}
      <div className={`p-3 sm:p-4 ${bodyClassName}`}>{children}</div>
    </div>
  );
};
