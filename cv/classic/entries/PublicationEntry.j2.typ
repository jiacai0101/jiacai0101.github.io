{% if entry.impact is defined and entry.impact %}
#block(
  breakable: false,
  width: 100%,
  above: 0pt,
  below: {% if locale.language == "mandarin_chinese" %}0.28cm{% else %}0.38cm{% endif %},
  par(leading: {% if locale.language == "mandarin_chinese" %}0.84em{% else %}0.86em{% endif %}, justify: true)[
    #text(size: {% if locale.language == "mandarin_chinese" %}11.0pt{% else %}10.3pt{% endif %})[\[{{ entry.num }}\] {{ entry.authors|join(", ") }} {{ entry.title }} #cv-blue[{{ entry.journal }}], {{ entry.citation_meta }} #cv-amber[{{ entry.impact }}]]
  ],
)
{% else %}
#block(
  breakable: false,
  width: 100%,
  above: 0pt,
  below: {% if locale.language == "mandarin_chinese" %}0.34cm{% else %}0.46cm{% endif %},
  {
    set text(size: {% if locale.language == "mandarin_chinese" %}11.0pt{% else %}11.0pt{% endif %})
    set par(spacing: {% if locale.language == "mandarin_chinese" %}0.68em{% else %}0.68em{% endif %}, leading: {% if locale.language == "mandarin_chinese" %}0.80em{% else %}0.82em{% endif %})
    par(justify: false)[
      \[{{ entry.num }}\] {{ entry.authors|join(", ") }}
    ]
    par(first-line-indent: (amount: 1.75em, all: true), justify: true)[
      {{ entry.title }}
    ]
    par(first-line-indent: (amount: 1.75em, all: true), justify: false)[
      #cv-blue[{{ entry.journal }}], {{ entry.citation_meta }}
    ]
  },
)
{% endif %}
