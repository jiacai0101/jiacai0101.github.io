{% if locale.language == "mandarin_chinese" %}
{% if not entry.date_and_location_column.strip() %}
#block(
  breakable: false,
  width: 100%,
  above: 0.28cm,
  below: 0.20cm,
  {
    set text(size: 12.0pt, fill: zh-black)
    par(leading: 0.96em, justify: false)[{{ entry.name }}]
  },
)
{% else %}
#block(
  breakable: false,
  width: 100%,
  above: 0pt,
  below: 0.40cm,
  {
    set text(size: 12.0pt, fill: zh-black)
    grid(
      columns: (14.5pt, 1fr, auto),
      column-gutter: (0pt, 10pt),
      align: (left + top, left + top, right + top),
      [#zh-arrow()],
      [
        #set par(leading: 0.78em, spacing: 0.35em, justify: false)
        {{ entry.name }}
{% if entry.summary is defined and entry.summary %}
        #v(0.16cm)
        {{ entry.summary }}
{% endif %}
      ],
      [{{ entry.date }}],
    )
  },
)
{% endif %}
{% else %}
{% if not design.entries.short_second_row %}
{% set first_row_lines = entry.date_and_location_column.splitlines()|length %}
{% if first_row_lines == 0 %} {% set first_row_lines = 1 %} {% endif %}
{% else %}
{% set first_row_lines = entry.main_column.splitlines()|length %}
{% endif %}
#regular-entry(
  [
{% for line in entry.main_column.splitlines()[:first_row_lines] %}
    {{ line|indent(4) }}

{% endfor %}
  ],
  [
{% for line in entry.date_and_location_column.splitlines() %}
    {{ line|indent(4) }}

{% endfor %}
  ],
{% if not design.entries.short_second_row %}
  main-column-second-row: [
{% for line in entry.main_column.splitlines()[first_row_lines:] %}
    {{ line|indent(4) }}

{% endfor %}
  ],
{% endif %}
)
{% endif %}
