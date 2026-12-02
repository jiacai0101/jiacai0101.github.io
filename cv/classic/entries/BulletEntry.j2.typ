#block(
  breakable: false,
  width: 100%,
  above: 0pt,
  below: {% if locale.language == "mandarin_chinese" %}0.34cm{% else %}0.34cm{% endif %},
  {
    set text(size: {% if locale.language == "mandarin_chinese" %}11.6pt{% else %}11.0pt{% endif %}, fill: cv-black)
    grid(
      columns: (18pt, 1fr),
      column-gutter: 0pt,
      align: (left + top, left + top),
      [#pad(left: 4pt, top: 3.4pt)[#circle(radius: 2.2pt, fill: rgb(72, 72, 72))]],
      [#par(leading: {% if locale.language == "mandarin_chinese" %}0.96em{% else %}0.86em{% endif %}, justify: true)[{{entry.bullet}}]],
    )
  },
)
