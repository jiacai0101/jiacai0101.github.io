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
#block(above: 0pt, below: 0.24cm, width: 100%, breakable: false)[
  #grid(
    columns: (1fr, auto),
    column-gutter: 0.36cm,
    align: (left + bottom, right + bottom),
    [
      #set par(leading: 0.45em, justify: false)
      #block(above: 0pt, below: 12pt)[
        #text(size: 20.5pt, weight: "bold", fill: cv-black)[{{ cv.name }}]#h(0.48em)#text(size: 9.6pt, weight: "bold", fill: cv-black)[|]#h(0.36em)#text(size: 9.6pt, fill: cv-black)[Postdoctoral Researcher, HKBU]#h(0.38em)#text(size: 9.6pt, weight: "bold", fill: cv-black)[|]#h(0.36em)#text(size: 9.6pt, fill: cv-black)[#strong[Focus:] AI & Drug Discovery]
      ]
      #block(above: 0pt, below: 15pt)[
        #text(size: 9.3pt, fill: cv-black)[#strong[Email:] {% for em in cv.email %}{% if not loop.first %} / {% endif %}#link("mailto:{{ em }}")[#text(fill: cv-black)[{{ em|replace("@", "\\@") }}]]{% endfor %}{% for sn in cv.social_networks %}#h(0.34em)#strong[|]#h(0.34em){% if sn.network == "Google Scholar" %}#link("https://scholar.google.com/citations?user={{ sn.username }}")[#text(fill: cv-blue-rgb)[Google Scholar]]{% elif sn.network == "ORCID" %}#link("https://orcid.org/{{ sn.username }}")[#text(fill: cv-blue-rgb)[ORCID]]{% elif sn.network == "GitHub" %}#link("https://github.com/{{ sn.username }}")[#text(fill: cv-blue-rgb)[GitHub]]{% else %}{{ sn.network }}{% endif %}{% endfor %}]
      ]
      #block(above: 0pt, below: 0pt)[
        #text(size: 12.4pt, weight: "bold", fill: cv-black)[Profile]#h(0.55em)#text(size: 8.6pt, fill: cv-black)[Homepage: #underline(offset: 1.5pt, stroke: 0.65pt + cv-black)[#link("{{ cv.website }}")[#text(fill: cv-black)[{{ cv.website }}]]]]
      ]
    ],
    [
      {% if cv.photo %}
      #image("{{ cv.photo.name }}", width: {{ design.header.photo_width }})
      {% endif %}
    ],
  )
  #v(4pt)
  #cv-rule()
]
{% endif %}
