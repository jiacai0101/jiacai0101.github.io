{% if locale.language == "mandarin_chinese" and section_title == "个人简介" %}
{% elif locale.language == "mandarin_chinese" and "核心成果" in section_title %}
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
{% elif locale.language == "mandarin_chinese" and "代表性学术成果" in section_title %}
#zh-h2([代表性学术成果 #h(0.55em) #text(size: 8.0pt, weight: "regular", fill: zh-black)[影响因子采用2025年度JIF（2026年发布）]], above: 0.52cm, below: 0.28cm)
{% elif locale.language == "mandarin_chinese" and "教育与工作经历" in section_title %}
#zh-h2([教育与工作经历], above: 0.56cm, below: 0.30cm)
{% elif locale.language == "mandarin_chinese" and "第一" in section_title and "12" in section_title %}
=== 其他详细资料
#zh-h2([论文成果], above: 0.08cm, below: 0.26cm)
#block(above: 0pt, below: 0.34cm)[
  #text(size: 10.0pt, weight: "bold", fill: zh-muted-rgb)[第一/共同第一作者论文（12篇）| \*表示共同第一作者，本人姓名加粗，此处仅列举一作文章。]
]
{% elif locale.language == "mandarin_chinese" and "人才计划" in section_title %}
=== __break__
#zh-h2([{{section_title}}], above: 0pt, below: 0.34cm)
{% elif locale.language == "mandarin_chinese" %}
#zh-h2([{{section_title}}], above: 0.62cm, below: 0.34cm)
{% else %}
== {{section_title}}
{% if entry_type in ["ReversedNumberedEntry"] %}

#reversed-numbered-entries(
  [
{% endif %}
{% endif %}
