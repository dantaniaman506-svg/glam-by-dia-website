import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BookingForm, type BookingFormConfig } from "@/components/site/BookingForm";
import { InquiryForm } from "@/components/site/InquiryForm";
import * as emailHandoff from "@/lib/email-handoff";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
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

function mockEmailHandoff() {
  return vi.spyOn(emailHandoff, "openEmailDraft").mockImplementation(() => {});
}

function submitForm(buttonName: string) {
  const button = screen.getByRole("button", { name: buttonName });
  const form = button.closest("form");
  if (!form) throw new Error(`Button "${buttonName}" is not inside a form.`);
  fireEvent.submit(form);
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

function getDraftBody(url: string): string {
  const bodyIndex = url.indexOf("&body=");
  return bodyIndex < 0 ? "" : decodeURIComponent(url.slice(bodyIndex + "&body=".length));
}

describe("website form submissions", () => {
  it("validates and opens the Contact enquiry email", () => {
    const openEmailDraft = mockEmailHandoff();
    render(<InquiryForm />);
    const form = screen.getByRole("button", { name: "Open email app" }).closest("form")!;

    fireEvent.submit(form);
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
    fireEvent.submit(form);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please enter a valid phone number for your selected country.",
    );
    expect(openEmailDraft).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Phone number"), {
      target: { value: "0412345678" },
    });
    fireEvent.submit(form);
    expect(screen.getByRole("status")).toHaveTextContent("Your email draft is ready");
    expect(openEmailDraft).toHaveBeenCalledOnce();
    const draft = openEmailDraft.mock.calls[0]?.[0] ?? "";
    expect(draft).toContain("mailto:glambydia.hmua@gmail.com?");
    expect(getDraftBody(draft)).toContain("Name: Asha Patel");
    expect(getDraftBody(draft)).toContain("Special notes: I would like to ask about availability.");
  });

  it("requires a service before sending a beauty booking enquiry", () => {
    const openEmailDraft = mockEmailHandoff();
    render(<BookingForm config={beautyConfig} />);
    fillBookingContactDetails();
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);

    submitForm("Continue to Email");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please choose a service before continuing.",
    );
    expect(openEmailDraft).not.toHaveBeenCalled();
  });

  it("requires an additional-person count and then opens the beauty booking email", () => {
    const openEmailDraft = mockEmailHandoff();
    render(<BookingForm config={beautyConfig} />);
    fillBookingContactDetails();
    fireEvent.change(screen.getByRole("combobox", { name: "Which service would you like?" }), {
      target: { value: "Makeup & Hair Up ($220)" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Yes", exact: true }));
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);

    submitForm("Continue to Email");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please enter how many additional people you would like to add.",
    );
    expect(openEmailDraft).not.toHaveBeenCalled();

    fireEvent.change(screen.getByRole("spinbutton"), { target: { value: "2" } });
    submitForm("Continue to Email");

    expect(screen.getByRole("status")).toHaveTextContent("Your email draft is ready");
    expect(openEmailDraft).toHaveBeenCalledOnce();
    const draft = openEmailDraft.mock.calls[0]?.[0] ?? "";
    expect(getDraftBody(draft)).toContain("Service selected: Makeup & Hair Up ($220)");
    expect(getDraftBody(draft)).toContain("Additional people: 2");
  });

  it("opens a self-makeup class email with the selected lesson", () => {
    const openEmailDraft = mockEmailHandoff();
    render(<BookingForm config={classConfig} />);
    fillBookingContactDetails();
    fireEvent.change(screen.getByRole("combobox", { name: "Which service would you like?" }), {
      target: { value: "1-on-1 Masterclass (2.5 hrs - $250)" },
    });
    fireEvent.change(screen.getByPlaceholderText("e.g. everyday looks, eye makeup, contouring…"), {
      target: { value: "Everyday eye makeup" },
    });
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);

    submitForm("Continue to Email");

    expect(screen.getByRole("status")).toHaveTextContent("Your email draft is ready");
    expect(openEmailDraft).toHaveBeenCalledOnce();
    const draft = openEmailDraft.mock.calls[0]?.[0] ?? "";
    expect(getDraftBody(draft)).toContain("Service selected: 1-on-1 Masterclass (2.5 hrs - $250)");
    expect(getDraftBody(draft)).toContain("Skills to learn: Everyday eye makeup");
  });
});
