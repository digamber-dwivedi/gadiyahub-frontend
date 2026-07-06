"use client";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import Logo from "./components/Logo";
import DesktopNav from "./components/DesktopNav";
import SearchBar from "./components/SearchBar";
import ProfileMenu from "./components/ProfileMenu";
import MobileDrawer from "./components/MobileDrawer";
import MobileSearch from "./components/MobileSearch";
import EarlyAccessModal, {
  EarlyAccessModalHandle,
} from "@/components/comman/EarlyAccessModal";
import LogoutModal from "@/components/comman/LogoutModal";
import { APP_ROUTES } from "@/shared/constants";
import type { SearchType } from "./type";
import showToast from "@/shared/utils/toast";

const NavbarMain: React.FC = () => {
  const { data: session } = useSession();
  const isLoggedIn = !!session;

  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const modalRef = useRef<EarlyAccessModalHandle | null>(null);

  const [showConfirm, setShowConfirm] = useState(false);
  const handleLogout = useCallback(() => setShowConfirm(true), []);

  const confirmLogout = useCallback(async () => {
    try {
      await signOut({ redirect: false });
    } catch (e) {
      console.warn("signOut error", e);
    } finally {
      try {
        localStorage.removeItem("selectedState");
        localStorage.removeItem("selectedDistrict");
        localStorage.removeItem("selectedCity");
      } catch (e) {}
      setShowConfirm(false);
      if (typeof window !== "undefined") {
        window.location.reload();
      } else {
        router.push("/");
      }
    }
  }, [router]);

  const [searchText, setSearchText] = useState<string>(
    () => searchParams?.get("q") ?? ""
  );
  const [searchType, setSearchType] = useState<SearchType>(() => {
    const t = searchParams?.get("type");
    return t === "used" || t === "electric" ? (t as SearchType) : "new";
  });

  useEffect(() => {
    if (pathname === "/") {
      setSearchText("");
      setSearchType("new");
    }
  }, [pathname]);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const search = searchText.trim();
      if (search.length < 3) {
        showToast.error("Minimum 3 characters required");
        return;
      }
      const params = new URLSearchParams();
      params.set("search", search);
      params.set("type", searchType);
      if (searchType === "new") {
        router.push(`${APP_ROUTES.NEW_VEHICLES}?${params.toString()}`);
      } else if (searchType === "used") {
        router.push(`${APP_ROUTES.USED_VEHICLES}?${params.toString()}`);
      } else if (searchType === "electric") {
        router.push(`${APP_ROUTES.ELECTRIC_VEHICLES}?${params.toString()}`);
      }
    },
    [searchText, searchType, router]
  );

  const closeDrawer = useCallback(() => {
    try {
      const drawerToggle = document.getElementById(
        "nav-drawer"
      ) as HTMLInputElement | null;
      if (drawerToggle && drawerToggle.checked) drawerToggle.checked = false;
    } catch (e) {}
  }, []);

  const handleOpenEarlyAccess = useCallback(
    () => modalRef.current?.openModal(),
    []
  );

  return (
    <div className="drawer lg:drawer-open">
      <input id="nav-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content shadow bg-white p-3 sm:px-3 sm:py-4">
        <header className="relative container max-xl:max-w-[1280px] mx-auto">
          <nav className="flex gap-2 justify-between items-center">
            <div className="flex items-center sm:gap-3">
              <label
                htmlFor="nav-drawer"
                className="btn btn-link btn-circle lg:hidden"
                aria-label="Open menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>

              <Logo />
            </div>

            <DesktopNav onOpenEarlyAccess={handleOpenEarlyAccess} />

            <div className="flex items-center gap-2 relative">
              <SearchBar
                value={searchText}
                onChange={setSearchText}
                typeValue={searchType}
                onTypeChange={setSearchType}
                onSearch={handleSearch}
              />
              <ProfileMenu onLogoutConfirm={handleLogout} />
            </div>
          </nav>

          <MobileSearch
            value={searchText}
            onChange={setSearchText}
            typeValue={searchType}
            onTypeChange={setSearchType}
            onSearch={handleSearch}
          />
        </header>
      </div>

      <MobileDrawer closeDrawer={closeDrawer} isLoggedIn={isLoggedIn} />

      <LogoutModal
        show={showConfirm}
        onConfirm={confirmLogout}
        onCancel={() => setShowConfirm(false)}
      />
      <EarlyAccessModal ref={modalRef} />
    </div>
  );
};

export default NavbarMain;

export function CustomCarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="19"
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props} // ✅ props forward karo
    >
      <g clipPath="url(#clip0_26293_315)">
        <path
          d="M23.9263 12.7367L23.4635 12.7335C23.043 12.7307 22.5121 12.4316 22.3044 12.0803L20.065 8.29506C19.7892 7.82888 19.1357 7.46362 18.5773 7.46362H8.69577C8.1412 7.46362 7.47137 7.81393 7.17062 8.26125L4.54073 12.1737C4.303 12.5274 3.74154 12.9064 3.31456 13.0013L1.00945 13.5142C0.452892 13.6381 0 14.1851 0 14.7337V18.5906C0 19.1598 0.482361 19.6228 1.07528 19.6228H2.79291C3.15729 20.8234 4.31303 21.7034 5.67955 21.7034C7.04606 21.7034 8.20191 20.8234 8.56619 19.6228H15.059C15.4233 20.8234 16.5792 21.7034 17.9457 21.7034C19.3122 21.7034 20.4679 20.8234 20.8322 19.6228H23.9248C24.5177 19.6228 25.0001 19.1598 25.0001 18.5906V13.7751C25 13.2066 24.5184 12.7407 23.9263 12.7367ZM5.67955 20.2507C4.85464 20.2507 4.18607 19.6087 4.18607 18.8169C4.18607 18.0249 4.85464 17.3829 5.67955 17.3829C6.50456 17.3829 7.17313 18.0249 7.17313 18.8169C7.17313 19.6086 6.50445 20.2507 5.67955 20.2507ZM12.9235 13.0026H6.66695C6.27403 13.0026 6.12011 12.7392 6.32492 12.4173L8.23044 9.42112C8.43525 9.0992 8.9242 8.83587 9.317 8.83587H12.9235V13.0026ZM17.9456 20.2507C17.1208 20.2507 16.4519 19.6087 16.4519 18.8169C16.4519 18.0249 17.1207 17.3829 17.9456 17.3829C18.7704 17.3829 19.4391 18.0249 19.4391 18.8169C19.4391 19.6086 18.7704 20.2507 17.9456 20.2507ZM20.1236 13.0026H14.6422V8.83587H17.7848C18.1777 8.83587 18.6516 9.10753 18.8379 9.43958L20.4991 12.399C20.6855 12.7309 20.5165 13.0026 20.1236 13.0026Z"
          fill="#20569C"
        />
        <path
          d="M13.8131 4.72158H13.9649C13.9768 4.72158 13.9861 4.71817 13.9912 4.71195C13.9961 4.70573 13.9972 4.6963 13.9942 4.68527L13.8927 4.30737L13.785 4.68627C13.7819 4.69701 13.7828 4.70624 13.7876 4.71226C13.7923 4.71837 13.8014 4.72158 13.8131 4.72158Z"
          fill="#20569C"
        />
        <path
          d="M8.65167 5.7156L10.8935 6.69209C11.0891 6.77736 11.4107 6.84417 11.6258 6.84417H18.0334C18.3225 6.84417 18.5577 6.61836 18.5577 6.34078V2.80017C18.5577 2.52259 18.3225 2.29688 18.0334 2.29688H11.6258C11.4107 2.29688 11.0891 2.36369 10.8935 2.44896L8.65167 3.42545C8.41655 3.52787 8.23242 3.80214 8.23242 4.04993V5.09132C8.23242 5.33891 8.41655 5.61328 8.65167 5.7156ZM16.3121 3.72751C16.3121 3.64013 16.3861 3.569 16.4771 3.569H17.5826C17.6736 3.569 17.7476 3.64013 17.7476 3.72751V3.86303C17.7476 3.95041 17.6736 4.02154 17.5826 4.02154H16.8996C16.8693 4.02154 16.8446 4.04521 16.8446 4.0743V4.25066C16.8446 4.27975 16.8693 4.30343 16.8996 4.30343H17.3381C17.4291 4.30343 17.5032 4.37445 17.5032 4.46183V4.59746C17.5032 4.68474 17.4293 4.75606 17.3383 4.75636L16.8998 4.75817C16.8694 4.75827 16.8446 4.78215 16.8446 4.81134V5.06665C16.8446 5.09584 16.8693 5.11951 16.8996 5.11951H17.6144C17.7054 5.11951 17.7794 5.19054 17.7794 5.27792V5.41344C17.7794 5.50082 17.7054 5.57185 17.6144 5.57185H16.4771C16.3861 5.57185 16.3121 5.50082 16.3121 5.41344V3.72751ZM14.8191 3.72751C14.8191 3.64013 14.8932 3.569 14.9842 3.569H15.1864C15.2774 3.569 15.3515 3.64013 15.3515 3.72751V5.06665C15.3515 5.09584 15.3762 5.11951 15.4065 5.11951H16.0205C16.1115 5.11951 16.1855 5.19054 16.1855 5.27792V5.41344C16.1855 5.50082 16.1115 5.57185 16.0205 5.57185H14.9842C14.8932 5.57185 14.8191 5.50082 14.8191 5.41344V3.72751ZM13.0458 5.40301L13.5558 3.70865C13.5794 3.6304 13.6643 3.5689 13.7493 3.5689H14.0286C14.1134 3.5689 14.1984 3.6304 14.2217 3.70895L14.7244 5.40301C14.7371 5.44575 14.7299 5.48868 14.7045 5.52109C14.6791 5.55339 14.6379 5.57195 14.5917 5.57195H14.3842C14.2986 5.57195 14.2149 5.50955 14.1937 5.4299L14.142 5.23678C14.1333 5.20388 14.0932 5.17409 14.0578 5.17409H13.7174C13.6818 5.17409 13.6407 5.20418 13.6312 5.23729L13.5755 5.4314C13.5527 5.51025 13.4683 5.57195 13.3831 5.57195H13.1783C13.1321 5.57195 13.0909 5.55339 13.0656 5.52109C13.0401 5.48868 13.0329 5.44575 13.0458 5.40301ZM11.5011 5.06273C11.516 5.02301 11.5468 4.99171 11.5876 4.97445L11.7236 4.91767C11.7475 4.90554 11.7753 4.89871 11.803 4.89871C11.8685 4.89871 11.9271 4.93593 11.9772 5.00947C11.999 5.04167 12.0239 5.06905 12.0514 5.09092C12.0782 5.11249 12.1098 5.12955 12.145 5.14178C12.2062 5.16305 12.2905 5.16596 12.3666 5.15111C12.3955 5.1456 12.4211 5.13637 12.4428 5.12353C12.4621 5.11219 12.477 5.09684 12.4885 5.07678C12.4998 5.05702 12.5055 5.02993 12.5055 4.99642C12.5055 4.96813 12.4977 4.9255 12.4294 4.88236C12.3588 4.83732 12.2724 4.79619 12.172 4.76018C11.9614 4.68353 11.8016 4.60258 11.6967 4.51951C11.5775 4.4221 11.5174 4.28758 11.5174 4.11925C11.5174 3.95222 11.5866 3.81237 11.7232 3.70363C11.8569 3.59739 12.0252 3.54352 12.2232 3.54352C12.3885 3.54352 12.5394 3.58305 12.6717 3.6611C12.7384 3.69942 12.7985 3.74978 12.8502 3.81037C12.9013 3.87026 12.9362 3.93697 12.9376 3.93978C12.9578 3.9784 12.9598 4.02214 12.943 4.05996C12.9261 4.09768 12.8919 4.12667 12.8487 4.13931L12.6705 4.19168C12.65 4.19609 12.6341 4.19779 12.6189 4.19779C12.5164 4.19779 12.4635 4.12466 12.441 4.09356C12.4234 4.06949 12.4064 4.05013 12.3883 4.03357C12.3499 3.99796 12.2951 3.98071 12.2207 3.98071C12.1962 3.98071 12.1709 3.98332 12.1456 3.98843C12.1218 3.99325 12.1002 4.00087 12.0815 4.0109C12.0655 4.01953 12.053 4.03107 12.0429 4.04642C12.0333 4.06096 12.0287 4.07882 12.0287 4.10139C12.0287 4.11624 12.0338 4.13068 12.0443 4.14563C12.0525 4.15727 12.071 4.17583 12.1121 4.198C12.1937 4.24214 12.2872 4.28196 12.3901 4.31657C12.5451 4.36743 12.6864 4.43976 12.8094 4.53135C12.9485 4.63097 13.0194 4.77733 13.0194 4.96573C13.0194 5.16636 12.9504 5.32486 12.8142 5.43672C12.6802 5.54346 12.4932 5.59733 12.2578 5.59733C12.1055 5.59733 11.9553 5.5582 11.8114 5.48106C11.734 5.44123 11.6654 5.38867 11.6081 5.32557C11.5512 5.26247 11.5109 5.18633 11.5094 5.18322C11.4892 5.1453 11.4864 5.10246 11.5011 5.06273ZM9.55494 3.91851C9.92936 3.91851 10.234 4.21094 10.234 4.57037C10.234 4.92991 9.92936 5.22244 9.55494 5.22244C9.18053 5.22244 8.87592 4.92991 8.87592 4.57037C8.87592 4.21094 9.18053 3.91851 9.55494 3.91851Z"
          fill="#20569C"
        />
      </g>
      <defs>
        <clipPath id="clip0_26293_315">
          <rect width="25" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
