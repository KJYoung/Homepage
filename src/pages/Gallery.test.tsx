import "@testing-library/jest-dom";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import Gallery from "./Gallery";
import { galleryAlbums } from "../DATA/Gallery_URL";
import { photoDetails, previewURL } from "../utils/gallery";

function Location() {
  return <output data-testid="url">{useLocation().search}</output>;
}

function openGallery(search = "") {
  const router = {
    initialEntries: [`/gallery${search}`],
    future: { v7_startTransition: true, v7_relativeSplatPath: true },
  };
  render(
    <MemoryRouter {...router}>
      <Gallery />
      <Location />
    </MemoryRouter>
  );
}

const button = (name: string) => screen.getByRole("button", { name });

beforeEach(() => {
  jest.spyOn(window, "scrollTo").mockImplementation(() => {});
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

test("the index skips empty albums and preserves other URL parameters when opening and returning", () => {
  openGallery("?category=unknown&view=travel");
  expect(screen.getAllByRole("link")).toHaveLength(galleryAlbums.length);
  expect(screen.queryByText("0 photos")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: /Italy/ }));
  expect(screen.getByTestId("url")).toHaveTextContent("category=italy&view=travel");
  fireEvent.click(screen.getByRole("link", { name: "All albums" }));
  expect(screen.getByTestId("url")).toHaveTextContent("?view=travel");
  expect(screen.getByRole("link", { name: /Italy/ })).toHaveFocus();
});

test("a direct album link wraps and switching to a shorter album resets to the first photo", () => {
  openGallery("?category=france");
  fireEvent.click(button("Previous photo"));
  expect(screen.getByText("20 / 20")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox", { name: "Switch album" }), { target: { value: "swiss" } });
  expect(screen.getByText("1 / 13")).toBeInTheDocument();
  expect(screen.getByTestId("url")).toHaveTextContent("category=swiss");
  fireEvent.keyDown(window, { key: "ArrowRight" });
  expect(button("Go to photo 2")).toHaveAttribute("aria-current", "true");
  fireEvent.click(button("Go to photo 9"));
  expect(screen.getByText("9 / 13")).toBeInTheDocument();
});

test("only the current slide and small thumbnails are mounted before fullscreen", () => {
  openGallery("?category=italy");
  const urls = Array.from(document.images, img => img.getAttribute("src"));
  expect(urls.every(url => url?.endsWith(".webp"))).toBe(true);
  expect(urls.filter(url => url?.endsWith(".1440.webp"))).toHaveLength(1);
  fireEvent.click(button("Go to photo 17"));
  expect(screen.getByRole("link", { name: /Google Maps/ })).toHaveAttribute("href", expect.stringContaining("Venice"));
  expect(screen.getByText("Feb 21, 2023")).toBeInTheDocument();
});

test("slideshow respects the interval, pause and manual navigation", () => {
  jest.useFakeTimers();
  openGallery("?category=italy");
  fireEvent.change(screen.getByLabelText("Slideshow interval"), { target: { value: "3" } });
  fireEvent.click(button("Play slideshow"));
  act(() => { jest.advanceTimersByTime(2900); });
  expect(screen.getByText("1 / 17")).toBeInTheDocument();
  fireEvent.click(button("Next photo"));
  act(() => { jest.advanceTimersByTime(100); });
  expect(screen.getByText("2 / 17")).toBeInTheDocument();
  act(() => { jest.advanceTimersByTime(2900); });
  expect(screen.getByText("3 / 17")).toBeInTheDocument();
  fireEvent.click(button("Pause slideshow"));
  act(() => { jest.advanceTimersByTime(8000); });
  expect(screen.getByText("3 / 17")).toBeInTheDocument();
});

test("explicit captions and remote URLs survive missing filename metadata", () => {
  const photo = { url: "https://example.org/photo.jpg", title: "A view", location: "https://example.org/map" };
  expect(previewURL(photo, 240)).toBe(photo.url);
  expect(photoDetails(photo, "France")).toMatchObject({ title: photo.title, map: photo.location, date: undefined });
});
