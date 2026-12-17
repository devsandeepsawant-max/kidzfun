import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Home from "@/app/page";
import { SoundProvider } from "../SoundProvider";

vi.mock("canvas-confetti", () => ({
  default: vi.fn(),
}));

function renderHome() {
  return render(
    <SoundProvider>
      <Home />
    </SoundProvider>
  );
}

describe("KidsFun Home Page flows", () => {
  it("filters learning worlds when switching age tabs", async () => {
    renderHome();
    // Default 6-8 includes Robo-Maker Garage
    expect(screen.getByText("Robo-Maker Garage")).toBeInTheDocument();

    // Switch to 3-5 Little Sprouts (does not include Robo-Maker Garage)
    fireEvent.click(screen.getByRole("tab", { name: /3–5 years/i }));
    await waitFor(() => {
      expect(screen.queryByText("Robo-Maker Garage")).not.toBeInTheDocument();
    });
    expect(screen.getByText("Rainbow Sound Studio")).toBeInTheDocument();
  });

  it("toggles parent FAQ accordion answers", () => {
    renderHome();
    const faqButton = screen.getByRole("button", {
      name: /how do you keep screen time active and healthy/i,
    });
    expect(faqButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(faqButton);
    expect(faqButton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(/every mini-adventure lasts 3–5 minutes/i)
    ).toBeInTheDocument();
  });

  it("validates and unlocks the free explorer pass", () => {
    renderHome();
    fireEvent.click(
      screen.getByRole("button", { name: /create free explorer pass/i })
    );
    expect(
      screen.getByText(/please enter your explorer's first name/i)
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/explorer's first name/i), {
      target: { value: "Leo" },
    });
    fireEvent.change(screen.getByLabelText(/parent email/i), {
      target: { value: "parent@kidsfun.test" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /create free explorer pass/i })
    );

    expect(screen.getByText(/hooray, leo!/i)).toBeInTheDocument();
    expect(
      screen.getByText(/official kidsfun explorer badge unlocked/i)
    ).toBeInTheDocument();
  });
});

