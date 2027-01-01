# ilo Fruitful

> **toki lili pi lipu ni:** lipu ni li lipu pi kulupu, li tan nasin NTARI "P2-002". lipu suli li lipu Inli "README.md" (tenpo pi 2026-12-31). ilo sona li pali e lipu ni; kulupu li wile lukin e ona kepeken nasin "P2-002" kipisi "3.1".
>
> **Note:** This is a community rendering under NTARI policy P2-002. The authoritative document is the English original README.md (snapshot 2026-12-31). Machine-assisted draft pending community review per P2-002 section 3.1.
>
> sina lukin e pakala lon toki ni la o pona e ona: o pali e "fork" lon
> <https://github.com/NTARI-RAND/fruitful>, o pana e "pull request". pana sina
> li pona tawa mi mute.

ilo Fruitful li ilo kepeken wan pi ilo Next.js (app). o open e ona lon poki nanpa wan pi
poki lipu (repository root). nasin lupa (route) li lon `app/`; toki jan (chat) kin li lon
`app/chat/`.

lipu pana pi lipu esun (listing form) li ken kepeken lipu pi pini ala (draft); jan li awen
e ona kepeken wile toki ona (explicitly saved); ona li lon ilo pi lukin lipu taso
(browser-local). o lukin e [lipu pi pini ala pi lipu esun](docs/listing-drafts.md) tawa
nasin kepeken (usage), selo pi sona len (privacy limit), en lukin (check).

## open lon ilo nanpa sina (run locally)

o pana e ijo pi wile kepeken (dependency) lon ilo sina kepeken `npm ci`. sina wile kepeken
e ilo monsi wan (backend) la o pali e `.env.local` lon poki nanpa wan pi poki lipu, o
sitelen e nasin URL open pi lupa API pi ilo monsi ni (API base URL) lon ona.

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000
```

o kepeken nasin open pi lupa API (API base) pi ilo monsi sina; ilo monsi li wile e open
nasin (path prefix) la o pana e ona kin; o pana ala e sitelen linja lon pini
(trailing slash). nimi pi ken ante ni (variable) li jo ala e ijo la ilo pi toki wile pi
lupa API, pi kepeken sama (shared API client), en toki wile pi lipu esun pi lipu open
(home-page listing request) li kepeken `http://localhost:5000`.

o open e ilo pi pana lipu pi tenpo pali (development server) kepeken `npm run dev`. tawa
kepeken lon (production) la o pana e ijo tawa `NEXT_PUBLIC_API_URL`; ni li pini la o pali
e `npm run build`. pali ilo (build) li pana e ijo ni (value) lon insa pi kulupu lipu pi
ilo pi lukin lipu (browser bundle); tan ni la ante pi nasin URL pi ilo monsi li wile e
pali ilo sin (rebuild).

`NEXT_PUBLIC_API_KEY` li jo e ijo la ilo pi toki wile pi lupa API, pi kepeken sama, li
pana e ona sama linja sewi `X-API-Key` (header). jan kepeken pi ilo pi lukin lipu li ken
lukin e ijo tu `NEXT_PUBLIC_*`. o awen e ilo open pi ken sewi (privileged key), e ijo len
ante (secret) lon ilo pi pana lipu (server).

## lukin ilo pi toki jan lon ilo pi lukin lipu (chat browser tests)

poki lipu li kama sin lon ilo sina (fresh checkout) la o pana e ilo Chromium pi lukin
lipu, pi ilo Playwright, lon ilo sina; ni li pini la o pali e lukin ilo pi tawa lon toki
jan (chat navigation test).

```sh
npm ci
npx playwright install chromium
npm run test:chat
```

## ken lon pi ma esun (marketplace availability)

toki wile pi lipu esun li pakala la ona li pana lukin e pakala, e ken pi pali sin
(retry action), li pana lukin ala e ijo esun pi lukin taso (demo inventory). o lukin e
[kama lon en kama pona sin pi ma esun](docs/marketplace-loading.md) tawa pali ona
(behavior), toki ilo pi lukin pona (verification command), en ma pi wan ilo
(integration scope).
