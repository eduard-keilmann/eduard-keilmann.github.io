---
title: "Miscellaneous"
permalink: "/miscellaneous/"
layout: page
---

I like binding books by hand, so I wrote a small tool to get the pages in the right order before printing. There is also an air-quality dashboard, a couple of games you can play in your browser, and a few things from astronomy that are easier to show than explain.

{% assign projects = site.miscellaneous | sort: "order" %}
<ul class="miscellaneous-index">
{% for project in projects %}
  <li>
    <h2><a href="{{ project.url | relative_url }}">{{ project.title | escape }}</a></h2>
    <p>{{ project.description | escape }}</p>
  </li>
{% endfor %}
</ul>
