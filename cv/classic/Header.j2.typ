{% if locale.language == "mandarin_chinese" %}
#block(above: 0pt, below: 0.24cm, width: 100%, breakable: false)[
  #grid(
    columns: (1fr, auto),
    column-gutter: 0.36cm,
    align: (left + bottom, right + bottom),
    [
      #set par(leading: 0.45em, justify: false)
      #block(above: 0pt, below: 12pt)[
        #text(size: 21pt, weight: "bold", fill: zh-black)[{{ cv.name }}]#h(0.55em)#text(size: 10.1pt, weight: "bold", fill: zh-black)[｜]#h(0.38em)#text(size: 10.1pt, fill: zh-black)[{{ cv.headline }}]#h(0.42em)#text(size: 10.1pt, weight: "bold", fill: zh-black)[｜]#h(0.38em)#text(size: 10.1pt, fill: zh-black)[#strong[方向：]人工智能与药物研发]
      ]
      #block(above: 0pt, below: 15pt)[
        #text(size: 9.5pt, fill: zh-black)[#strong[邮箱：]{% for em in cv.email %}{% if not loop.first %} / {% endif %}#link("mailto:{{ em }}")[#text(fill: zh-black)[{{ em|replace("@", "\\@") }}]]{% endfor %}{% for sn in cv.social_networks %}#h(0.34em)#strong[｜]#h(0.34em){% if sn.network == "Google Scholar" %}#link("https://scholar.google.com/citations?user={{ sn.username }}")[#text(fill: zh-blue-rgb)[Google Scholar]]{% elif sn.network == "ORCID" %}#link("https://orcid.org/{{ sn.username }}")[#text(fill: zh-blue-rgb)[ORCID]]{% elif sn.network == "GitHub" %}#link("https://github.com/{{ sn.username }}")[#text(fill: zh-blue-rgb)[GitHub]]{% else %}{{ sn.network }}{% endif %}{% endfor %}]
      ]
      #block(above: 0pt, below: 0pt)[
        #text(size: 12.8pt, weight: "bold", fill: zh-black)[个人简介]#h(0.55em)#text(size: 8.2pt, fill: zh-black)[主页：#underline(offset: 1.5pt, stroke: 0.65pt + zh-black)[#link("{{ cv.website }}")[#text(fill: zh-black)[{{ cv.website }}]]]]
      ]
    ],
    [
      {% if cv.photo %}
      #image("{{ cv.photo.name }}", width: {{ design.header.photo_width }})
      {% endif %}
    ],
  )
  #v(4pt)
  #zh-rule()
]
{% else %}
{% macro image() %}
#pad(left: {{ design.header.photo_space_left }}, right: {{ design.header.photo_space_right }}, image("{{ cv.photo.name }}", width: {{ design.header.photo_width }}))
{% endmacro %}

{% if cv.photo %}
{% set photo = "image(\"" + cv.photo|string + "\", width: "+ design.header.photo_width + ")" %}
#grid(
{% if design.header.photo_position == "left" %}
  columns: (auto, 1fr),
{% else %}
  columns: (1fr, auto),
{% endif %}
  column-gutter: 0cm,
  align: horizon + left,
{% if design.header.photo_position == "left" %}
  [{{ image() }}],
  [
{% else %}
  [
{% endif %}
{% endif %}
{% if cv.name %}
= {{ cv.name }}
{% endif %}

{% if cv.headline %}
  #headline([{{ cv.headline }}])

{% endif %}
#connections(
{% for connection in cv._connections %}
  [{{ connection }}],
{% endfor %}
)
{% if cv.photo %}
{% if design.header.photo_position == "left" %}
  ]
)
{% else %}
  ],
  [{{ image() }}],
)
{% endif %}
{% endif %}
{% endif %}
