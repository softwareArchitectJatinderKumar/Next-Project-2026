



import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import { ProfileTourConfig } from "./TourGuideConfig";

let profileTourInstance: any = null;
let topCardsTourInstance: any = null;

export const initializeProfileTour = () => {
  profileTourInstance = driver({
    showProgress: true,
    steps: ProfileTourConfig.steps,
    nextBtnText: "Next",
    prevBtnText: "Back",
    doneBtnText: "Finish",
    // allowClose: false,

    onHighlightStarted: async (_el, step) => {
      let target: Element | null = null;
      const element = step.element;

      if (typeof element === "string") {
        target = document.querySelector(element);
      } else if (typeof element === "function") {
        target = element();
      } else if (element instanceof Element) {
        target = element;
      }

      if (
        (!target || !(target instanceof HTMLElement) || target.offsetHeight === 0) &&
        ["#mentor", "#socialFootprints"].includes(typeof element === "string" ? element : "")
      ) {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });

        await new Promise((res) => setTimeout(res, 1500));

        target = document.querySelector(element as string);
      }

      if (target instanceof HTMLElement && target.offsetHeight > 0) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        await new Promise((res) => setTimeout(res, 800));
      } else {
        console.warn("Skipped step - Element not found or not visible:", step);
      }
    },

    onDestroyStarted: () => {
      // Use the instance instead of driverObj
      // if (!profileTourInstance?.hasNextStep() || confirm("Are you sure you want to exit the tour?")) {
        profileTourInstance?.destroy();
        localStorage.setItem("slidershow", "false");
      
    },
  });

  profileTourInstance.drive();
  return profileTourInstance;
};


