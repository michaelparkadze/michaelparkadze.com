import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const WIDTH = 1200;
const HEIGHT = 630;

/**
 * Loads the display face used on the site so social cards match it. If the font
 * cannot be fetched the card still renders, in the platform default face.
 */
async function loadFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500&display=swap",
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((res) => res.text());

    const url = css.match(/src: url\((https:\/\/[^)]+)\) format\('(?:woff2|truetype)'\)/)?.[1];
    if (!url) return null;

    return await fetch(url).then((res) => res.arrayBuffer());
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") ?? site.name).slice(0, 120);
  const font = await loadFont();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#fbfaf7",
          color: "#22201c",
          padding: "80px",
          fontFamily: font ? "Instrument Sans" : "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: title.length > 60 ? 56 : 68,
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            maxWidth: "900px",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#635f58" }}>
          {site.name}, michaelparkadze.com
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: font
        ? [{ name: "Instrument Sans", data: font, weight: 500, style: "normal" }]
        : undefined,
    },
  );
}
