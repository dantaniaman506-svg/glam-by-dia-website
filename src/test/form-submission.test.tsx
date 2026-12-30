import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BookingForm, type BookingFormConfig } from "@/components/site/BookingForm";
import { InquiryForm } from "@/components/site/InquiryForm";
import * as bridalChime from "@/lib/bridal-chime";

const originalScrollIntoView = HTMLElement.prototype.scrollIntoView;
let scrollIntoViewMock = vi.fn();

beforeEach(() => {
  scrollIntoViewMock = vi.fn();
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    configurable: true,
    value: scrollIntoViewMock,
  });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  if (originalScrollIntoView) {
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: originalScrollIntoView,
    });
  } else {
    Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
  }
});

const beautyConfig: BookingFormConfig = {
  formType: "beauty",
  services: ["Makeup & Hair Up ($220)"],
  skinQuestion: true,
  askAdditionalPeople: true,
};

const classConfig: BookingFormConfig = {
  formType: "class",
  services: ["1-on-1 Masterclass (2.5 hrs - $250)"],
  skillsQuestion: "What specific skills or makeup looks do you want to learn?",
};

type MockResponse = {
  ok: boolean;
  json: () => Promise<{ success: boolean }>;
};

function mockPendingFetch() {
  let resolveFetch: ((response: MockResponse) => void) | undefined;
  const fetchMock = vi.fn(
    () =>
      new Promise<MockResponse>((resolve) => {
        resolveFetch = resolve;
      }),
  );
  vi.stubGlobal("fetch", fetchMock);
  return { fetchMock, resolveFetch: (response: MockResponse) => resolveFetch?.(response) };
}

function submitForm(buttonName: string) {
  const button = screen.getByRole("button", { name: buttonName });
  const form = button.closest("form");
  if (!form) throw new Error(`Button "${buttonName}" is not inside a form.`);
  fireEvent.submit(form);
}

function getButtonByText(label: string): HTMLButtonElement {
  const button = Array.from(document.querySelectorAll("button")).find(
    (item) => item.textContent?.trim() === label,
  );
  if (!(button instanceof HTMLButtonElement)) {
    throw new Error(`Button "${label}" was not found.`);
  }
  return button;
}

function fillBookingContactDetails() {
  fireEvent.change(screen.getByPlaceholderText("Your name"), {
    target: { value: "Asha Patel" },
  });
  fireEvent.change(screen.getByLabelText("Phone number"), {
    target: { value: "0412345678" },
  });
  fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
    target: { value: "asha@example.com" },
  });
}

function requestBody(fetchMock: ReturnType<typeof vi.fn>): Record<string, unknown> {
  const request = fetchMock.mock.calls[0]?.[1] as RequestInit | undefined;
  if (typeof request?.body !== "string") throw new Error("Expected a JSON request body.");
  return JSON.parse(request.body) as Record<string, unknown>;
}

function expectConfirmationMessage() {
  const message = screen.getByRole("status");
  expect(
    within(message).getByRole("heading", { name: "Thank you for choosing Glam by Dia!" }),
  ).toBeInTheDocument();
  expect(message).toHaveTextContent(
    "Your enquiry or booking request has been successfully received. We appreciate your interest and will be in touch with you as soon as possible to assist you further.",
  );
  expect(message).toHaveTextContent(
    "For faster assistance or any urgent enquiries, please feel free to contact us directly on 0478 666 466 or via email.",
  );
  expect(within(message).getByRole("link", { name: "0478 666 466" })).toHaveAttribute(
    "href",
    "tel:0478666466",
  );
  expect(within(message).getByRole("link", { name: "email" })).toHaveAttribute(
    "href",
    "mailto:glambydia.hmua@gmail.com",
  );
}

describe("website form submissions", () => {
  it("validates, prevents duplicate booking submits, and sends all beauty booking fields", async () => {
    const playChime = vi.spyOn(bridalChime, "playBridalChime").mockImplementation(() => {});
    let resolveFetch:
      ((value: { ok: boolean; json: () => Promise<{ success: boolean }> }) => void) | undefined;
    const fetchMock = vi.fn(
      () =>
        new Promise<{ ok: boolean; json: () => Promise<{ success: boolean }> }>((resolve) => {
          resolveFetch = resolve;
        }),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<BookingForm config={beautyConfig} />);
    fillBookingContactDetails();
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);

    submitForm("Send enquiry");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please choose a service before continuing.",
    );
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.change(screen.getByRole("combobox", { name: "Which service would you like?" }), {
      target: { value: "Makeup & Hair Up ($220)" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Yes — I'll describe below" }));
    fireEvent.click(getButtonByText("Yes"));
    fireEvent.change(screen.getByRole("spinbutton"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: "Mobile — at my location" }));
    fireEvent.change(screen.getByPlaceholderText("Your address or venue (suburb is fine)"), {
      target: { value: "Clayton South" },
    });
    fireEvent.change(
      screen.getByPlaceholderText("Tell us about any allergies or sensitive areas"),
      {
        target: { value: "Fragrance sensitivity" },
      },
    );
    fireEvent.click(getButtonByText("Yes"));
    fireEvent.click(screen.getAllByRole("checkbox")[1]!);

    submitForm("Send enquiry");
    expect(screen.getByRole("button", { name: "Sending..." })).toBeDisabled();
    submitForm("Sending...");
    expect(fetchMock).toHaveBeenCalledOnce();

    resolveFetch?.({ ok: true, json: async () => ({ success: true }) });
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("Thank you for choosing Glam by Dia!"),
    );
    expectConfirmationMessage();
    expect(playChime).toHaveBeenCalledOnce();
    await waitFor(() =>
      expect(scrollIntoViewMock).toHaveBeenCalledWith({
        behavior: "smooth",
        block: "center",
      }),
    );
    expect(screen.getByRole("status")).toHaveClass(
      "animate-in",
      "fade-in-0",
      "slide-in-from-bottom-2",
      "duration-500",
    );
    expect(screen.queryByPlaceholderText("Your name")).not.toBeInTheDocument();

    const payload = requestBody(fetchMock);
    expect(payload).toMatchObject({
      subject: "New Booking Enquiry - Glam by Dia",
      "Full Name": "Asha Patel",
      Phone: "+61412345678",
      email: "asha@example.com",
      Service: "Makeup & Hair Up ($220)",
      "Location Preference": "Mobile — at my location",
      "Location Address": "Clayton South",
      "Event Date": "N/A",
      "Preferred Time": "N/A",
      "Preferred Contact Method": "N/A",
      "Skin Sensitivity Details": "Fragrance sensitivity",
      "Additional People Count": "2",
      Message: "N/A",
      "Wants Promotional Updates": "Yes",
      botcheck: false,
    });
  });

  it("sends the full studio location label in the booking email", async () => {
    const { fetchMock, resolveFetch } = mockPendingFetch();
    render(<BookingForm config={beautyConfig} />);
    fillBookingContactDetails();
    fireEvent.change(screen.getByRole("combobox", { name: "Which service would you like?" }), {
      target: { value: "Makeup & Hair Up ($220)" },
    });
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);
    fireEvent.click(screen.getByRole("button", { name: "Studio in Clayton South" }));

    submitForm("Send enquiry");
    resolveFetch({ ok: true, json: async () => ({ success: true }) });

    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("Thank you for choosing Glam by Dia!"),
    );
    expect(requestBody(fetchMock)).toMatchObject({
      "Location Preference": "Studio in Clayton South",
      "Location Address": "N/A",
    });
  });

  it("shows and emails the preferred date in day/month/year order", async () => {
    const { fetchMock, resolveFetch } = mockPendingFetch();
    render(<BookingForm config={beautyConfig} />);

    const dateTrigger = screen.getByRole("button", { name: "Choose preferred date" });
    fireEvent.click(dateTrigger);
    const today = new Date().toLocaleDateString();
    const todayCalendarDay = Array.from(
      document.querySelectorAll<HTMLButtonElement>("[data-day]"),
    ).find((button) => button.dataset.day === today);
    if (!todayCalendarDay) throw new Error("Expected today's calendar button.");
    fireEvent.click(todayCalendarDay);
    await waitFor(() => expect(dateTrigger).toHaveTextContent(/^\d{2}\/\d{2}\/\d{4}$/));
    const displayedDate = dateTrigger.textContent?.trim() ?? "";

    fillBookingContactDetails();
    fireEvent.change(screen.getByRole("combobox", { name: "Which service would you like?" }), {
      target: { value: "Makeup & Hair Up ($220)" },
    });
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);
    submitForm("Send enquiry");
    resolveFetch({ ok: true, json: async () => ({ success: true }) });

    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("Thank you for choosing Glam by Dia!"),
    );
    expect(requestBody(fetchMock)).toMatchObject({ "Event Date": displayedDate });
  });

  it("validates the class selection and sends the self-makeup class fields", async () => {
    const { fetchMock, resolveFetch } = mockPendingFetch();
    render(<BookingForm config={classConfig} />);
    fillBookingContactDetails();
    fireEvent.change(screen.getByPlaceholderText("e.g. everyday looks, eye makeup, contouring…"), {
      target: { value: "Everyday eye makeup" },
    });
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);

    submitForm("Send enquiry");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please choose a service before continuing.",
    );

    fireEvent.change(screen.getByRole("combobox", { name: "Which service would you like?" }), {
      target: { value: "1-on-1 Masterclass (2.5 hrs - $250)" },
    });
    submitForm("Send enquiry");
    expect(screen.getByRole("button", { name: "Sending..." })).toBeDisabled();
    resolveFetch({ ok: true, json: async () => ({ success: true }) });
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("Thank you for choosing Glam by Dia!"),
    );
    expectConfirmationMessage();
    await waitFor(() =>
      expect(scrollIntoViewMock).toHaveBeenCalledWith({
        behavior: "smooth",
        block: "center",
      }),
    );

    expect(requestBody(fetchMock)).toMatchObject({
      subject: "New Self-Makeup Class Enquiry - Glam by Dia",
      Service: "1-on-1 Masterclass (2.5 hrs - $250)",
      "Skills to Learn": "Everyday eye makeup",
      email: "asha@example.com",
    });
  });

  it("shows a booking error without clearing the submitted details", async () => {
    const playChime = vi.spyOn(bridalChime, "playBridalChime").mockImplementation(() => {});
    const { fetchMock, resolveFetch } = mockPendingFetch();
    render(<BookingForm config={beautyConfig} />);
    fillBookingContactDetails();
    fireEvent.change(screen.getByRole("combobox", { name: "Which service would you like?" }), {
      target: { value: "Makeup & Hair Up ($220)" },
    });
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);
    submitForm("Send enquiry");
    expect(screen.getByRole("button", { name: "Sending..." })).toBeDisabled();
    resolveFetch({ ok: true, json: async () => ({ success: false }) });

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Something went wrong. Please try again.",
      ),
    );
    expect(screen.getByPlaceholderText("Your name")).toHaveValue("Asha Patel");
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(playChime).not.toHaveBeenCalled();
  });

  it("keeps contact details after a failed request and clears them after success", async () => {
    const playChime = vi.spyOn(bridalChime, "playBridalChime").mockImplementation(() => {});
    const { fetchMock, resolveFetch } = mockPendingFetch();
    render(<InquiryForm />);
    submitForm("Send message");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please add your name, phone, email and message.",
    );
    fireEvent.change(screen.getByLabelText("Your name *"), {
      target: { value: "Asha Patel" },
    });
    fireEvent.change(screen.getByLabelText("Phone number"), {
      target: { value: "0412345678" },
    });
    fireEvent.change(screen.getByLabelText("Email *"), {
      target: { value: "asha@example.com" },
    });
    fireEvent.change(screen.getByLabelText("How can we help? *"), {
      target: { value: "I would like to ask about availability." },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.change(screen.getByLabelText("Phone number"), {
      target: { value: "123" },
    });
    submitForm("Send message");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please enter a valid phone number for your selected country.",
    );
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Phone number"), {
      target: { value: "0412345678" },
    });
    submitForm("Send message");
    expect(screen.getByRole("button", { name: "Sending..." })).toBeDisabled();
    resolveFetch({ ok: true, json: async () => ({ success: false }) });

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Something went wrong. Please try again.",
      ),
    );
    expect(playChime).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Your name *")).toHaveValue("Asha Patel");

    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: vi.fn().mockResolvedValue({ success: true }),
    });
    submitForm("Send message");
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("Thank you for choosing Glam by Dia!"),
    );
    expectConfirmationMessage();
    expect(playChime).toHaveBeenCalledOnce();
    await waitFor(() =>
      expect(scrollIntoViewMock).toHaveBeenCalledWith({
        behavior: "smooth",
        block: "center",
      }),
    );
    expect(screen.getByRole("status")).toHaveClass(
      "animate-in",
      "fade-in-0",
      "slide-in-from-bottom-2",
      "duration-500",
    );
    expect(screen.queryByLabelText("Your name *")).not.toBeInTheDocument();
    expect(requestBody(fetchMock)).toMatchObject({
      subject: "New Contact Message - Glam by Dia",
      "Full Name": "Asha Patel",
      Phone: "+61412345678",
      email: "asha@example.com",
      Message: "I would like to ask about availability.",
      "Preferred Contact Method": "N/A",
    });
  });
});
