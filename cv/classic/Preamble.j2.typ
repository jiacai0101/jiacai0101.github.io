// Import the rendercv function and all the refactored components
#import "@preview/rendercv:0.3.0": *

{% if locale.language == "mandarin_chinese" %}
#let zh-fonts = ("Source Han Sans SC", "Source Han Sans CN", "Noto Sans CJK SC", "Noto Sans SC", "Microsoft YaHei", "PingFang SC")
#let zh-black = rgb(0, 0, 0)
#let zh-blue-rgb = rgb(0, 74, 173)
#let zh-orange-rgb = rgb(204, 78, 0)
#let zh-red-rgb = rgb(204, 0, 0)
#let zh-muted-rgb = rgb(84, 84, 84)
#let zh-rule-color = rgb(72, 72, 72)

#set text(cjk-latin-spacing: none)

#let zh-rule() = line(
  length: 100%,
  stroke: (paint: zh-rule-color, thickness: 1.4pt, dash: (4.6pt, 1.35pt)),
)

// Top-level page breaks via level-3 headings (group-sections places headings at document root)
#show heading.where(level: 3): it => {
  pagebreak(weak: true)
  if it.body != [\_\_break\_\_] and it.body != [__break__] {
    block(above: 0pt, below: 0.28cm, width: 100%)[
      #align(center)[#text(font: zh-fonts, size: 18pt, weight: "bold", fill: zh-black)[#it.body]]
    ]
  }
}
{% endif %}

// Apply the rendercv template with custom configuration
#show: rendercv.with(
  name: "{{ cv._plain_name }}",
  title: "{{ settings.pdf_title }}",
  footer: {{ cv._footer }},
  top-note: [ {{ cv._top_note }} ],
  locale-catalog-language: "{{ locale.language_iso_639_1 }}",
  text-direction: {% if locale.is_rtl %}rtl{% else %}ltr{% endif %},
  page-size: "{{ design.page.size }}",
  page-top-margin: {{ design.page.top_margin }},
  page-bottom-margin: {{ design.page.bottom_margin }},
  page-left-margin: {{ design.page.left_margin }},
  page-right-margin: {{ design.page.right_margin }},
  page-show-footer: {{ design.page.show_footer|lower }},
  page-show-top-note: {{ design.page.show_top_note|lower }},
  colors-body: {{ design.colors.body.as_rgb() }},
  colors-name: {{ design.colors.name.as_rgb() }},
  colors-headline: {{ design.colors.headline.as_rgb() }},
  colors-connections: {{ design.colors.connections.as_rgb() }},
  colors-section-titles: {{ design.colors.section_titles.as_rgb() }},
  colors-links: {{ design.colors.links.as_rgb() }},
  colors-footer: {{ design.colors.footer.as_rgb() }},
  colors-top-note: {{ design.colors.top_note.as_rgb() }},
  typography-line-spacing: {{ design.typography.line_spacing }},
  typography-alignment: "{{ design.typography.alignment }}",
  typography-date-and-location-column-alignment: {{ design.typography.date_and_location_column_alignment }},
{% if locale.language == "mandarin_chinese" %}
  typography-font-family-body: zh-fonts,
  typography-font-family-name: zh-fonts,
  typography-font-family-headline: zh-fonts,
  typography-font-family-connections: zh-fonts,
  typography-font-family-section-titles: zh-fonts,
{% else %}
  typography-font-family-body: "{{ design.typography.font_family.body }}",
  typography-font-family-name: "{{ design.typography.font_family.name }}",
  typography-font-family-headline: "{{ design.typography.font_family.headline }}",
  typography-font-family-connections: "{{ design.typography.font_family.connections }}",
  typography-font-family-section-titles: "{{ design.typography.font_family.section_titles }}",
{% endif %}
  typography-font-size-body: {{ design.typography.font_size.body }},
  typography-font-size-name: {{ design.typography.font_size.name }},
  typography-font-size-headline: {{ design.typography.font_size.headline }},
  typography-font-size-connections: {{ design.typography.font_size.connections }},
  typography-font-size-section-titles: {{ design.typography.font_size.section_titles }},
  typography-small-caps-name: {{ design.typography.small_caps.name|lower }},
  typography-small-caps-headline: {{ design.typography.small_caps.headline|lower }},
  typography-small-caps-connections: {{ design.typography.small_caps.connections|lower }},
  typography-small-caps-section-titles: {{ design.typography.small_caps.section_titles|lower }},
  typography-bold-name: {{ design.typography.bold.name|lower }},
  typography-bold-headline: {{ design.typography.bold.headline|lower }},
  typography-bold-connections: {{ design.typography.bold.connections|lower }},
  typography-bold-section-titles: {{ design.typography.bold.section_titles|lower }},
  links-underline: {{ design.links.underline|lower }},
  links-show-external-link-icon: {{ design.links.show_external_link_icon|lower }},
  header-alignment: {{ design.header.alignment }},
  header-photo-width: {{ design.header.photo_width }},
  header-space-below-name: {{ design.header.space_below_name }},
  header-space-below-headline: {{ design.header.space_below_headline }},
  header-space-below-connections: {{ design.header.space_below_connections }},
  header-connections-hyperlink: {{ design.header.connections.hyperlink|lower }},
  header-connections-show-icons: {{ design.header.connections.show_icons|lower }},
  header-connections-display-urls-instead-of-usernames: {{ design.header.connections.display_urls_instead_of_usernames|lower }},
  header-connections-separator: "{{ design.header.connections.separator }}",
  header-connections-space-between-connections: {{ design.header.connections.space_between_connections }},
  section-titles-type: "{{ design.section_titles.type }}",
  section-titles-line-thickness: {{ design.section_titles.line_thickness }},
  section-titles-space-above: {{ design.section_titles.space_above }},
  section-titles-space-below: {{ design.section_titles.space_below }},
  sections-allow-page-break: {{ design.sections.allow_page_break|lower }},
  sections-space-between-text-based-entries: {{ design.sections.space_between_text_based_entries }},
  sections-space-between-regular-entries: {{ design.sections.space_between_regular_entries }},
  entries-date-and-location-width: {{ design.entries.date_and_location_width }},
  entries-side-space: {{ design.entries.side_space }},
  entries-space-between-columns: {{ design.entries.space_between_columns }},
  entries-allow-page-break: {{ design.entries.allow_page_break|lower }},
  entries-short-second-row: {{ design.entries.short_second_row|lower }},
  entries-degree-width: {{ design.entries.degree_width }},
  entries-summary-space-left: {{ design.entries.summary.space_left }},
  entries-summary-space-above: {{ design.entries.summary.space_above }},
  entries-highlights-bullet: {% if design.entries.highlights.bullet == "●" %} text(13pt, [•], baseline: -0.6pt) {% else %} "{{ design.entries.highlights.bullet }}" {% endif %},
  entries-highlights-nested-bullet: {% if design.entries.highlights.nested_bullet == "●" %} text(13pt, [•], baseline: -0.6pt) {% else %} "{{ design.entries.highlights.nested_bullet }}" {% endif %},
  entries-highlights-space-left: {{ design.entries.highlights.space_left }},
  entries-highlights-space-above: {{ design.entries.highlights.space_above }},
  entries-highlights-space-between-items: {{ design.entries.highlights.space_between_items }},
  entries-highlights-space-between-bullet-and-text: {{ design.entries.highlights.space_between_bullet_and_text }},
  date: datetime(
    year: {{ settings._resolved_current_date.year }},
    month: {{ settings._resolved_current_date.month }},
    day: {{ settings._resolved_current_date.day }},
  ),
)
{% if locale.language == "mandarin_chinese" %}

// Exact section heading + dashed divider matching original CV (no #set/#show after rendercv.with)
#let zh-h2(body, above: 0.46cm, below: 0.24cm) = block(
  above: above,
  below: below,
  sticky: true,
  width: 100%,
  stack(
    dir: ttb,
    spacing: 4pt,
    text(font: zh-fonts, size: 12.8pt, weight: "bold", fill: zh-black)[#body],
    zh-rule(),
  ),
)

// Academic accent helpers matching exact measured RGB palette of original CV
#let zh-blue(body) = text(fill: zh-blue-rgb, weight: "bold", body)
#let zh-amber(body) = text(fill: zh-orange-rgb, weight: "bold", body)
#let zh-crimson(body) = text(fill: zh-red-rgb, weight: "bold", body)
#let zh-u(body) = box(underline(offset: 1.9pt, stroke: 0.75pt + zh-blue-rgb, evade: false, text(fill: zh-blue-rgb, weight: "bold", body)))
#let zh-me(body) = underline(offset: 1.8pt, stroke: 0.75pt + zh-black, evade: false, strong(body))
#let zh-star() = [\*]
#let zh-arrow() = pad(
  top: 2.2pt,
  polygon(
    fill: rgb(65, 65, 65),
    (0pt, 0pt),
    (7.4pt, 3.7pt),
    (0pt, 7.4pt),
    (2.2pt, 3.7pt),
  ),
)

#let zh-edu-right(d, loc) = grid(
  columns: (1fr, 2.05cm),
  column-gutter: 0.24cm,
  align: (right + top, right + top),
  [#d], [#loc],
)

#let zh-summary-table(title, rows, cols: (1fr, auto), val-align: right, key-size: 10.5pt, val-size: 10.5pt) = {
  block(
    width: 100%,
    breakable: false,
    spacing: 0pt,
    {
      stack(
        dir: ttb,
        spacing: 4pt,
        text(size: 12.6pt, weight: "bold", fill: zh-black)[#title],
        zh-rule(),
      )
      v(7pt)
      set par(leading: 0.62em, justify: false)
      grid(
        columns: cols,
        column-gutter: 5pt,
        row-gutter: 10pt,
        align: (left + top, val-align + top),
        ..rows.map(((k, v)) => (
          text(size: key-size, fill: zh-black)[#k],
          text(size: val-size, fill: zh-black)[#v],
        )).flatten(),
      )
    },
  )
}

#let zh-matrix(left-title, left-rows, right-title, right-rows) = {
  block(above: 0.54cm, below: 0.18cm, width: 100%, breakable: false)[
    #grid(
      columns: (0.98fr, 1.02fr),
      column-gutter: 0.44cm,
      align: top,
      zh-summary-table(left-title, left-rows, cols: (1fr, auto), val-align: right, key-size: 10.4pt, val-size: 10.4pt),
      zh-summary-table(right-title, right-rows, cols: (auto, 1fr), val-align: left, key-size: 10.4pt, val-size: 9.6pt),
    )
  ]
}
{% endif %}
