import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { PublicationsMain } from "./PublicationsMain";

function renderPapers(compact = false) {
  const router = {
    initialEntries: [compact ? "/" : "/Projects"],
    future: { v7_startTransition: true, v7_relativeSplatPath: true },
  };
  render(
    <MemoryRouter {...router}>
      <PublicationsMain compact={compact} />
    </MemoryRouter>
  );
}

test("the homepage features FoveaNav, E2-BKI and IROS 2024 in that order", () => {
  renderPapers(true);
  const rows = screen.getAllByRole("article");
  expect(rows).toHaveLength(3);
  const first = within(rows[0]);
  expect(first.getByText("arXiv 2026 (submitted)")).toBeVisible();
  const project = first.getByRole("link", { name: "Project" });
  expect(project).toHaveAttribute("href", "https://foveanav.github.io/");
  expect(project).toHaveAttribute("target", "_blank");
  expect(first.getByRole("link", { name: /Learning Task-Relevant Gaze/ })).toHaveAttribute("href", project.getAttribute("href"));
  expect(first.getByRole("link", { name: "Paper" })).toHaveAttribute("href", "https://arxiv.org/abs/2612.42457");
  const preview = first.getByRole("button", { name: /Open figure for Learning Task-Relevant Gaze/ });
  expect(preview).toHaveAttribute("aria-haspopup", "dialog");
  expect(within(preview).getByRole("img")).toHaveAttribute("src", expect.stringMatching(/FoveaNav-framework\.webp$/));
  expect(first.queryByRole("button", { name: "Method" })).not.toBeInTheDocument();
  expect(within(rows[1]).getByRole("link", { name: "Project" })).toHaveAttribute("href", "/Projects/E2-BKI");
  expect(within(rows[2]).getByText("IROS, 2024")).toBeVisible();
  expect(within(rows[2]).getByText("Best Cognitive Robotics Paper Finalist · 4/1,587 (0.25%)")).toBeVisible();
  expect(within(rows[2]).getByRole("link", { name: "Project" })).toHaveAttribute("href", "/Projects/Evidential-Semantic-Mapping");
  expect(screen.queryByText("ICRA Workshop, 2024")).not.toBeInTheDocument();
  expect(screen.getByText(/Equal contribution/)).toBeVisible();
});

test("preprints filter independently of published work and awards", () => {
  renderPapers();
  const filter = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  filter("Preprint");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByText(/FoveaNav learns/)).toBeVisible();
  filter("Conference");
  expect(screen.getByText(/Best Cognitive Robotics Paper Finalist/)).toBeVisible();
  expect(screen.getByText(/Equal contribution/)).toBeVisible();
  filter("All");
  expect(screen.getAllByRole("article")).toHaveLength(5);
  expect(screen.getByText("ICRA Workshop, 2024")).toBeVisible();
});
