# 출처와 저작권 · Sources and Copyright (NOTICE)

이 저장소(bible-writer/kjm-bible)의 자료는 아래 출처를 바탕으로 만들었습니다.
The materials in this repository (bible-writer/kjm-bible) are based on the sources listed below.

---

## 1. 한글 번역과 편집 · Korean Translation and Editing — © kjm

- 사전 항목의 한글 번역(`definition_ko`)·※ 소견·표제어 정리, 지명DB·인명DB·용어DB의 한글 내용, 앱(map.html·isbe.html)은 **kjm 의 저작물**입니다.
  The Korean translations of dictionary entries (`definition_ko`), ※ notes, headword editing, the Korean content of the place, person and term databases, and the apps (map.html, isbe.html) are **works of kjm**.
- **All rights reserved.** 허락 없이 복제·배포·게시·변형하거나 다른 곳에 옮겨 싣는 것을 금합니다.
  No copying, distribution, posting, modification or republication without permission.
- 사용 허락 문의: 저장소 관리자(bible-writer)에게 연락해 주십시오.
  For permission, please contact the repository owner (bible-writer).

## 2. 성경 본문 인용 · Bible Quotations

- 공개 파일(사전 잠금본·묵상집·지도 앱)의 번역문 안에 인용된 성경 구절은, 번역본끼리 견준 짧은 인용까지 모두 **성경전서 개역한글판(대한성서공회, 저작권 보호기간 만료 — 공개 저작물)**입니다. 사용자가 자기 기기에 다른 성경 DB를 직접 넣은 경우에만, 앱이 그 DB에서 같은 자리의 글을 꺼내 보여 줍니다(공개 파일에는 장·절·글자 위치만 있음). 그렇게 보이는 글의 저작권은 그 DB의 권리자에게 있습니다. (2026-11-01, 2026-12-07 고침)
  Bible verses quoted in the public files — including short quotations used to compare versions — are all from the **Korean Revised Version (개역한글판, 1961), Korean Bible Society — public domain**. Only when a user installs another Bible database on their own device does the app show the text at the same place from that local database (the public files contain only book/chapter/verse/character positions); that text remains under its owner's copyright.
- `bible_krv.bdb` (압축판 `bible_krv.bdb.gz`) 는 **성경전서 개역한글판 전체 본문(대한성서공회, 1961, 저작권 보호기간 만료 — 공개 저작물)**입니다. 기기에 성경 DB가 없을 때 앱이 이 파일을 받아 씁니다(map b20261114-57, 2026-11-29).
  `bible_krv.bdb` (gzip copy `bible_krv.bdb.gz`) contains the full text of the **Korean Revised Version (개역한글판, 1961, Korean Bible Society — public domain)**. The app loads it when no Bible database is on the device.
- 개역한글판 말고 다른 한국어 성경 본문은 이 저장소에 올리지 않습니다.
  No Korean Bible text other than the 개역한글판 is included in this repository.

## 3. 원문 사전 — 퍼블릭 도메인 · Source Dictionaries — Public Domain

| 자료 · Work | 파일 · File | 원저작 · Original | 전자본 · Digital source |
|---|---|---|---|
| International Standard Bible Encyclopedia | isbe_full.json (+ _1, _2, _3) | James Orr (ed.), 1915 | CrossWire SWORD ISBE module |
| Easton's Bible Dictionary | easton_full.json | M. G. Easton, 1897 | PDF original |
| Smith's Bible Dictionary | smith_full.json | William Smith | CCEL |
| Schaff's Bible Dictionary | (이 저장소에는 없음 · not in this repository) | Philip Schaff, 1880 | CCEL |
| Hitchcock's Bible Names Dictionary | hitchcock_full.json | Roswell D. Hitchcock, 1869 | 아래 4 참조 · see 4 below |
| Brown-Driver-Briggs Hebrew Lexicon | (앱 연결 · linked in app) | 1906 | openscriptures/HebrewLexicon |
| Dodson Greek Lexicon | (앱 연결 · linked in app) | Public Domain | biblicalhumanities/Dodson-Greek-Lexicon |

영문 원문은 퍼블릭 도메인입니다. 이 원문을 옮긴 한글 번역은 위 1에 따릅니다.
The English originals are in the public domain. The Korean translations of them fall under section 1.

### 3-1. 묵상집·주제·관주·비유법 원저작 — 퍼블릭 도메인 · Devotionals, Topics, References, Figures — Public Domain (2026-11-15)

| 자료 · Work | 파일 · File | 원저작 · Original |
|---|---|---|
| Morning and Evening | spurgeon_me.json | C. H. Spurgeon, 1865–68 |
| Faith's Checkbook | spurgeon_fc.json | C. H. Spurgeon, 1888 (CCEL) |
| Holy in Christ | murray_hc.json | Andrew Murray, 1887 (Project Gutenberg #26990) |
| With Christ in the School of Prayer | murray_sp.json | Andrew Murray, 1885 (CCEL) |
| Abide in Christ | murray_ab.json | Andrew Murray, 1895 (archive.org) |
| Our Daily Homily (한글 「매일의 강해」) | meyer_odh.json | F. B. Meyer, 1898, Fleming H. Revell (archive.org) — 한글 번역 © kjm (2026-12-03) |
| Daily Light on the Daily Path | bagster_dl.json | Samuel Bagster & Sons, 1875 |
| Figures of Speech Used in the Bible | bullinger_fig.json | E. W. Bullinger, 1898 |
| Nave's Topical Bible | concord_topic.json | Orville J. Nave, 1896 |
| The New Topical Text Book | concord_topic.json | R. A. Torrey, 1897 (CrossWire SWORD module) |
| Treasury of Scripture Knowledge | concord_xref.json (OpenBible.info 를 거침 · via OpenBible.info, see 4) | 19세기 · 19th century |
| Hebrew New Testament | dhnt.json | Franz Delitzsch, 1877/1902 |
| Westminster Leningrad Codex | dhnt_lex.json | 공개 · public |
| 사복음서 대조표 사건 나눔(참고만) · Gospel harmony divisions (reference only) | study_aids.json | A. T. Robertson, 1922 · W. A. Stevens & E. D. Burton, 1894 |

- 묵상집 안의 성경 구절은 개역한글판(공개 저작물)입니다. 위 2를 따릅니다.
  Bible verses inside the devotionals are from the 개역한글판 (public domain); see section 2.
- study_aids.json 의 책 소개·대조표 제목·비유와 기적 풀이·도량형 설명, concord_* 의 우리말 주제·소제목은 kjm 이 새로 쓴 것으로 위 1에 따릅니다(본문 없음, 장·절만).
  The book introductions, harmony titles, parable/miracle notes and measure notes in study_aids.json, and the Korean topics/headings in concord_*, are newly written by kjm and fall under section 1 (no Bible text, references only).

## 4. CC BY 4.0 자료 (출처 표시 의무) · CC BY 4.0 Materials (Attribution Required)

- **STEPBible TIPNR** (Tyndale House, Cambridge) — CC BY 4.0 — https://github.com/STEPBible/STEPBible-Data
- **STEPBible TBESH · TBESG** (Translators Brief lexicon of Extended Strongs for Hebrew / Greek, Tyndale House, Cambridge) — CC BY 4.0 — https://github.com/STEPBible/STEPBible-Data — `strongKo.json` 의 원어·음역·문법·영문 뜻·해설 원문 · the original-language, transliteration, grammar, English gloss and definition fields of strongKo
- **OpenBible.info Bible Geocoding Data** (좌표·사진 목록 · coordinates and photo list) — CC BY 4.0 — https://www.openbible.info/geo/
- **neuu-org/bible-dictionary-dataset** (Hitchcock 데이터셋, CCEL ThML 기반 · Hitchcock dataset based on CCEL ThML) — CC BY 4.0
- **OpenBible.info Cross References** (TSK 바탕 관주와 관련도 투표 · TSK-based cross references with relevance votes) — CC BY 4.0 — https://www.openbible.info/labs/cross-references/ — `concord_xref.json`
- **BibleData** (Brady Stephenson) — 네이브 주제 정리 · Nave's topical data, **BibleData-Commandments** (613 계명 · 613 commandments) — CC BY 4.0 — `concord_topic.json`
- **Open Scriptures Hebrew Bible (OSHB)** 형태분석 · morphology — CC BY 4.0 — https://github.com/openscriptures/morphhb — `dhnt_lex.json`

이 자료들은 원래의 CC BY 4.0 조건을 그대로 따릅니다. 이를 바탕으로 kjm 이 더한 한글 내용은 위 1에 따릅니다.
These materials remain under their original CC BY 4.0 terms. Korean content added by kjm on top of them falls under section 1.

## 4-1. 그 밖의 공개 라이선스 · Other Open Licenses (2026-11-15)

- **scrollmapper/bible_databases** — MIT License — © scrollmapper contributors — https://github.com/scrollmapper/bible_databases — `concord_xref.json` 정리에 씀 · used in building concord_xref. MIT 조건에 따라 저작권·허락 문구를 여기에 둡니다(Permission is hereby granted, free of charge, to any person obtaining a copy of this software … THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND).
- **CMU Pronouncing Dictionary** — BSD 계열 라이선스 · BSD-style license — © Carnegie Mellon University — `niv_gloss.json` 의 발음기호(ipa) · the ipa field of niv_gloss.
- **Leaflet** (BSD 2-Clause) · **Leaflet.markercluster** (MIT) · **sql.js** (MIT) · **PapaParse** (MIT) · **jsPDF** (MIT) · **pdf.js** (Apache 2.0) · **SheetJS Community Edition** (Apache 2.0) — 앱이 CDN에서 불러 씀 · loaded from CDN by the app.
- 글꼴 · Fonts: Noto Sans KR · Noto Serif KR · Noto Serif Hebrew · Gowun Batang (Google Fonts, SIL Open Font License 1.1).
- 지도 바탕 · Base maps (2026-11-29):
  - 일반·연한·밤 지도: © OpenStreetMap contributors (ODbL) — 앱 지도 오른쪽 아래에 표시 · shown at the bottom right of the map.
  - 지형도: Map data © OpenStreetMap contributors, SRTM · Map style © OpenTopoMap (CC BY-SA).
  - Esri 지도(위성·지형+등고선·외국 글자 없음·밤 Esri)는 **관리자 모드에서만** 씁니다(공개 화면에는 나오지 않음). Esri basemaps are used **only in admin mode** and are not shown in the public app: Esri, Maxar, Earthstar Geographics, HERE, Garmin, © OpenStreetMap contributors, and the GIS User Community.

### 4-1-1. 앱에 들어 있는 영어·히브리어 성경 — 공개 저작물 · Built-in English and Hebrew Bibles — Public Domain (2026-11-29)

- KJV (1769) · ASV (1901) · YLT (1898) · WEB (World English Bible) · BSB (Berean Standard Bible, 2023년부터 공개 저작물 · public domain since 2023) · 델리치 히브리어 신약 · Delitzsch Hebrew New Testament (1877/1902).
- 개역한글판 말고 다른 한국어 역본은 앱에 들어 있지 않으며, 사용자가 자기 기기에 넣은 DB만 읽습니다(아래 4-2).
  Other Korean versions are not included; the app reads only databases users install on their own device (see 4-2).
- 앱 창 아래 출처 줄의 성경 인용 표기는 공개 파일 기준 「개역한글판(공개 저작물)」이고, 기기에 넣은 성경 DB의 글로 바꿔 보일 때만 「(그 DB 이름)판 © 대한성서공회 (이 기기의 성경 DB)」로 바뀝니다. 이름을 알 수 없으면 「이 기기의 성경 DB」로 적습니다(map b20261114-56·187).
  The credit line under app windows reads "개역한글판 (public domain)" for the public files, and switches to "(that database's name) © Korean Bible Society (this device's DB)" only when the app shows text from a Bible database installed on the user's device; if the name is unknown it reads "this device's Bible DB".

## 4-2. 상표와 역본 이름 · Trademarks and Version Names

- NIV, ESV, NASB, KJV 같은 역본 이름은 견주거나 기기 DB를 가리키려고 쓴 것입니다. `niv_idiom.json`·`niv_gloss.json` 에는 낱말·숙어와 그 뜻만 있고 **NIV 본문은 없습니다**(NIV® © Biblica, Inc.). 사용자가 자기 기기에 넣은 역본 DB만 앱에서 읽습니다.
  Version names such as NIV, ESV, NASB and KJV are used only for comparison or to refer to a user's local database. `niv_idiom.json` and `niv_gloss.json` contain words, idioms and their meanings only — **no NIV text** (NIV® © Biblica, Inc.). The app reads only Bible databases the user installs on their own device.

## 5. 지명 사진 (`photos/`) — 사진마다 따로 된 라이선스 · Place Photos — Individual Licenses

- `photos/` 의 사진은 OpenBible.info 가 Wikimedia Commons 사진과 Copernicus Sentinel-2 위성 자료로 만든 512x512 썸네일입니다(자르기·색 보정 등 가공). https://www.openbible.info/geo/
  The images in `photos/` are 512x512 thumbnails made by OpenBible.info from Wikimedia Commons photographs and Copernicus Sentinel-2 satellite data (processed: cropping, color adjustment, etc.).
- **사진은 위 1(© kjm)에 포함되지 않습니다.** 각 사진은 `photos/photos.json` 에 적힌 원래 라이선스(CC BY, CC BY-SA, CC0, 퍼블릭 도메인 등)를 따릅니다. 작성자·라이선스·원본 페이지는 `photos.json` 과 앱 지명 창의 사진 아래 줄에 있습니다.
  **The photos are not covered by section 1 (© kjm).** Each photo keeps its own original license (CC BY, CC BY-SA, CC0, public domain, etc.) as recorded in `photos/photos.json`. The author, license and original page are listed in `photos.json` and shown under each photo in the app's place window.
- CC BY-SA 사진은 가공된 썸네일도 같은 CC BY-SA 조건을 따릅니다.
  Processed thumbnails of CC BY-SA photos are shared under the same CC BY-SA terms.
- 위성 사진 · Satellite images: Contains modified Copernicus Sentinel data 2019.
- GFDL·GPL 사진과 저작권이 있는 사진은 싣지 않았습니다.
  Photos under GFDL or GPL, and copyrighted photos, are not included.

## 6. 앞으로 · Future Changes

한글 번역의 라이선스는 나중에 CC BY-NC 4.0 으로 넓힐 수 있습니다(2026-09-22 kjm). 바뀌면 이 파일에 적습니다.
The license for the Korean translations may later be broadened to CC BY-NC 4.0 (kjm, 2026-09-22). Any change will be recorded in this file.
