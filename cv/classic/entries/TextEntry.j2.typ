{% if locale.language == "mandarin_chinese" %}
{% if "座右铭" in entry %}
#block(
  width: 100%,
  above: 0pt,
  below: 0pt,
  {
    set text(size: 12.0pt, fill: zh-black)
    par(leading: 1.06em, justify: true)[{{entry}}]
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
{{entry}}
{% endif %}
