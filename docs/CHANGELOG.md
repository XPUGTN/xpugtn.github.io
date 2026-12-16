# Changelog

The raw commit trail from `git log`, newest first, grouped by date.

## 2026-12-16

- `060cc03` feat(favicon): ✨ use the Nuxt mark in the theme's coral

## 2026-12-14

- `1ebc9e9` feat(theme): ✨ soften the orange of the light section grounds
- `62736e4` feat(theme): ✨ deepen the orange of the light section grounds
- `7dbd3b3` feat(theme): ✨ tighten the space under the section titles
- `b9a2f71` feat(proposals): ✨ ask a question in the proposal heading
- `fc77683` fix(theme): 🐛 restore the card hover ground
- `d745647` feat(footer): ✨ add a stripe with the logo colors
- `5993bd2` feat(theme): ✨ accent cards and headings with the logo colors
- `1647433` feat(theme): ✨ use white cards and warm section grounds
- `f26a13d` refactor(components): ♻️ rename the logo peaks for use outside the home
- `7aeca9a` feat(landing): ✨ mark the sections with the logo peaks
- `250d447` feat(landing): ✨ use the logo orange for the calendar button
- `98c8037` feat(landing): ✨ color the mountains with an alpenglow
- `fdf27f6` fix(landing): 🐛 honor the winter parameter on the prerendered home

## 2026-12-11

- `59d8d32` refactor(home): 🔥 remove the organizers section and its data
- `7a7f9e0` refactor(proposals): ♻️ use UPageCard for the proposal panel
- `14e566a` refactor(home): ♻️ use UColorModeImage for the themed host logos
- `a887e9d` refactor(speakers): ♻️ use UUser for the speaker card heading
- `6958b07` feat(events): ✨ show the speakers of an event with their avatar
- `112000b` refactor(footer): ♻️ use UFooterColumns for the link columns
- `8b87a7e` refactor(proposals): 🔥 drop the proposal formats alias
- `0a6460b` refactor(events): ♻️ rename the format styles util apart from the shared formats
- `fc378b3` feat(home): ✨ add light host logos for the dark theme
- `188b9fb` feat(home): ✨ show the organizers with large avatars
- `438dcf1` feat(home): ✨ use dark host logos in the light theme
- `760702e` feat(home): ✨ show the hosts as logos with a caption
- `83ec8ab` docs(backlog): 📝 drop the materials, checkout, hosts and community items
- `288b8cb` feat(home): ✨ list the organizers in the community section
- `a5a6e4d` feat(home): ✨ add the community section
- `3f9592d` feat(home): ✨ add the hosts section
- `f9a7064` feat(events): ✨ open the Luma checkout on upcoming events
- `3e8a809` feat(events): ✨ add slides, recording and photos after the event
- `3b6f818` docs(todo): 📝 drop the verified tab label check
- `746abfa` docs(todo): 📝 replace the footer check with the tab label check
- `0358e08` fix(a11y): 🐛 give the format tab containers a group role for their label
- `9729e1d` docs(todo): 📝 close the code quality audit
- `ca911a4` chore(test): 🔧 drop the missing server folder from coverage
- `69120d8` refactor(icons): 🔥 drop the four unused icons
- `d19f4f6` refactor(theme): ♻️ build the color tuple without a cast
- `ff119be` fix(events): 🐛 skip the card lean on a box with no size
- `3e8c13d` refactor(footer): ♻️ use UButton for the footer links
- `55ab45f` fix(footer): 🐛 compute the copyright year after mount
- `6c7d06d` fix(speakers): 🐛 hide the talks heading when a speaker has none
- `ec0decb` fix(proposals): 🐛 read the abstract minimum from its constant
- `ccaba14` fix(a11y): 🐛 name the format tablists and make the card cover decorative
- `17caace` fix(calendar): 🐛 fold ICS lines at 75 octets
- `a7b9526` fix(events): 🐛 accept null optional fields in the calendar and filters
- `cb98bfb` refactor(events): ♻️ declare the event formats once
- `afb3142` refactor(version-badge): ♻️ use the shared time formatters
- `309c928` docs(todo): 📝 add the unused-code observations
- `5ce521b` docs(ci): 📝 record the main-only workflow
- `a7dbdef` docs(todo): 📝 drop the fixed pointer cursor item
- `4a7dde2` fix(theme): 🐛 add the pointer cursor to tab triggers and menu items
- `650f0bc` docs(todo): 📝 record the code quality audit findings
- `2016a36` fix(icon): 🐛 change icon to mic-vocal for speakers
- `a2c0ab2` docs: 📝 record the trailing-slash check on the live site
- `8d7e1c6` docs(backlog): 📝 drop the venue doubt: Spazio Giovani and Spazio Contentissimo are two places
- `cf0b677` docs(backlog): 📝 take the speaker photos from the organizers, not LinkedIn
- `27b038b` chore(setup): 🔧 drop the workerd build permission left from the Cloudflare deploy
- `c868023` docs: 📝 describe XPUG Trento instead of the template, with the decisions, the backlog and one doc per concern
- `c9c6e69` feat(seo): ✨ serve the pages without a trailing slash on GitHub Pages
- `78b4614` feat(theme): ✨ show the inactive header links in the main text colour instead of the dimmed grey
- `c927fe3` feat(events): ✨ round all four corners of the card covers
- `0a6c511` fix(layout): 🐛 keep the event covers in the page while the theme changes
- `5a952db` docs(readme): 📝 drop the Cloudflare and Wrangler deploy, describe GitHub Pages instead
- `bcb14eb` feat(layout): ✨ add Eventi, Speaker and Proponi un talk links to the centre of the header
- `0d8e3f4` feat(theme): ✨ show the unselected tabs in the main text colour instead of the muted grey
- `044e8bb` feat(layout): ✨ switch the theme with the circle that opens from the click
- `4fd24e0` fix(home): 🐛 make the hero subtitle readable over the mountains
- `0e201ac` refactor(pages): ♻️ split the home and the event page into components
- `aa19718` feat(talks): ✨ add a talk proposal section above the footer, sent through the visitor's mail client
- `396c7ba` fix(home): 🐛 use Luma's star on the hero's Luma button
- `aa97b99` fix(home): 🐛 give the mountains the screen's proportions with a full-height hero, as in the Nuxt loading screen
- `5ab774c` feat(speakers): ✨ add a speakers page with a card per speaker and their talks
- `73a2652` feat(events): ✨ set the cards apart from the dark page with a darker ground
- `d3bfb72` feat(layout): ✨ compact the vertical spacing of the hero, the sections, the page headers and the footer
- `3e589f7` feat(events): ✨ make the cards teal on the white page, with a tighter body and row gap
- `d46e744` feat(events): ✨ drop the weekday from the event dates
- `7e43646` feat(events): ✨ filter the archive by a search over titles, topics and speakers, and by format
- `dafd1dd` feat(events): ✨ add the event to a calendar from its date and open the venue in Google Maps
- `cc15e1b` feat(events): ✨ show four events per row, with the latest four on the home
- `fdba9e0` feat(events): ✨ make the event cards lean and shine
- `ec24342` fix(layout): 🐛 align the footer with the page container and tidy the spacing of the event pages
- `7c493d1` feat(home): ✨ set the hero on the black of the Nuxt loading screen
- `c725631` feat(home): ✨ port the Nuxt loading screen's particle mountains into an always-dark hero
- `7d1d5a0` feat(footer): ✨ make the footer a dark band in both color modes
- `9cddadb` feat(events): ✨ add the archive page with every event, grouped by year
- `a731949` feat(content): ✨ import every event since January 2024
- `6d0bbd3` feat(events): ✨ add a format badge with a color and an icon per activity
- `a8f1648` feat(icons): ✨ use Luma's own star for the Luma links
- `692185c` feat(footer): ✨ port the landing footer with its version badge
- `e0e397a` feat(events): ✨ add the home and event pages from Nuxt Content, with the latest three events
- `580d04f` feat(theme): ✨ add the teal theme from the logo, dark by default, with the logo and Telegram in the header
- `ec9b42f` chore(setup): 🔧 adapt the template: Italian only, GitHub Pages deploy, latest packages
- `1f1a1c7` chore: 🎉 start from a project template
