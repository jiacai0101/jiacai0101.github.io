{% if locale.language == "mandarin_chinese" %}
{% if "座右铭" in entry %}
#block(
  width: 100%,
  above: 0pt,
  below: 0pt,
  {
    set text(size: 11.6pt, fill: zh-black)
    par(leading: 1.02em, justify: true)[{{entry}}]
  },
)
{% else %}
#block(
  width: 100%,
  above: 0pt,
  below: 0pt,
  {
    set text(size: 11.0pt, fill: zh-black)
    par(leading: 0.96em, justify: true)[{{entry}}]
  },
)
{% endif %}
{% else %}
{% if "Guided by" in entry %}
#block(
  width: 100%,
  above: 0pt,
  below: 0pt,
  {
    set text(size: 11.0pt, fill: cv-black)
    par(leading: 0.90em, justify: true)[{{entry}}]
  },
)
{% else %}
#block(
  width: 100%,
  above: 0pt,
  below: 0pt,
  {
    set text(size: 10.3pt, fill: cv-black)
    par(leading: 0.88em, justify: true)[{{entry}}]
  },
)
{% endif %}
{% endif %}
