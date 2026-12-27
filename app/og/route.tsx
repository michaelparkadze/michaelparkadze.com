import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const WIDTH = 1200;
const HEIGHT = 630;

const PAPER = "#fbfaf7";
const INK = "#22201c";
const INK_MUTED = "#635f58";
const RULE = "#e4e0d9";
const SIGNAL = "#1f4fd8";

/**
 * Loads the display face used on the site so social cards match it. If the font
 * cannot be fetched the card still renders, in the platform default face.
 */
async function loadFont(weight: 400 | 500): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@${weight}&display=swap`,
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((res) => res.text());

    const url = css.match(
      /src: url\((https:\/\/[^)]+)\) format\('(?:woff2|truetype)'\)/,
    )?.[1];
    if (!url) return null;

    return await fetch(url).then((res) => res.arrayBuffer());
  } catch {
    return null;
  }
}

/**
 * A subtitle cut to what the card has room for, which is three lines.
 *
 * Cutting at a fixed number of characters leaves the line ending mid-sentence
 * with no full stop, which reads as a card that failed to load rather than one
 * that was abridged. So if a sentence ends inside the limit the cut lands
 * there and the line is still a finished thought; otherwise it ends on a whole
 * word and the ellipsis says it was cut.
 */
function fit(text: string, limit = 150) {
  if (text.length <= limit) return text;

  const head = text.slice(0, limit);
  const sentence = Math.max(
    head.lastIndexOf(". "),
    head.lastIndexOf("? "),
    head.lastIndexOf("! "),
  );
  if (sentence > limit / 2) return head.slice(0, sentence + 1);

  const word = head.lastIndexOf(" ");
  return `${head.slice(0, word > 0 ? word : limit).trimEnd()}\u2026`;
}

/**
 * The card a link to this site unfurls into on WhatsApp, Discord, Slack and the
 * rest. It is read at about the size of a playing card, for roughly as long as
 * it takes to decide whether to tap, so it carries three things at most.
 *
 * Which three depends on the page. On a post the headline is the title and the
 * name belongs above it as a byline, the way a masthead sits over an article.
 * On the home page the title *is* the name, so a byline would print it twice
 * and the line under it is the tagline instead: who this is, not what he is
 * called again.
 *
 * `?subtitle=` overrides that line for a page that wants its own.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") ?? site.name).slice(0, 120);
  const isHome = title === site.name;
  const subtitle = fit(
    searchParams.get("subtitle") ?? (isHome ? site.tagline : ""),
  );
  const [regular, medium] = await Promise.all([loadFont(400), loadFont(500)]);
  const fonts = [
    regular && { name: "Instrument Sans", data: regular, weight: 400 as const },
    medium && { name: "Instrument Sans", data: medium, weight: 500 as const },
  ].filter((f) => f !== null && f !== undefined);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: PAPER,
          color: INK,
          padding: "72px 80px",
          fontFamily: fonts.length ? "Instrument Sans" : "sans-serif",
        }}
      >
        {/* The byline, and on the home page nothing: there the name is the
          * headline below, and printing it twice is what this card used to do. */}
        <div
          style={{
            display: "flex",
            height: 34,
            fontSize: 25,
            fontWeight: 500,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: INK_MUTED,
          }}
        >
          {isHome ? "" : site.name}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: title.length > 60 ? 62 : 76,
              fontWeight: 500,
              lineHeight: 1.12,
              letterSpacing: "-0.035em",
              maxWidth: "960px",
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                display: "flex",
                marginTop: 22,
                fontSize: 30,
                lineHeight: 1.35,
                color: INK_MUTED,
                maxWidth: "820px",
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        {/* A rule the width of the card, with the domain sitting on it, so the
          * card reads as a page from somewhere rather than text on a square.
          * The short signal-coloured segment is the same blue the site uses to
          * underline a link. */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", height: 3 }}>
            <div style={{ display: "flex", width: 96, backgroundColor: SIGNAL }} />
            <div style={{ display: "flex", flex: 1, backgroundColor: RULE }} />
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 27,
              color: INK_MUTED,
            }}
          >
            michaelparkadze.com
          </div>
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: fonts.length ? fonts : undefined,
    },
  );
}
