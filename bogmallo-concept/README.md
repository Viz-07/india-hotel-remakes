# Bogmallo Beach Resort: "Landed. Now what?"

An independent design proposal. Not the official website of Bogmallo Beach Resort, which is https://www.bogmallobeachresort.com/. The page is marked noindex and takes no bookings or guest details.

## Story
The hotel is barely 10 minutes from Dabolim's terminal and has been open since 1978. So the page is a split-flap board. The visitor sets a landing time and the board turns to show what still fits that day. Each row opens in place. "Everything here" lists all plans.

## Run
`npm start`, or serve `public/` with any static server. There is no build step.
Add `?land=2330` to the address to open at a given landing time.

## Deploy
Publish the `public/` folder on any static host. All paths are relative.

## How the times work
- 45 minutes from landing to leaving the airport is our assumption. The drive is 10 minutes, the hotel's own figure.
- Plans are placed by daylight (06:30 to 18:30) and mealtimes. They are suggestions, not opening hours. Edit `DAY1`, `DAY2` and `FIRST` in `public/app.js`.

## Provenance
Facts come from the hotel's website. Photos are listed in `PHOTO_SOURCES.md`. No reviews, prices or opening hours are shown.
