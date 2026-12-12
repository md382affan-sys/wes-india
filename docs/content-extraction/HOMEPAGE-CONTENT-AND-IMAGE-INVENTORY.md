# WES Homepage Content and Image Inventory

## Scope and source

- Source record: [`pages/1502.md`](./pages/1502.md), WordPress page ID `1502`, title `Home`.
- Source URL recorded in the page metadata: <https://www.wazireducationsociety.org/>.
- This inventory is derived only from the saved `content.rendered` HTML in `1502.md`; the live page was not accessed. After the inventory was prepared, all 15 direct image `src` assets were downloaded to `../../public/images/home/`. Responsive `srcset` alternatives and hero background images without URLs were not downloaded.
- The saved record is marked `complete`; its content SHA-256 is `f9de235b17380b1b14b40b469f44c83c852b8b15db3eb9aaea453101a0781bdc`.
- Source metadata says the page was published `2022-11-28T17:01:53` and last modified `2025-11-26T12:43:14`.

The order below follows the HTML document order. Text is transcribed from the saved record; figures that differ in separate parts of the page are preserved independently rather than reconciled.

## Page structure and content

### 1. Hero slider

The saved HTML contains five slides, in this order. The slide's full content is wrapped by its link.

1. **About "WES"**
   - Description: We are “Wazir Education Society”  (WES) group of like minded people committed to bring change through education. We want to create a society where quality education is not a privilege.
   - Button: **Who We Are**
   - Destination: <https://www.wazireducationsociety.org/who-we-are/>
   - Background image reference: `aria-label="Arif Aneek Reena With DPS Students+"`; no image URL is present in the saved HTML.
2. **Let's Make A Difference**
   - Description: “ALONE WE CAN DO SO LITTLE, TOGETHER WE CAN DO SO MUCH.”  
     Become a Volunteer today.
   - Button: **Get Involved**
   - Destination: <https://www.wazireducationsociety.org/old-contribute/contribute-in-cash/>
   - Background image reference: `aria-label="Arif-with-Students"`; no image URL is present in the saved HTML.
3. **Our Impact**
   - Description: Through our efforts, we’ve already reached "8 Schools" and Created "3 Labs/Centers" impacting around 500 students across eight schools and 400 students in after-school centers
   - Button: **Impact Stories**
   - Destination: <https://www.wazireducationsociety.org/impact-stories/>
   - Background image reference: `aria-label="unnamed (64)"`; no image URL is present in the saved HTML.
4. **Projects & Programmes**
   - Description: "CLAS (Computer Literacy At School)" To make the roots stronger we focus on primary school students. We teach computers at primary schools in a fun way. "WISE- Academy" & "GPS Adopt A School (Government Primary School)". "Dhanpuri Public School" A school to provide education
   - Button: **Our programme**
   - Destination: <https://www.wazireducationsociety.org/wes-programme/>
   - Background image reference: `aria-label="Aneek WITH Wise Students 2"`; no image URL is present in the saved HTML.
5. **Governance**
   - Description: Your gateway to transparency and insight into our organizational framework and progress.
   - Button: **Governance**
   - Destination: <https://www.wazireducationsociety.org/governance-reports/>
   - Background image reference: `aria-label="Group Pic Inter School Comp 25 NOv 2023 (1) 1"`; no image URL is present in the saved HTML.

**Slider behavior recorded in the HTML:** fade transition; autoplay enabled; autoplay speed `5000` ms; pause on hover and interaction enabled; infinite looping enabled; transition speed `500` ms. Previous and next arrow controls are present, with accessible labels “Previous slide” and “Next slide”. The carousel has the accessible label “Slides”.

### 2. Who We Are

- Heading: **Who We Are**
- Paragraph: We are a group of like minded people committed to bring change through education. We want to create a society where quality education is not a privilege. Why we committed ourselves to the path of education is because we are the product of good education. We are the lucky ones who could change our life thanks to the education we received. Without the right education, we wouldn’t be able to bring civilization any forward, rather we would be pushing it backwards.
- Button: **Read More**
- Destination: <https://www.wazireducationsociety.org/who-we-are/>

### 3. Our Impact

- Heading: **Our Impact**
- Three animated counters are in the HTML. Their configured values and labels are:
  - **Students Covered:** `600+` (`data-to-value="600"`, suffix `+`)
  - **Volunteers:** `40+` (`data-to-value="40"`, suffix `+`)
  - **Schools Covered:** `10+` (`data-to-value="10"`, suffix `+`)
- The counter's initial text node in the saved HTML is `0` before animation. The target values above are taken from the recorded `data-to-value` attributes; the initial `0` is not treated as an impact statistic.
- The hero slide separately states **"8 Schools"**, **"3 Labs/Centers"**, around **500 students across eight schools**, and **400 students in after-school centers**. These differ from the counters and are retained as separate source statements.

### 4. What Make Us Different From Others

- Heading: **What Make Us Different From Others**
- Three image-box titles, in order:
  1. **Better Education**
  2. **Empowering Girls Through Education**
  3. **Offer Free Education**
- The associated image references and their exact `alt` text are listed in the image inventory below.

### 5. Sustainable Development Goals

- Heading: **SUSTAINABLE DEVELOPMENT GOALS**
- The section contains eleven image elements. The saved HTML supplies no visible captions for most of them; exact `alt` attributes are recorded in the image inventory. Only the alt text “4 Quality Education”, “9 Industry Innovation”, and “17 Partnerships For The Goals” explicitly identify a goal in the source.

### 6. Contribution call to action

- Heading: **“Alone we can do so little, together we can do so much.”**
- Supporting text: **MAKE A DIFFERENCE TODAY**
- Button: **Contribute Now**
- Destination: <https://www.wazireducationsociety.org/contribute/>
- Image: “Together Hands” (`alt` text); URL recorded below.

## In-page links and buttons

The saved page body has seven anchor links. The five slide calls to action are `div` elements styled as buttons inside a link that wraps each slide; they are not separate `<button>` elements in the source HTML.

| Original label | Destination |
|---|---|
| Who We Are (hero slide) | <https://www.wazireducationsociety.org/who-we-are/> |
| Get Involved | <https://www.wazireducationsociety.org/old-contribute/contribute-in-cash/> |
| Impact Stories | <https://www.wazireducationsociety.org/impact-stories/> |
| Our programme | <https://www.wazireducationsociety.org/wes-programme/> |
| Governance | <https://www.wazireducationsociety.org/governance-reports/> |
| Read More | <https://www.wazireducationsociety.org/who-we-are/> |
| Contribute Now | <https://www.wazireducationsociety.org/contribute/> |

No form, text input, submit control, video element, or other in-page link is present in the saved `content.rendered` HTML. Global navigation and footer content are not included in this page-body record and are not inferred here.

The page metadata title is `Home`. The body has no `<h1>` element: slide titles are `div` elements, body section titles use `<h2>`/`<h3>`, and the Who We Are paragraph uses `<h5>`. An additional `<h5>` after that paragraph contains only a non-breaking space.

## Image and asset references present in the HTML

The record contains **15 `<img>` elements**: three feature icons, eleven images in the Sustainable Development Goals section, and one contribution image. Three feature icons each also have two responsive `srcset` variants, giving **21 distinct image URLs** in the saved HTML. These are references only; no assets were fetched.

### Feature icons

Each of these images has source dimensions `512 × 512` and a `sizes` attribute of `(max-width: 512px) 100vw, 512px`.

| Associated title | `alt` | Original `src` | Additional `srcset` URLs |
|---|---|---|---|
| Better Education | `Image` | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/image-12.png> | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/image-12-300x300.png> (300w); <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/image-12-150x150.png> (150w) |
| Empowering Girls Through Education | `Book` | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/image-13.png> | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/image-13-300x300.png> (300w); <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/image-13-150x150.png> (150w) |
| Offer Free Education | `School` | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/image-14.png> | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/image-14-300x300.png> (300w); <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/image-14-150x150.png> (150w) |

The corresponding WordPress image IDs are `4673`, `4674`, and `4675`, in the same order.

### Sustainable Development Goals images

Dimensions are the `width` and `height` attributes recorded on each image.

| `alt` | Dimensions | Image URL |
|---|---:|---|
| `1XXN7YphHpQRqsnjA7Hg2xgtu2fhR_3AdBU67zw4WDaw` | 87 × 89 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/1XXN7YphHpQRqsnjA7Hg2xgtu2fhR_3AdBU67zw4WDaw.png> |
| `18BAG3CPz4fAtn_0XmovPSkMq_yWYnzjfJykeilDOxw8` | 96 × 92 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/18BAG3CPz4fAtn_0XmovPSkMq_yWYnzjfJykeilDOxw8.png> |
| `1g1w3hz47hTOfbN36-gFAsH5-wDG--vAoyAGJhpCUx4o` | 94 × 90 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/1g1w3hz47hTOfbN36-gFAsH5-wDG-vAoyAGJhpCUx4o.png> |
| `4 Quality Education` | 95 × 95 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/1Zdp0VasBR5mKWd-UV6qqscw1QaHnxM64yvw82ZYVBOc.png> |
| `1-TEYGo2V7nlbU5Y-W8OQg3RzmzseX6islZpUT-eMhmY` | 95 × 92 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/1-TEYGo2V7nlbU5Y-W8OQg3RzmzseX6islZpUT-eMhmY.png> |
| `1sx2mesy5kbFMoDRqh1QvU6uhB8c8efry5TiQox6LCh8` | 94 × 94 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/1sx2mesy5kbFMoDRqh1QvU6uhB8c8efry5TiQox6LCh8.png> |
| `1QFGSQT6saptcpWNbnuDZueisFVgGw7ek8uAD-TZqG9k` | 94 × 94 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/1QFGSQT6saptcpWNbnuDZueisFVgGw7ek8uAD-TZqG9k.png> |
| `9 Industry Innovation` | 92 × 94 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/10E87mMNWK0sIVPAcyGgwqvU4Bw_goP89r_d7J00J6cs.png> |
| `1xxa51Qr13S97_M1YtHiWlGKDKWSc3EI1QwFrhYyO6Wg` | 83 × 91 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/1xxa51Qr13S97_M1YtHiWlGKDKWSc3EI1QwFrhYyO6Wg.png> |
| `1pH-D_KPMGbOwr--ogGeOb5Gf8c95PnIMDEWONZ64AFE` | 92 × 94 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/1pH-D_KPMGbOwr-ogGeOb5Gf8c95PnIMDEWONZ64AFE.png> |
| `17 Partnerships For The Goals` | 92 × 91 | <https://www.wazireducationsociety.org/wp-content/uploads/2024/08/15WSiSNuPfH3ZqjHQ0KcfKd0tkYce0onyemdIAOT6vtM.png> |

The corresponding WordPress image IDs, in the same order, are `4683`, `4687`, `4677`, `4684`, `4681`, `4680`, `4679`, `4685`, `4682`, `4678`, and `4686`.

### Contribution image

| `alt` | Dimensions | Image URL |
|---|---:|---|
| `Together Hands` | 96 × 96 | <https://www.wazireducationsociety.org/wp-content/uploads/2023/05/Together-Hands.png> |

The WordPress image ID is `2670`.

## Missing or unavailable information

- The five hero slide backgrounds have descriptive `aria-label` values, but their image URLs or filenames are not present in the saved page HTML. No URL is inferred from the labels.
- For the local homepage, slide 1 and slide 2 photos were matched by their saved image labels in other extracted records (`pages/6819.md` and `pages/2772.md`). Related WES images from the extracted SVC, WES Programme, and Governance pages are used for slides 3–5; these are not verified as the original slider backgrounds.
- Other containers declare a classic background in Elementor settings but contain no image URL in this record. Any background asset stored in external styles or separate page-builder data is not available here.
- Eight of the eleven Sustainable Development Goals image `alt` values are opaque identifier-like strings. Their intended goal names cannot be determined from this record alone.
- The page-body record does not include global header/navigation or footer content. This inventory therefore covers only the saved homepage body.
- The animated counters' pre-animation text is `0`; the intended counter targets are explicit in `data-to-value`. Runtime rendering was not inspected.
- No forms or videos appear in the saved HTML.
