import { render } from "vitest-browser-react";
import { expect, test } from "vitest";
import Car from "../Car";

test("alt text renders on image", async () => {
  const name = "Toyota Corolla";
  const src = "https://picsum.photo/200";
  const screen = render(
    <Car name={name} src={src} image={src} description="some description"/>
  );
  const img = await screen.getByRole("img");

  // tjhis is going into Chrome - grabbing stuff.
  await expect.element(img).toBeInTheDocument();
  await expect.element(img).toHaveAttribute("src", src);
  await expect.element(img).toHaveAttribute("alt", name);
});