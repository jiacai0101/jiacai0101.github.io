{% if locale.language == "mandarin_chinese" %}
#block(
  breakable: false,
  width: 100%,
  above: 0pt,
  below: 0.38cm,
  {
    set text(size: 12.0pt, fill: zh-black)
    grid(
      columns: (18pt, 1fr),
      column-gutter: 0pt,
      align: (left + top, left + top),
      [#pad(left: 4pt, top: 3.4pt)[#circle(radius: 2.2pt, fill: rgb(72, 72, 72))]],
      [#par(leading: 1.00em, justify: true)[{{entry.bullet}}]],
    )
  },
)
{% else %}
- {{entry.bullet}}
{% endif %}
