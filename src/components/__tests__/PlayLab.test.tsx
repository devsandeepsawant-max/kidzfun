import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PlayLab } from "../PlayLab";
import { SoundProvider } from "../SoundProvider";

vi.mock("canvas-confetti", () => ({
  default: vi.fn(),
}));

function renderPlayLab() {
  return render(
    <SoundProvider>
      <PlayLab activeTab="math" onTabChange={() => {}} difficulty="sprouts" />
    </SoundProvider>
  );
}

describe("PlayLab interactive experiences", () => {
  it("renders all three Play Lab game tabs", () => {
    renderPlayLab();
    expect(screen.getByRole("tab", { name: /bubble pop math/i })).toBeInTheDocument();
    expect(
      screen.getByRole("tab", { name: /rainbow synth/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("tab", { name: /wonder flip/i })
    ).toBeInTheDocument();
  });

  it("increments star count when the correct math bubble is popped", () => {
    renderPlayLab();
    const promptEl = screen.getByTestId("math-prompt");
    const text = promptEl.textContent || "";
    const match = text.match(/(\d+)\s*\+\s*(\d+)/);
    expect(match).not.toBeNull();
    const expectedSum = Number(match![1]) + Number(match![2]);

    expect(screen.getByTestId("star-count")).toHaveTextContent("0");
    const correctBtn = screen.getByRole("button", {
      name: new RegExp(`Pop bubble ${expectedSum}$`),
    });
    fireEvent.click(correctBtn);

    expect(screen.getByTestId("star-count")).toHaveTextContent("1");
  });

  it("switches between Rainbow Synth & Stickers and Wonder Flip Cards", () => {
    let currentTab: "math" | "music" | "trivia" = "math";
    const { rerender } = render(
      <SoundProvider>
        <PlayLab
          activeTab={currentTab}
          onTabChange={(t) => {
            currentTab = t;
          }}
          difficulty="sprouts"
        />
      </SoundProvider>
    );

    rerender(
      <SoundProvider>
        <PlayLab
          activeTab="music"
          onTabChange={(t) => {
            currentTab = t;
          }}
          difficulty="sprouts"
        />
      </SoundProvider>
    );

    expect(screen.getByRole("button", { name: /^play note do$/i })).toBeInTheDocument();
    expect(screen.getByTestId("sticker-board")).toBeInTheDocument();

    rerender(
      <SoundProvider>
        <PlayLab
          activeTab="trivia"
          onTabChange={(t) => {
            currentTab = t;
          }}
          difficulty="sprouts"
        />
      </SoundProvider>
    );

    expect(
      screen.getByText(/which planet spins backwards compared to earth/i)
    ).toBeInTheDocument();
  });
});
