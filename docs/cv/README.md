# Chengqi Shi CV

The one-page English and Chinese CVs follow the supplied reference's serif typography,
blue-gray palette, circular portrait, and narrow section-label column.

## Edit and rebuild

- Edit `chengqi-shi-cv.json` for CV content. Text supports ReportLab paragraph
  markup (`<b>`, `<i>`, and `<a href="...">`).
- Run `python3 src/build_cv.py` from the repository root, with `reportlab` and
  `Pillow` installed. The result is `output/pdf/chengqi-shi-cv.pdf`.
- For Chinese, edit `chengqi-shi-cv-zh.json` and run
  `python3 src/build_cv.py --lang zh`. The separate result is
  `output/pdf/chengqi-shi-cv-zh.pdf`.
- The Chinese version embeds macOS Songti SC Regular and Bold from `Songti.ttc`,
  with Times New Roman for English publication titles and author lists.
  Set `CV_CJK_FONT` to an alternate path to the same Songti collection if needed.
- Inspect the rendered PDF, then copy it to `asserts/CV.pdf` to update the
  homepage download.
- The script uses Times New Roman from macOS's Supplemental fonts folder.
  On other systems, set `CV_FONT_DIR` to a folder containing the four Times New
  Roman TTF files named in the script.
- The portrait uses the card's original image at `assets/badge-portrait.png`,
  cropped proportionally to fit the circular frame.

## Content sources

- Current homepage data: education, active publications, current internships,
  contact details, and awards.
- Existing CV: IAIR internship and skills, with CET-6 updated following author confirmation.
- ScaleLab start date confirmed by the author: February 2026.
- FluxVLA is credited to Flux Team. EgoLoAF and SP-HLM are listed as
  In Submission at the author's request.
- EgoLoAF's title, full author list, and links follow the project page.
- The November 2026 LingBot award follows the homepage's existing award entry.
- Chinese content follows the English CV; LingBot's Chinese award name
  (优秀奖) follows the certificate. Publication titles and author order are retained.
- No GPA, ranking, personal contribution metrics, or qualifications were inferred
  from the reference CV.

The homepage serves the reviewed copy at `asserts/CV.pdf`.
