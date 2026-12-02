{% if locale.language == "mandarin_chinese" %}
{% if entry.impact is defined and entry.impact %}
#block(
  breakable: false,
  width: 100%,
  above: 0pt,
  below: 0.28cm,
  par(leading: 0.84em, justify: true)[
    #text(size: 11.0pt)[\[{{ entry.num }}\] {{ entry.authors|join(", ") }} {{ entry.title }} #zh-blue[{{ entry.journal }}], {{ entry.citation_meta }} #zh-amber[{{ entry.impact }}]]
  ],
)
{% else %}
#block(
  breakable: false,
  width: 100%,
  above: 0pt,
  below: 0.34cm,
  {
    set text(size: 11.0pt)
    set par(spacing: 0.68em, leading: 0.80em)
    par(justify: false)[
      \[{{ entry.num }}\] {{ entry.authors|join(", ") }}
    ]
    par(first-line-indent: (amount: 1.75em, all: true), justify: true)[
      {{ entry.title }}
    ]
    par(first-line-indent: (amount: 1.75em, all: true), justify: false)[
      #zh-blue[{{ entry.journal }}], {{ entry.citation_meta }}
    ]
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
