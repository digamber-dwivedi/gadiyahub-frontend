type Breakpoints = {
  [width: number]: {
    slidesPerView: number;
    spaceBetween?: number;
  };
};

export const electricSliderBreakpoints: Breakpoints = {
  320: { slidesPerView: 1.3 },
  640: { slidesPerView: 2.2 },
  768: { slidesPerView: 3 },
  1024: { slidesPerView: 3.5 },
  1280: { slidesPerView: 3 },
};

export const cvGallerySliderBreakpoints: Breakpoints = {
  320: { slidesPerView: 1.2 },
  640: { slidesPerView: 2.4 },
  1280: { slidesPerView: 3.3 },
};
export const logoutSlideBreakpoints: Breakpoints = {
  320: { slidesPerView: 1.8 },
  520: { slidesPerView: 2.3 },
  640: { slidesPerView: 2.8 },
 
};

export const tractorSliderBreakpoints: Breakpoints = {
  320: { slidesPerView: 1.2 },
  640: { slidesPerView: 1.8 },
  768: { slidesPerView: 2.2 },
  1024: { slidesPerView: 3 },
  1280: { slidesPerView: 4.3 },
};

export const compareSliderBreakpoints: Breakpoints = {
  320: { slidesPerView: 1.1 },
  640: { slidesPerView: 1.5 },
  768: { slidesPerView: 2 },
  1024: { slidesPerView: 2.5 },
  1280: { slidesPerView: 3 },
};

export const vcGallerysliderBreakpoints: Breakpoints = {
  320: { slidesPerView: 1.2 },
  640: { slidesPerView: 2.4 },
  1024: { slidesPerView: 3.4 },
  1280: { slidesPerView: 4.4 },
};

export const slider6Breakpoints: Breakpoints = {
  300: { slidesPerView: 1.2, spaceBetween: 10 },
  640: { slidesPerView: 2, spaceBetween: 12 },
  768: { slidesPerView: 2.6, spaceBetween: 14 },
  835: { slidesPerView: 3, spaceBetween: 16 },
  1024: { slidesPerView: 3.4, spaceBetween: 18 },
  1200: { slidesPerView: 4, spaceBetween: 18 },
  1535: { slidesPerView: 4.5, spaceBetween: 20 },
};
