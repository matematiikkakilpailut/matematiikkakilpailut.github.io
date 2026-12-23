---
layout: page
title: Iranin geometriakilpailu – IGO
url: /IGO/
eleventyNavigation:
  title: IGO
  parentKey: /kilpailut/
description: >-
  IGO on kansainvälinen geometriakilpailu, jossa on neljä sarjaa 7.-luokkalaisista lukiolaisiin.
  Suomi osallistui kilpailuun joinakin vuosina. Sivulla on aiempien kilpailujen tehtäviä,
  ratkaisuja ja Suomen tuloksia.
---

## Yleistä

Suomi osallistui Iranin geometriakilpailuun joinakin vuosina. Tälle sivulle on
koottu näiden vuosien tehtävät, ratkaisut ja tulokset.

[Iranin geometriakilpailu](https://igo-official.com/?lang=en) on nimensä
mukaisesti geometrian taitojen mittelö. Kilpailu järjestettiin ensimmäisen
kerran vuonna 2014, ja Suomi on ottanut osaa joinakin vuosina.

Iranin geometriakilpailussa on tarjolla on neljä sarjaa: perustaso 7.-ja 8.-luokkalaisille, keskitaso 9.-luokkalaisille ja lukion ensimmäisen vuoden oppilaille, vaativa taso lukion 2. ja 3. luokan oppilaille sekä avoin sarja. Kilpailu tarjoaakin etenkin nuorimmille kilpailijoille hyvän mahdollisuuden ensimmäisiin kosketuksiin kansainvälisiin kilpailuihin. Kukin osallistujamaa voi osallistua kilpailuun niin monella kilpailijalla kuin haluaa, mutta vain neljä kilpailijaa/sarja otetaan huomioon virallisissa tuloksissa.


Lisätietoa kilpailusta löytyy yllä mainitulta [kotisivulta](https://igo-official.com/?lang=en).

## Menneet kilpailut

Kilpailut vuodesta 2017 lähtien.

{% macro f(text) %}{{ text | default('&mdash;', true) | markdownify | safe }}{% endmacro %}

<div role="list">
{% for k in data %}
{% set header = loop.index0 == 0 %}
<div class="row flex-wrap mb-2" role="listitem">
    <div class="col-2 col-sm-2">{{ f( k['vuosi'] ) }}</div>
    <div class="col-5 col-sm-2">{{ f( k['tehtavat'] ) }}</div>
    <div class="col-5 col-sm-2">{{ f( k['ratkaisut'] ) }}</div> 
    <div class="col-12 col-sm-6">{{ f( k['menestys'] ) }}</div>
</div>
{%- if header %}<hr>{% endif %}
{% endfor %}
</div>
