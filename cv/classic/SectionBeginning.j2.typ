{% if locale.language == "mandarin_chinese" %}
{% if section_title == "个人简介" %}
{% elif "核心成果" in section_title %}
{% for sec in cv.rendercv_sections %}
{% if sec.title == section_title %}
#zh-matrix(
  "成果总结、人才计划与主要荣誉",
  (
{% for e in sec.entries %}
{% if e.column == "left" %}
    ([{{ e.label }}], [{{ e.details }}]),
{% endif %}
{% endfor %}
  ),
  "竞赛、项目、学生培养与科学服务实践",
  (
{% for e in sec.entries %}
{% if e.column == "right" %}
    ([{{ e.label }}], [{{ e.details }}]),
{% endif %}
{% endfor %}
  ),
)
{% endif %}
{% endfor %}
{% elif "代表性学术成果" in section_title %}
#zh-h2([代表性学术成果 #h(0.55em) #text(size: 8.0pt, weight: "regular", fill: zh-black)[影响因子采用2025年度JIF（2026年发布）]], above: 0.52cm, below: 0.28cm)
{% elif "教育与工作经历" in section_title %}
#zh-h2([教育与工作经历], above: 0.56cm, below: 0.30cm)
{% elif "第一" in section_title and "12" in section_title %}
=== 其他详细资料
#zh-h2([论文成果], above: 0.08cm, below: 0.26cm)
#block(above: 0pt, below: 0.34cm)[
  #text(size: 10.0pt, weight: "bold", fill: zh-muted-rgb)[第一/共同第一作者论文（12篇）| \*表示共同第一作者，本人姓名加粗，此处仅列举一作文章。]
]
{% elif "人才计划" in section_title %}
=== __break__
#zh-h2([{{section_title}}], above: 0pt, below: 0.34cm)
{% else %}
#zh-h2([{{section_title}}], above: 0.62cm, below: 0.34cm)
{% endif %}
{% else %}
{% if section_title == "Profile" %}
{% elif "Highlights" in section_title %}
{% for sec in cv.rendercv_sections %}
{% if sec.title == section_title %}
#cv-matrix(
  "Highlights, Talent Programs & Honors",
  (
{% for e in sec.entries %}
{% if e.column == "left" %}
    ([{{ e.label }}], [{{ e.details }}]),
{% endif %}
{% endfor %}
  ),
  "Competitions, Grants, Mentorship & Service",
  (
{% for e in sec.entries %}
{% if e.column == "right" %}
    ([{{ e.label }}], [{{ e.details }}]),
{% endif %}
{% endfor %}
  ),
)
{% endif %}
{% endfor %}
{% elif "Representative Publications" in section_title %}
#cv-h2([Representative Publications #h(0.5em) #text(size: 8.2pt, weight: "regular", fill: cv-black)[Impact factors based on 2025 JIF (released 2026)]], above: 0.56cm, below: 0.30cm)
{% elif "Education" in section_title and "Appointments" in section_title %}
#cv-h2([Education & Appointments], above: 0.60cm, below: 0.34cm)
{% elif "First" in section_title and "12" in section_title %}
=== Detailed Academic Record
#cv-h2([Publications], above: 0.08cm, below: 0.28cm)
#block(above: 0pt, below: 0.38cm)[
  #text(size: 10.0pt, weight: "bold", fill: cv-muted-rgb)[First / Co-First Author SCI Papers (12) | \* denotes equal contribution; author name in bold; first/co-first SCI papers listed here.]
]
{% elif "Talent Programs" in section_title %}
=== __break__
#cv-h2([{{section_title}}], above: 0pt, below: 0.36cm)
{% else %}
#cv-h2([{{section_title}}], above: 0.64cm, below: 0.34cm)
{% endif %}
{% endif %}
