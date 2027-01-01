# HOMEPAGE for @KJYOUNG
## Available Scripts
- Use Node.js 20.3+ and run `yarn install` to install the development tools, including Sharp.
- `yarn start` for localhost playing.   
- `yarn deploy` for gh-pages deployment.   

## Maintaining the gallery
1. Add the original photo to `public/gallery/<COUNTRY>/`. A name such as `20230221_Venice25.jpg` supplies the date and city for the caption and map.
2. Add its URL and descriptive `alt` text to the corresponding array in `src/DATA/Gallery_URL.tsx`. Optional fields include `title`, `subtitle`, `description` and a Google Maps URL in `location`. An album appears when its first photo is added. Set `cover` to a filename to feature a particular photo.
3. Starting or building the site generates 240, 768 and 1440 px WebP previews. Run `yarn gallery:previews` after adding photos with the dev server open. Git ignores the generated files under `public/gallery/previews/`.

## Publications
In `src/pages/publications/PublicationContents.tsx`, edit `selectedPublications` to choose the papers and their order on the home page. The full archive uses `publications`. Use `imgURL` for the preview and `imgModalURL` for a single enlarged figure. Set `methodFigures` to open multiple captioned figures from the thumbnail.

FoveaNav uses the [architecture diagram](https://foveanav.github.io/assets/figures/fig2_foveanav.webp) for both the preview and the first enlarged figure. The second figure shows the [gaze sequence](https://foveanav.github.io/assets/figures/fig13_saccade.webp).

The IROS 2024 percentage compares the [four papers in session TuAT2](https://www.proceedings.com/content/077/077922webtoc.pdf#page=40) with [all 1,587 accepted conference papers](https://www.omron.com/global/en/news/2024/10/c1011.html). The size of the award's eligible pool is unknown.

## ABOUT
- Entrypoint @ `index.tsx`   
- Main Router @ `App.tsx`   

## Miscellaneous
Gallery Font : Helvetica. Bold. 24pt. (After the France 19th; Fracne 1-18's fonts may be 'Preview' app default font).

## Update Notes
2023.03.02. Remove the Navigation stuff. Introduce Redux. "Gallery".   
2023.03.03. Gallery Contents Prepared.   
2023.03.04. Custom Image Slider Draft Completed.   
2023.03.05. Mobile Design.   
2023.03.06. Custom ImageDiv Slider Draft Completed. Header Mode Selector.   
2023.03.07. LinkSpan.   
2023.03.31. Custom Checkbox.   
2024.08.19. **Many Things were Updated** Google Drive Assets. IROS, ICRA Paper Homepages. LLM Hackathon. Last Update Checker.   
2024.09.03. Test environment for mobile deployment is ready.   
2025.01.06. Clean Code, IROS2024 Update, InPrep Publication Mocking, Image Modal Improved, ICRAW Image Improved
2025.02.01. IROS2024 Bibtext Update.
2025.04.30. Google Analytics Added (`yarn add react-ga4`)
2025.08.28. Publications width increase. E2-BKI construction started. Refactoring may be started.
2025.08.30. Width Error Fixed (occurred on 08.28), Publication Div Align
2025.09.24. ReactMarkdown.
2026.01.09. CV Update, E2-BKI Accepted, Short video Updated   
2026.02.23. Header Update, Clean Code Start    
2026.03.07. **Design Updates**: Footer, Header, Portrait, Gallery, Publications, Image Modal & Sliders + Router Cleaning   
2026.03.08. **Design Updates**: Projects, Research Interests, Portrait Modal + Main Tab Width for mobile   
2026.03.30. Update UMich Status + Reveal Email
2026.09.04. Update my status (UMich)
2027.01.01. Added FoveaNav, refreshed the publication list and introduced responsive travel albums.
