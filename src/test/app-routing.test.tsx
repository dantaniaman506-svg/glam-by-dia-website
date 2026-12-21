import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { AppRoutes } from "@/App";
import * as bridalChime from "@/lib/bridal-chime";
import { SITE } from "@/lib/site";

describe("App routing", () => {
  it("offers occasion, bridal, and self-makeup booking options", async () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const scrollIntoView = vi.fn();
    const originalScrollIntoView = HTMLElement.prototype.scrollIntoView;
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: scrollIntoView,
    });
    const chime = vi.spyOn(bridalChime, "playBridalChime").mockImplementation(() => {});
    render(
      <MemoryRouter initialEntries={["/booking-options"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole("heading", { name: "Choose your beauty service" }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("banner")).queryByRole("link", { name: /Book Now/ }),
    ).not.toBeInTheDocument();
    const occasionLink = screen.getByRole("link", { name: /Special Occasion/ });
    expect(occasionLink).toHaveAttribute(
      "href",
      `/book?service=${encodeURIComponent("Makeup & Hair Down ($200)")}`,
    );
    const bridalLink = screen.getByRole("link", { name: /Bridal Beauty/ });
    expect(bridalLink).toHaveAttribute(
      "href",
      `/book?service=${encodeURIComponent("Bridal Makeup and Hair (from $300) — Enquiry")}`,
    );
    expect(screen.queryByRole("link", { name: /Henna Service/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Gift Cards/ })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Self-Makeup Class/ })).toHaveAttribute(
      "href",
      "/self-makeup-class",
    );

    fireEvent.click(occasionLink);
    expect(chime).toHaveBeenCalledOnce();
    expect(await screen.findByRole("heading", { name: /Book Makeup & Hair/ })).toBeInTheDocument();

    chime.mockRestore();
    scrollTo.mockRestore();
    if (originalScrollIntoView) {
      Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
        configurable: true,
        value: originalScrollIntoView,
      });
    } else {
      Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
    }
  });

  it("renders the contact page from a direct route entry", async () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(
      <MemoryRouter initialEntries={["/contact"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(await screen.findByRole("heading", { name: "Glam by Dia Studio" })).toBeInTheDocument();
    scrollTo.mockRestore();
  });

  it("uses the site's pink colors for service page icons", async () => {
    render(
      <MemoryRouter initialEntries={["/services"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const serviceHeading = await screen.findByRole("heading", {
      name: "Makeup & Hair Down",
    });
    const iconBadge = serviceHeading.closest("article")?.querySelector("span.rounded-full");
    expect(iconBadge).toHaveClass("bg-secondary", "text-primary");
    const hairstyleHeading = screen.getByRole("heading", { name: "Hairstyle" });
    expect(
      hairstyleHeading.closest("article")?.querySelector('svg[data-icon="hair-dryer"]'),
    ).toBeInTheDocument();
    const hairUpHeading = screen.getByRole("heading", { name: "Makeup with Hair Up" });
    const combImage = hairUpHeading.closest("article")?.querySelector('img[data-icon="hair-comb"]');
    expect(combImage).toHaveAttribute("src", "/images/hair-comb-icon.webp");
    expect(combImage).toHaveAttribute("alt", "");
    expect(combImage).toHaveAttribute("aria-hidden", "true");
    expect(combImage).toHaveAttribute("loading", "eager");
    expect(combImage).toHaveAttribute("decoding", "async");
    expect(combImage).toHaveAttribute("data-image-loaded", "false");
    fireEvent.load(combImage!);
    await waitFor(() => expect(combImage).toHaveAttribute("data-image-loaded", "true"));
    expect(combImage).toHaveClass("image-fade-loaded");
  });

  it("keeps the temporarily disabled gift card page unavailable", async () => {
    render(
      <MemoryRouter initialEntries={["/gift-cards"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(await screen.findByRole("heading", { name: "Oh, lovely" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  });

  it("shows four homepage service shortcuts and links to all services", async () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const homeHero = await screen.findByRole("heading", { level: 1 });
    const homeHeroScript = homeHero.querySelector(".text-script");
    expect(homeHeroScript).toHaveClass("text-3xl", "sm:text-5xl");
    expect(homeHeroScript).not.toHaveClass("script-accent", "text-balance");
    const homeAboutHeading = screen.getByRole("heading", { name: /More Than Just/ });
    expect(homeAboutHeading.querySelector(".text-script")).not.toHaveClass("script-accent");

    expect(
      await screen.findByRole("link", { name: "View Makeup with hair down service" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "View Makeup with hair up service" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View Makeup only service" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View Hairstyle only service" })).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "View Bridal Makeup & Hair service" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "View Bridal Makeup & Hair service" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Show more services" })).toHaveAttribute(
      "href",
      "/services",
    );
    const classCard = screen.getByRole("heading", { name: "Self-Makeup Class" }).closest("article");
    expect(classCard).toHaveClass("glass-panel");
    expect(
      within(classCard!).getByText(
        "A relaxed one-on-one class to help you feel confident doing your own makeup, using the products you already have.",
      ),
    ).toBeInTheDocument();
    expect(within(classCard!).getByRole("link", { name: /Reserve your lesson/ })).toHaveAttribute(
      "href",
      "/self-makeup-class",
    );
    expect(classCard?.querySelector("img")).not.toBeInTheDocument();
    expect(
      classCard?.compareDocumentPosition(
        screen.getByRole("heading", { name: "More Than Just Makeup & Hair" }),
      ) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    const serviceSection = screen
      .getByRole("heading", { name: "Bridal & Occasion Beauty" })
      .closest("section");
    const hairstyleLink = within(serviceSection!).getByRole("link", { name: /Hairstyle/ });
    expect(hairstyleLink.querySelector('svg[data-icon="hair-dryer"]')).toBeInTheDocument();
    const hairUpCard = within(serviceSection!).getByRole("link", { name: /Makeup with Hair Up/ });
    const hairCombIcon = hairUpCard.querySelector('img[data-icon="hair-comb"]');
    expect(hairCombIcon).toHaveAttribute("src", "/images/hair-comb-icon.webp");
    expect(hairCombIcon).toHaveAttribute("alt", "");
    expect(hairCombIcon).toHaveAttribute("aria-hidden", "true");
    expect(hairCombIcon).toHaveAttribute("loading", "eager");
    expect(hairCombIcon).toHaveAttribute("decoding", "async");
    fireEvent.load(hairCombIcon!);
    await waitFor(() => expect(hairCombIcon).toHaveAttribute("data-image-loaded", "true"));
    expect(within(serviceSection!).getByRole("link", { name: "Book Now" })).toHaveAttribute(
      "href",
      "/book",
    );
    scrollTo.mockRestore();
  });

  it("shows the homepage portfolio and nine unique Instagram photos", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const gallery = await screen.findByRole("region", {
      name: "Glam by Dia homepage portfolio photos",
    });
    const homePhotos = within(gallery).getAllByRole("img");
    expect(homePhotos).toHaveLength(4);
    expect(homePhotos.map((photo) => photo.getAttribute("src"))).toEqual([
      "/images/portfolio/bride-with-bouquet.webp",
      "/images/portfolio/soft-glam-smile.webp",
      "/images/portfolio/purple-bridal-look.webp",
      "/images/portfolio/soft-glam-black-top-closeup.webp",
    ]);
    const instagram = await screen.findByRole("region", {
      name: "Glam by Dia Instagram photo preview",
    });
    const instagramPhotos = within(instagram).getAllByRole("img");
    expect(instagramPhotos).toHaveLength(9);
    expect(new Set(instagramPhotos.map((photo) => photo.getAttribute("src"))).size).toBe(9);
    expect(screen.getByRole("link", { name: /Explore the full gallery/ })).toHaveAttribute(
      "href",
      "/gallery",
    );
    expect(
      screen
        .getByRole("heading", { name: "A look at our work" })
        .compareDocumentPosition(
          screen.getByRole("heading", { name: "Kind words from our clients" }),
        ) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("uses the supplied About excerpt on the homepage and links to the full page", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      await screen.findByText(
        "I'm Diya, the founder of Glam by Dia, a Melbourne-based beauty business specialising in bridal and special occasion makeup and hairstyling.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText("Feel like yourself")).not.toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Glam by Dia in-session photos" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Just a little more unforgettable.")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Show more" })).toHaveAttribute("href", "/about");
  });

  it("shows the exact About Us copy, heading, eight reasons, and closing paragraph", async () => {
    render(
      <MemoryRouter initialEntries={["/about"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: "Welcome to Glam by Dia!" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "I'm Diya, the founder of Glam by Dia, a Melbourne-based beauty business specialising in bridal and special occasion makeup and hairstyling.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "At Glam by Dia, we believe beauty is about more than just makeup. It's about embracing your individuality, enhancing your natural features and feeling confident in your own skin.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "We are a team of highly qualified and talented makeup artists and hairstylists, bringing over 10 years of industry experience. Our passion lies in creating beautiful, personalised looks that make every client feel confident, elegant and their absolute best.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Whether you're preparing for your wedding day, a special celebration or an important milestone, we are committed to making your beauty experience enjoyable, seamless and memorable.",
      ),
    ).toBeInTheDocument();
    const profilePhoto = screen.getByRole("img", {
      name: "Diya, founder of Glam by Dia",
    });
    expect(profilePhoto).toHaveAttribute("src", "/images/diya-founder.webp");
    expect(profilePhoto.parentElement).toHaveClass(
      "order-1",
      "lg:order-2",
      "aspect-[4/5]",
      "rounded-2xl",
    );
    expect(
      screen.getByRole("heading", { name: "Welcome to Glam by Dia!" }).parentElement,
    ).toHaveClass("order-2", "lg:order-1");
    expect(screen.getAllByRole("link", { name: "Book Your Appointment" })).toHaveLength(2);
    expect(screen.queryByRole("link", { name: "Send a booking enquiry" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Why Choose Glam by Dia?" })).toBeInTheDocument();
    expect(
      screen
        .getByRole("heading", { name: "Why Choose Glam by Dia?" })
        .querySelector(".script-accent"),
    ).toBeInTheDocument();
    expect(
      screen
        .getByRole("heading", { name: "Why Choose Glam by Dia?" })
        .querySelector(".text-script"),
    ).toHaveTextContent("Glam by Dia?");
    const aboutHero = screen.getByRole("heading", { name: "Beauty that celebrates you" });
    expect(aboutHero.querySelector(".text-script")).not.toHaveClass("script-accent");
    const faqHeading = screen.getByRole("heading", { name: "Frequently Asked Questions" });
    expect(faqHeading.querySelector(".script-accent")).toHaveTextContent("Questions");
    const reasons = [
      "Experienced and professional beauty artists",
      "Convenient mobile makeup and hairstyling services",
      "Personalised beauty experiences",
      "Luxury service and attention to detail",
      "Friendly and responsive communication",
      "Reliable and organised booking processes",
      "Flexible artist availability",
      "Consistent quality and professional standards",
    ];
    for (const reason of reasons) {
      expect(screen.getByText(reason)).toBeInTheDocument();
    }
    expect(
      screen.getByText(
        "We are proud to have been part of thousands of special moments, helping clients look and feel their best. We look forward to being part of yours!",
      ),
    ).toBeInTheDocument();
  });

  it("uses sentence case for FAQ questions while preserving proper names", async () => {
    render(
      <MemoryRouter initialEntries={["/about"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const questions = [
      "Is a bridal trial necessary & how does it work?",
      "Do you charge an early morning fee?",
      "Do I need to pay a deposit?",
      "What is your cancellation policy?",
      "Will my booking be covered by lead artist Diya?",
      "Why should I choose Glam by Dia?",
    ];
    for (const question of questions) {
      expect(screen.getByRole("button", { name: question })).toBeInTheDocument();
    }
    expect(
      screen.queryByRole("button", { name: "Is a Bridal Trial Necessary & How Does It Work?" }),
    ).not.toBeInTheDocument();
  });

  it("rotates the hero photos and pairs homepage service cards with their photos", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const hero = await screen.findByRole("region", {
      name: "Featured Glam by Dia client photos",
    });
    expect(within(hero).getAllByRole("img")).toHaveLength(1);
    expect(within(hero).getByRole("img")).toHaveAttribute(
      "src",
      "/images/portfolio/creative-floral-makeup.webp",
    );
    expect(within(hero).getByRole("img")).toHaveAttribute("loading", "eager");
    const controls = within(hero).getAllByRole("button", { name: /Show hero photo/ });
    const orderedHeroSources = [
      "/images/portfolio/creative-floral-makeup.webp",
      "/images/portfolio/purple-bridal-look.webp",
      "/images/portfolio/bride-with-bouquet.webp",
      "/images/portfolio/golden-hour-glam.webp",
      "/images/portfolio/classic-soft-glam.webp",
      "/images/portfolio/soft-curls-portrait.webp",
      "/images/portfolio/soft-glam-smile.webp",
      "/images/portfolio/curl-glam-portrait.webp",
      "/images/portfolio/long-blonde-wave-glam.webp",
    ];
    expect(controls).toHaveLength(orderedHeroSources.length);
    for (const [index, source] of orderedHeroSources.entries()) {
      fireEvent.click(controls[index]!);
      const activePhoto = within(hero).getByRole("img");
      expect(activePhoto).toHaveAttribute("src", source);
      expect(activePhoto).toHaveAttribute("loading", index === 0 ? "eager" : "lazy");
    }
    expect(
      orderedHeroSources.filter((source) => source.endsWith("creative-floral-makeup.webp")),
    ).toHaveLength(1);
    const servicePhotos = [
      ["Makeup with hair down", "/images/portfolio/makeup-hair-down-soft-glam.webp"],
      ["Makeup with hair up", "/images/portfolio/makeup-hair-up-bridal-portrait.webp"],
      ["Makeup only", "/images/portfolio/makeup-only-clean-bg.jpg"],
      ["Hairstyle only", "/images/portfolio/long-half-up.webp"],
    ] as const;
    for (const [service, source] of servicePhotos) {
      const serviceCard = screen.getByRole("link", { name: `View ${service} service` });
      const photo = serviceCard.querySelector("img");
      expect(photo?.getAttribute("src")).toContain(source);
      expect(photo).toHaveClass("object-cover");
      if (service === "Hairstyle only") {
        expect(photo).toHaveClass("aspect-[3/4]");
        expect(photo).toHaveStyle({ objectPosition: "center top" });
        expect(photo).not.toHaveClass("scale-[1.4]");
      } else if (service === "Makeup only") {
        expect(photo?.parentElement).toHaveClass("aspect-[3/4]", "overflow-hidden");
        expect(photo).toHaveStyle({
          transform: "scale(1.65)",
          transformOrigin: "50% 40%",
        });
      } else if (service === "Makeup with hair up") {
        expect(photo?.parentElement).toHaveClass("aspect-[3/4]", "overflow-hidden");
        expect(photo).toHaveStyle({
          transform: "scaleY(1.02)",
          transformOrigin: "50% 0%",
        });
      } else {
        expect(photo).toHaveClass("aspect-[3/4]");
      }
    }
  });

  it("automatically changes the featured hero photo", async () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    vi.useFakeTimers();
    try {
      render(
        <MemoryRouter initialEntries={["/"]}>
          <AppRoutes />
        </MemoryRouter>,
      );

      const hero = screen.getByRole("region", { name: "Featured Glam by Dia client photos" });
      expect(within(hero).getByRole("img").getAttribute("src")).toBe(
        "/images/portfolio/creative-floral-makeup.webp",
      );
      act(() => {
        vi.advanceTimersByTime(5600);
      });
      expect(within(hero).getByRole("img").getAttribute("src")).toBe(
        "/images/portfolio/purple-bridal-look.webp",
      );
      act(() => {
        vi.advanceTimersByTime(5600);
      });
      expect(within(hero).getByRole("img").getAttribute("src")).toBe(
        "/images/portfolio/bride-with-bouquet.webp",
      );
    } finally {
      vi.useRealTimers();
      scrollTo.mockRestore();
    }
  });

  it("automatically changes the two in-session photos", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    vi.useFakeTimers();
    try {
      render(
        <MemoryRouter initialEntries={["/"]}>
          <AppRoutes />
        </MemoryRouter>,
      );

      const carousel = screen.getByRole("region", {
        name: "Glam by Dia in-session photos",
      });
      expect(within(carousel).getByRole("img")).toHaveAttribute(
        "src",
        "/images/portfolio/artist-consultation.webp",
      );
      expect(
        within(carousel).getAllByRole("button", { name: /Show in-session photo/ }),
      ).toHaveLength(2);
      act(() => {
        vi.advanceTimersByTime(5600);
      });
      expect(within(carousel).getByRole("img")).toHaveAttribute(
        "src",
        "/images/portfolio/artist-applying-makeup.webp",
      );
    } finally {
      vi.useRealTimers();
      scrollTo.mockRestore();
    }
  });

  it("shows all 38 unique client photos on the portfolio page", async () => {
    render(
      <MemoryRouter initialEntries={["/gallery"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const gallery = await screen.findByRole("region", {
      name: "Glam by Dia portfolio gallery",
    });
    const galleryPhotos = within(gallery).getAllByRole("img");
    expect(galleryPhotos).toHaveLength(38);
    expect(new Set(galleryPhotos.map((photo) => photo.getAttribute("src"))).size).toBe(38);
    expect(galleryPhotos.map((photo) => photo.getAttribute("src"))).not.toContain(
      "/images/portfolio/makeup-application.webp",
    );
    expect(galleryPhotos.map((photo) => photo.getAttribute("src"))).not.toContain(
      "/images/portfolio/makeup-artist-with-client.webp",
    );
    const newestPhotoSources = [
      "/images/portfolio/bridal-trial-soft-glam.webp",
      "/images/portfolio/artist-consultation.webp",
      "/images/portfolio/artist-applying-makeup.webp",
      "/images/portfolio/makeup-hair-up-bridal-portrait.webp",
      "/images/portfolio/makeup-hair-down-soft-glam.webp",
      "/images/portfolio/makeup-only-soft-glam.webp",
      "/images/portfolio/smiling-long-wave-glam.webp",
      "/images/portfolio/hero-straight-hair-soft-glam.webp",
      "/images/portfolio/blonde-bob-glam.webp",
      "/images/portfolio/long-blonde-wave-glam.webp",
      "/images/portfolio/long-curled-ponytail.webp",
      "/images/portfolio/jeweled-bridal-half-up.webp",
    ];
    for (const source of newestPhotoSources) {
      expect(galleryPhotos.some((photo) => photo.getAttribute("src") === source)).toBe(true);
    }
    expect(
      within(gallery).getByRole("img", { name: /Bridal portrait holding a bouquet/ }),
    ).toHaveAttribute("src", "/images/portfolio/bride-with-bouquet.webp");
  });

  it("uses matching photos on direct and bridal service cards", async () => {
    render(
      <MemoryRouter initialEntries={["/services"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const servicePhotoSources = [
      ["Makeup & Hair Down", "/images/portfolio/makeup-hair-down-soft-glam.webp"],
      ["Makeup with Hair Up", "/images/portfolio/makeup-hair-up-bridal-portrait.webp"],
      ["Makeup", "/images/portfolio/makeup-only-clean-bg.jpg"],
      ["Hairstyle", "/images/portfolio/long-half-up.webp"],
      ["Bridal Trial", "/images/portfolio/bridal-trial-soft-glam.webp"],
      ["Bridal Makeup and Hair", "/images/portfolio/bride-with-bouquet.webp"],
    ] as const;

    for (const [title, source] of servicePhotoSources) {
      const serviceCard = screen.getByRole("heading", { name: title }).closest("article");
      const photo = within(serviceCard!).getByRole("img");
      expect(photo.getAttribute("src")).toContain(source);
      expect(photo).toHaveClass("object-cover");
      if (title === "Bridal Trial") {
        expect(photo).toHaveAttribute("loading", "eager");
      }
      if (title === "Makeup") {
        expect(photo.parentElement).toHaveClass("aspect-[1.25]", "overflow-hidden");
        expect(photo).toHaveStyle({
          transform: "scale(1.4)",
          transformOrigin: "50% 40%",
        });
      } else {
        expect(photo).toHaveClass("aspect-[1.25]");
      }
      if (title === "Hairstyle") {
        expect(photo).toHaveStyle({ objectPosition: "center top" });
        expect(photo).not.toHaveStyle({ transform: "scale(1.4)" });
      }
      if (title === "Bridal Makeup and Hair") {
        expect(photo).toHaveStyle({ objectPosition: "center 45%" });
      }
    }
  });

  it("shows supplied review excerpts and sends the Google button to the provided search link", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const reviewsRegion = await screen.findByRole("region", {
      name: /Google review excerpts/,
    });
    const reviewCards = within(reviewsRegion).getAllByRole("article", {
      name: /Google review from/,
    });

    expect(reviewCards).toHaveLength(6);
    expect(reviewCards[0]).toHaveTextContent(/comfortable throughout the whole appointment/);
    expect(reviewCards[1]).toHaveTextContent(/amazing job doing my make up/);
    expect(reviewCards[2]).toHaveTextContent(/40th birthday/);
    expect(reviewCards[3]).toHaveTextContent(/very natural, fresh/);
    expect(reviewCards[4]).toHaveTextContent(/Absolute perfection/);
    expect(reviewCards[5]).toHaveTextContent(/went above and beyond/);
    expect(reviewCards.some((card) => card.textContent?.includes("Thank you so much"))).toBe(false);
    expect(within(reviewsRegion).queryAllByRole("link")).toHaveLength(0);
    expect(within(reviewsRegion).queryByText("View on Maps")).not.toBeInTheDocument();
    const starRatings = within(reviewsRegion).getAllByRole("img", { name: "5 out of 5 stars" });
    expect(starRatings).toHaveLength(6);
    expect(starRatings[0]?.querySelector("svg")).toHaveClass("fill-[#e0ad24]");
    const readReviewsLink = screen.getByRole("link", {
      name: "Read all Glam by Dia reviews on Google",
    });
    expect(readReviewsLink).toHaveTextContent("Read all on Google");
    expect(readReviewsLink).toHaveAttribute("href", SITE.googleReviewsUrl);
    expect(readReviewsLink).toHaveAttribute("target", "_blank");
    expect(readReviewsLink).toHaveAttribute("rel", "noreferrer");
    expect(SITE.googleReviewsUrl).toBe(
      "https://www.google.com/search?client=ms-android-oppo-rvo3&hs=C89q&sca_esv=b20d2b730f9a0a8a&biw=360&bih=663&sxsrf=AKL5yDhkuVcp379_k6dQIKCl5JeszDXrGQ:1796985064404&kgmid=/g/11yfylr0s8&q=Glam+by+Dia+%7C+Melbourne+Mobile+Bridal+Makeup+%26+Hair&shem=dlvs1,epsd1,ltae,rimspwouoe&shndl=30&source=sh/x/loc/uni/m1/2&kgs=3a7fd603752d9485&utm_source=dlvs1,epsd1,ltae,rimspwouoe,sh/x/loc/uni/m1/2#ebo=0",
    );
    expect(
      screen.queryByText(/A few real review excerpts, shared by Glam by Dia clients/),
    ).toBeNull();
  });

  it("keeps the booking journey centered in a full-width section", async () => {
    render(
      <MemoryRouter initialEntries={["/book"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const heading = await screen.findByRole("heading", { name: "Your Journey With Us" });
    const section = heading.closest("section");
    expect(section).toHaveClass("mx-auto", "max-w-5xl");
    expect(within(section!).getAllByRole("article")).toHaveLength(3);
  });

  it("renders Booking FAQs in the serif display font with the existing pink accent", async () => {
    render(
      <MemoryRouter initialEntries={["/book"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const heading = await screen.findByRole("heading", { name: "Booking FAQs" });
    const accent = heading.querySelector("span");
    expect(accent).toHaveClass("font-display", "text-primary");
    expect(accent).not.toHaveClass("text-script", "script-accent");
  });

  it("shows class contact fields on separate rows and omits wedding notes", async () => {
    render(
      <MemoryRouter initialEntries={["/self-makeup-class"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: "What to expect in your masterclass" }),
    ).toBeInTheDocument();
    const phoneLabel = screen.getByText("Phone *");
    const nameLabel = screen.getByText("Full name *");
    expect(
      phoneLabel.compareDocumentPosition(nameLabel) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(phoneLabel.parentElement?.parentElement).toHaveClass("sm:grid-cols-1");
    expect(screen.queryByText("Anything else we should know?")).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/Wedding party size/)).not.toBeInTheDocument();
    const classServiceSelect = screen.getByRole("combobox", {
      name: "Which service would you like?",
    }) as HTMLSelectElement;
    expect(Array.from(classServiceSelect.options, (option) => option.textContent?.trim())).toEqual([
      "Select a service…",
      "1-on-1 Masterclass (2.5 hrs - $250)",
      "Duo Masterclass (Bring a friend - $400)",
    ]);
  });

  it("uses the requested travel fee, early start, and deposit wording", async () => {
    render(
      <MemoryRouter initialEntries={["/about"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(await screen.findByText(/base travel fee of \$50/)).toBeInTheDocument();
    expect(screen.getByText(/before 6 AM or after 7 PM/)).toBeInTheDocument();
    expect(screen.getByText(/Yes, a deposit is required/)).toBeInTheDocument();
    expect(screen.queryByText(/before 7 AM or after 7 PM/)).not.toBeInTheDocument();
  });

  it("shows compact footer links for Instagram, Pinterest, maps, phone, and email", async () => {
    render(
      <MemoryRouter initialEntries={["/contact"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const footerLinks = within(
      screen.getByRole("navigation", { name: "Footer quick contact links" }),
    );
    expect(screen.queryByRole("link", { name: /Gift cards/i })).not.toBeInTheDocument();
    expect(footerLinks.getByRole("link", { name: "Footer Instagram" })).toHaveAttribute(
      "href",
      SITE.instagram,
    );
    const pinterestLink = footerLinks.getByRole("link", { name: "Footer Pinterest" });
    expect(pinterestLink).toHaveAttribute("href", SITE.pinterest);
    expect(SITE.pinterest).toBe("https://pin.it/3FKI6pWkb");
    expect(pinterestLink).toHaveAttribute("target", "_blank");
    expect(pinterestLink).toHaveAttribute("rel", "noreferrer");
    expect(footerLinks.getByRole("link", { name: "Footer Location" })).toHaveAttribute(
      "href",
      SITE.directionsUrl,
    );
    expect(footerLinks.getByRole("link", { name: "Footer Phone" })).toHaveAttribute(
      "href",
      SITE.phoneHref,
    );
    expect(footerLinks.getByRole("link", { name: "Footer Email" })).toHaveAttribute(
      "href",
      SITE.emailHref,
    );
  });

  it("shows an Instagram icon link in the navigation menu", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const instagramLink = await screen.findByRole("link", { name: "Instagram profile" });
    expect(instagramLink).toHaveAttribute("href", SITE.instagram);
    expect(instagramLink.querySelector("svg")).toBeInTheDocument();
    const pinterestLink = screen.getByRole("link", { name: "Pinterest profile" });
    expect(pinterestLink).toHaveAttribute("href", SITE.pinterest);
    expect(pinterestLink).toHaveAttribute("target", "_blank");
    expect(pinterestLink.querySelector("svg")).toBeInTheDocument();

    const drawer = screen.getByRole("complementary");
    expect(drawer).toHaveClass("h-full", "overflow-y-auto");
    const menuItems = Array.from(drawer.querySelectorAll("button.rounded-xl, a.rounded-xl")).map(
      (item) => item.textContent?.trim(),
    );
    expect(menuItems).toEqual([
      "Home",
      "About",
      "Services",
      "Artists Portfolio",
      "Gallery",
      "Book Makeup & Hair",
      "Self-Makeup Class",
      "Contact",
    ]);

    const artistsPortfolioLink = within(drawer).getByRole("link", {
      name: "Artists Portfolio",
    });
    expect(artistsPortfolioLink).toHaveAttribute("href", "https://pin.it/3FKI6pWkb");
    expect(artistsPortfolioLink).toHaveAttribute("target", "_blank");
    expect(artistsPortfolioLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("selects a pricing service and smoothly brings the booking form into view", async () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const scrollIntoView = vi.fn();
    const originalScrollIntoView = HTMLElement.prototype.scrollIntoView;
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: scrollIntoView,
    });

    render(
      <MemoryRouter initialEntries={["/book"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    fireEvent.click(
      await screen.findByRole("button", { name: "Choose Makeup & Hair Down ($200)" }),
    );

    expect(screen.getByRole("combobox", { name: "Which service would you like?" })).toHaveValue(
      "Makeup & Hair Down ($200)",
    );
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });

    scrollTo.mockRestore();
    if (originalScrollIntoView) {
      Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
        configurable: true,
        value: originalScrollIntoView,
      });
    } else {
      Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
    }
  });

  it("preselects and scrolls to a service from a booking link", async () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const scrollIntoView = vi.fn();
    const originalScrollIntoView = HTMLElement.prototype.scrollIntoView;
    const requestAnimationFrame = vi
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((callback) => {
        callback(0);
        return 1;
      });
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: scrollIntoView,
    });

    render(
      <MemoryRouter
        initialEntries={[`/book?service=${encodeURIComponent("Makeup with Hair Up ($220)")}`]}
      >
        <AppRoutes />
      </MemoryRouter>,
    );
    await waitFor(() =>
      expect(screen.getByRole("combobox", { name: "Which service would you like?" })).toHaveValue(
        "Makeup with Hair Up ($220)",
      ),
    );
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });

    requestAnimationFrame.mockRestore();
    scrollTo.mockRestore();
    if (originalScrollIntoView) {
      Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
        configurable: true,
        value: originalScrollIntoView,
      });
    } else {
      Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
    }
  });
});
