{% if not entry.date_and_location_column.strip() %}
#block(
  breakable: false,
  width: 100%,
  above: {% if locale.language == "mandarin_chinese" %}0.28cm{% else %}0.28cm{% endif %},
  below: {% if locale.language == "mandarin_chinese" %}0.20cm{% else %}0.22cm{% endif %},
  {
    set text(size: {% if locale.language == "mandarin_chinese" %}12.0pt{% else %}11.0pt{% endif %}, fill: cv-black)
    par(leading: {% if locale.language == "mandarin_chinese" %}0.96em{% else %}0.86em{% endif %}, justify: {% if locale.language == "mandarin_chinese" %}false{% else %}true{% endif %})[{{ entry.name }}]
  },
)
{% else %}
#block(
  breakable: false,
  width: 100%,
  above: 0pt,
  below: {% if locale.language == "mandarin_chinese" %}0.34cm{% else %}0.36cm{% endif %},
  {
    set text(size: {% if locale.language == "mandarin_chinese" %}11.6pt{% else %}11.0pt{% endif %}, fill: cv-black)
    grid(
      columns: (14.5pt, 1fr, auto),
      column-gutter: (0pt, 10pt),
      align: (left + top, left + top, right + top),
      [#cv-arrow()],
      [
        #set par(leading: {% if locale.language == "mandarin_chinese" %}0.78em{% else %}0.78em{% endif %}, spacing: 0.34em, justify: false)
        {{ entry.name }}
{% if entry.summary is defined and entry.summary %}
        #v(0.14cm)
        {{ entry.summary }}
{% endif %}
      ],
      [{{ entry.date }}],
    )
  },
)
{% endif %}
